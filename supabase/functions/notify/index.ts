// Little Farm push notifications.
//  {vapid:true}                         -> public key (keys are created once and stay in the database)
//  staff JWT + {items:[{family_id,es,en}]} -> push to those families' phones
//  {token,pin,staff:true,kind}          -> a parent sent something: push to staff phones
// Deploy with verify_jwt = false (parents have no account); every path checks who is calling.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const SITE = Deno.env.get("SITE_URL") ?? "https://cgmillan1.github.io/little-farm-childcare/";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

async function keys() {
  const { data } = await db.from("app_private").select("value").eq("key", "vapid").maybeSingle();
  if (data?.value?.publicKey) return data.value as { publicKey: string; privateKey: string };
  const k = webpush.generateVAPIDKeys();
  // insert only if nobody else did it first
  await db.from("app_private").upsert({ key: "vapid", value: k }, { onConflict: "key", ignoreDuplicates: true });
  const again = await db.from("app_private").select("value").eq("key", "vapid").single();
  return again.data!.value as { publicKey: string; privateKey: string };
}

type Sub = { endpoint: string; p256dh: string; auth: string; lang: string };
async function send(subs: Sub[], msg: (lang: string) => { title: string; body: string; url: string; tag?: string; urgent?: boolean }) {
  const k = await keys();
  webpush.setVapidDetails(SITE, k.publicKey, k.privateKey);
  let sent = 0;
  await Promise.all(subs.map(async (s) => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(msg(s.lang)), { TTL: 3600 });
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await db.from("push_subs").delete().eq("endpoint", s.endpoint);
      else console.error("push", code, (e as Error).message);
    }
  }));
  return sent;
}

async function staffOf(req: Request) {
  const jwt = (req.headers.get("Authorization") ?? "").replace(/^Bearer /, "");
  if (!jwt) return null;
  const { data } = await db.auth.getUser(jwt);
  if (!data?.user) return null;
  const { data: m } = await db.from("staff_members").select("role").eq("user_id", data.user.id).maybeSingle();
  return m ? { id: data.user.id, role: m.role } : null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json({ error: "body" }, 400); }

  if (b.vapid) return json({ key: (await keys()).publicKey });

  // a parent sent something -> tell the staff (at most once a minute per family)
  if (b.token && b.pin) {
    const { data: c } = await db.rpc("portal_check", { p_token: String(b.token), p_pin: String(b.pin) });
    const fam = Array.isArray(c) ? c[0]?.family_id : (c as { family_id?: string })?.family_id;
    if (!fam) return json({ error: "auth" }, 401);
    const key = "np:" + fam;
    const { data: last } = await db.from("app_private").select("updated_at").eq("key", key).maybeSingle();
    if (last && Date.now() - new Date(last.updated_at).getTime() < 60000) return json({ sent: 0, throttled: true });
    await db.from("app_private").upsert({ key, value: {}, updated_at: new Date().toISOString() });
    const { data: v } = await db.from("family_views").select("view_ops").eq("family_id", fam).maybeSingle();
    const name = (v?.view_ops as { families?: { name?: string }[] })?.families?.[0]?.name ?? "";
    const { data: subs } = await db.from("push_subs").select("endpoint,p256dh,auth,lang").not("user_id", "is", null);
    const kind = String(b.kind ?? "message");
    const what: Record<string, [string, string]> = { message: ["Mensaje nuevo", "New message"], notice: ["Aviso nuevo", "New notice"], people: ["Cambio en quién recoge", "Pickup list change"], med_request: ["Permiso de medicina", "Medicine permission"] };
    const [es, en] = what[kind] ?? what.message;
    const sent = await send((subs ?? []) as Sub[], (lang) => ({ title: "Little Farm", body: (lang === "en" ? en : es) + (name ? " · " + name : ""), url: SITE + "admin/", tag: "staff-" + fam }));
    return json({ sent });
  }

  // staff -> families
  const staff = await staffOf(req);
  if (!staff) return json({ error: "auth" }, 401);
  const items = (Array.isArray(b.items) ? b.items : []).slice(0, 50) as { family_id: string; es: string; en: string; urgent?: boolean }[];
  let sent = 0;
  const byFam = new Map<string, typeof items>();
  items.forEach((i) => { if (i && i.family_id) byFam.set(i.family_id, [...(byFam.get(i.family_id) ?? []), i]); });
  for (const [fam, list] of byFam) {
    const { data: subs } = await db.from("push_subs").select("endpoint,p256dh,auth,lang").eq("family_id", fam);
    if (!subs?.length) continue;
    const last = list[list.length - 1];
    const more = list.length > 1 ? ` (+${list.length - 1})` : "";
    sent += await send(subs as Sub[], (lang) => ({ title: "Little Farm", body: String(lang === "en" ? last.en : last.es).slice(0, 240) + more, url: SITE + "familia/", tag: "fam", urgent: !!last.urgent }));
  }
  return json({ sent });
});
