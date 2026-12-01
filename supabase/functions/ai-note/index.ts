// Little Farm: turns a teacher's quick or dictated note into a clear note in Spanish and English.
// Staff only (JWT checked here and by the platform). Daily cap so the bill cannot run away.
// Needs the secret ANTHROPIC_API_KEY (set it in the Supabase dashboard, never in the code).
import { createClient } from "npm:@supabase/supabase-js@2";

const MODEL = Deno.env.get("AI_MODEL") ?? "claude-haiku-5-5";
const DAILY_CAP = Number(Deno.env.get("AI_DAILY_CAP") ?? "80");
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

const SYSTEM = `You help staff at Little Farm Childcare, a small bilingual home daycare in Utah, write short daily notes that parents read on their phone.
Rewrite the teacher's note so it is clear, warm and factual. Rules:
- Keep only what the teacher said. Never add details, feelings, diagnoses or advice that are not in the note.
- Use the child's first name if given. Remove the names of any other children (say "a friend" / "un amigo").
- One or two short sentences. Plain words. No emojis. No dashes used as punctuation.
- Spanish should sound natural for a Mexican family; English natural for a US family.
Answer with JSON only: {"es": "...", "en": "..."}`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const jwt = (req.headers.get("Authorization") ?? "").replace(/^Bearer /, "");
  const { data: u } = await db.auth.getUser(jwt);
  if (!u?.user) return json({ error: "auth" }, 401);
  const { data: m } = await db.from("staff_members").select("role").eq("user_id", u.user.id).maybeSingle();
  if (!m) return json({ error: "auth" }, 403);
  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "not_configured" }, 503);

  let b: { text?: string; kid?: string; type?: string };
  try { b = await req.json(); } catch { return json({ error: "body" }, 400); }
  const text = String(b.text ?? "").trim().slice(0, 1500);
  if (text.length < 3) return json({ error: "empty" }, 400);

  // daily cap (counter kept by the service role only)
  const day = "ai:" + new Date().toISOString().slice(0, 10);
  const { data: ok } = await db.rpc("bump_counter", { p_key: day, p_cap: DAILY_CAP });
  if (ok !== true) return json({ error: "limit" }, 429);

  const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", signal: ctrl.signal,
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: MODEL, max_tokens: 400, system: SYSTEM,
        messages: [{ role: "user", content: `Child: ${String(b.kid ?? "").slice(0, 40)}\nNote type: ${String(b.type ?? "note").slice(0, 20)}\nTeacher's note:\n${text}` }] }),
    });
    if (!r.ok) { console.error("ai", r.status, await r.text()); return json({ error: "ai" }, 502); }
    const out = await r.json();
    const raw = String(out?.content?.[0]?.text ?? "");
    const m2 = raw.match(/\{[\s\S]*\}/);
    const j = m2 ? JSON.parse(m2[0]) : null;
    if (!j?.es || !j?.en) return json({ error: "format" }, 502);
    const clean = (s: string) => String(s).replace(/[—–]/g, ",").replace(/\s*\/\s*/g, ", ").trim().slice(0, 600);
    return json({ es: clean(j.es), en: clean(j.en) });
  } catch (e) {
    console.error("ai", (e as Error).message); return json({ error: "ai" }, 502);
  } finally { clearTimeout(timer); }
});
