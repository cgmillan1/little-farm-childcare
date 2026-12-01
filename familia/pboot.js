/* Parent portal start. Demo: loads the portal on sample data. Real mode: checks the family link and PIN on
   the server (5 wrong tries lock it 15 minutes), shows only this family's data, and sends what the parent does
   (messages, notices, pickup people, signatures, medicine permissions) to Little Farm for review. */
(function () {
  const V = '?v=7';
  const load = () => { const s = document.createElement('script'); s.src = 'portal.js' + V; document.body.appendChild(s); };
  const qs = new URLSearchParams(location.search);
  if (!window.LFC_CLOUD) { load(); return; }
  document.documentElement.classList.add('cloud');

  const LINK = 'lfc-family-link', PINK = 'lfc-family-pin';
  let tok = qs.get('f') || '';
  try { if (tok) localStorage.setItem(LINK, tok); else tok = localStorage.getItem(LINK) || ''; } catch (e) { }
  if (tok && !qs.get('f')) history.replaceState(null, '', '?f=' + encodeURIComponent(tok));
  let pin = ''; try { pin = sessionStorage.getItem(PINK) || localStorage.getItem(PINK) || ''; } catch (e) { }
  let lang = 'es'; try { lang = localStorage.getItem('lfc-parent-lang') || ((navigator.language || 'es').slice(0, 2) === 'en' ? 'en' : 'es'); } catch (e) { }

  const T = {
    es: { title: 'Tu link privado de familia', pin: 'Escribe el PIN de tu familia', go: 'Entrar', remember: 'Recordar en este teléfono (no lo marques en una computadora compartida)', bad: 'Este link no es válido o ya no está activo. Pide uno nuevo a Little Farm.',
      wrong: 'PIN incorrecto. Te quedan {n} intentos.', locked: 'Demasiados intentos. Por seguridad espera 15 minutos.', net: 'Sin conexión. Revisa el internet e intenta otra vez.', loading: 'Abriendo...', sendFail: 'No se pudo enviar. Revisa el internet.', rate: 'Muchos envíos seguidos. Intenta en un rato.', priv: 'Privacidad' },
    en: { title: 'Your private family link', pin: 'Enter your family PIN', go: 'Enter', remember: 'Remember on this phone (do not check on a shared computer)', bad: 'This link is not valid or no longer active. Ask Little Farm for a new one.',
      wrong: 'Wrong PIN. {n} tries left.', locked: 'Too many tries. For safety, wait 15 minutes.', net: 'No connection. Check the internet and try again.', loading: 'Opening...', sendFail: 'Could not send. Check the internet.', rate: 'Too many sends in a row. Try again later.', priv: 'Privacy' }
  };
  const t = (k, n) => T[lang][k].replace('{n}', n);
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const J = (x) => JSON.stringify(x === undefined ? null : x);
  function toast(m) { const el = $('#toast'); if (!el) return; el.textContent = m; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2800); }

  function pinScreen(msg) {
    $('#tabs').hidden = true; $('#fam-name').textContent = '';
    $('#view').innerHTML = `<div class="pinbox card"><h1 style="font-size:28px">${t('title')}</h1>${tok ? `<p>${msg ? `<b class="bad" role="alert">${esc(msg)}</b>` : t('pin')}</p>
      <form id="pf"><label class="f" style="text-align:left">PIN<input class="in" id="pin" inputmode="numeric" autocomplete="one-time-code" minlength="4" maxlength="6" pattern="[0-9]{4,6}" required style="font-size:28px;text-align:center;letter-spacing:8px"></label>
      <label class="row" style="gap:10px;text-align:left;font-size:14px;margin-top:10px;min-height:44px"><input type="checkbox" id="rem" style="width:22px;height:22px;flex-shrink:0">${t('remember')}</label>
      <button class="btn primary" style="width:100%;margin-top:12px" type="submit">${t('go')}</button></form>` : `<p>${t('bad')}</p>`}<p class="muted" style="font-size:13px"><a href="../privacidad.html">${t('priv')}</a></p></div>`;
    const f = $('#pf'); if (!f) return;
    $('#pin').focus();
    f.onsubmit = async (e) => {
      e.preventDefault(); const p = $('#pin').value.trim(); if (!/^\d{4,6}$/.test(p)) return;
      const b = f.querySelector('button'); b.disabled = true; b.setAttribute('aria-busy', 'true'); b.textContent = t('loading');
      pin = p; const ok = await open(); if (!ok) return;
      try { sessionStorage.setItem(PINK, pin); if ($('#rem') && $('#rem').checked) localStorage.setItem(PINK, pin); } catch (x) { }
    };
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-act=lang]'); if (b && !window.__portalLoaded) { lang = b.dataset.v; try { localStorage.setItem('lfc-parent-lang', lang); } catch (x) { } document.querySelectorAll('[data-act="lang"]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === lang))); if (!S) pinScreen(); } });

  let S = null, snap = null;
  function build(r) {
    const s = LFC.blank();
    Object.assign(s, r.ops || {});
    const m = r.money || {};
    s.ledger = m.ledger || []; s.settings = Object.assign({}, LFC.blank().settings, (r.ops || {}).settings || {}, m.settings || {});
    if (!s.settings.rates) s.settings.rates = {};
    const fam = (s.families || [])[0]; if (!fam) return null;
    Object.assign(fam, m.family || {}, { token: tok, pin });
    LFC.migrate(s);
    // what this family already sent and Little Farm has not reviewed yet
    (r.pending || []).forEach(it => applyPending(s, fam, it));
    return s;
  }
  function applyPending(s, fam, it) {
    const p = it.payload || {}; const id = 'ib' + it.id;
    if (it.kind === 'message' && !s.messages.some(x => x.id === id)) s.messages.push({ id, familyId: fam.id, from: 'parent', at: it.at, text: p.text, pending: true });
    if (it.kind === 'notice' && !s.notices.some(x => x.id === p.id)) s.notices.push(Object.assign({}, p, { familyId: fam.id }));
    if (it.kind === 'people' && p.person) { const i = (fam.people || []).findIndex(x => x.id === p.person.id); fam.people = fam.people || []; if (i >= 0) fam.people[i] = Object.assign({}, fam.people[i], p.person, { verified: fam.people[i].verified && fam.people[i].name === p.person.name && fam.people[i].phone === p.person.phone }); else fam.people.push(Object.assign({}, p.person, { verified: false })); }
    if (it.kind === 'sign') { const inc = s.incidents.find(x => x.id === p.id); if (inc && !inc.signedBy) { inc.signedBy = p.name; inc.signedAt = it.at; } }
    if (it.kind === 'med_request' && !s.meds.some(x => x.id === p.id)) s.meds.push(Object.assign({}, p, { status: 'pending' }));
    if (it.kind === 'read') { (s.notifs || []).forEach(n => { if ((p.ids || []).includes(n.id)) n.read = true; }); s.messages.forEach(x => { if ((p.seen || []).includes(x.id)) x.seen = true; }); }
  }

  async function call(fn, args) { return SB.rpc(fn, Object.assign({ p_token: tok, p_pin: pin }, args || {}), false); }
  async function open(quiet) {
    let r;
    try { r = await SB.rpc('portal_open', { p_token: tok, p_pin: pin }, false); }
    catch (e) { if (!quiet) pinScreen(e.offline ? t('net') : e.message); return false; }
    if (r.error) {
      pin = ''; try { sessionStorage.removeItem(PINK); localStorage.removeItem(PINK); } catch (x) { }
      if (window.__portalLoaded) { location.reload(); return false; }
      pinScreen(r.error === 'link' ? t('bad') : r.error === 'locked' ? t('locked') : t('wrong', r.left)); return false;
    }
    const s = build(r); if (!s) { pinScreen(t('bad')); return false; }
    if (S) { Object.keys(S).forEach(k => delete S[k]); Object.assign(S, s); } else S = s;
    snap = JSON.parse(J(S));
    if (!window.__portalLoaded) {
      LFC.load = () => S; LFC.save = send;
      try { sessionStorage.setItem('lfc-unlock', tok); } catch (x) { }
      window.__portalLoaded = true; load();
      setInterval(refresh, 30000); document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
    } else window.dispatchEvent(new StorageEvent('storage', { key: LFC.KEY }));
    return true;
  }
  async function refresh() { if (document.hidden || sending || (document.activeElement && document.activeElement.closest('form'))) return; await open(true); }

  // compare with what the server sent and post only the parent's changes
  let sending = false, queue = Promise.resolve();
  function diff(s) {
    const out = []; const fam = s.families[0]; const sf = snap.families[0] || {};
    const ids = (a) => new Set((a || []).map(x => x.id));
    const sm = ids(snap.messages); s.messages.filter(m => m.from === 'parent' && !sm.has(m.id)).forEach(m => out.push(['message', { text: String(m.text).slice(0, 2000) }]));
    const sn = ids(snap.notices); s.notices.filter(n => !sn.has(n.id)).forEach(n => out.push(['notice', n]));
    const sp = new Map((sf.people || []).map(p => [p.id, J(p)]));
    (fam.people || []).forEach(p => { if (sp.get(p.id) !== J(p)) { const c = Object.assign({}, p); delete c.verified; delete c.verifiedAt; delete c.verifiedBy; delete c.suspended; out.push(['people', { person: c }]); } });
    const si = new Map((snap.incidents || []).map(i => [i.id, i])); s.incidents.forEach(i => { const o = si.get(i.id); if (i.signedBy && o && !o.signedBy) out.push(['sign', { id: i.id, name: i.signedBy }]); });
    const rn = new Map((snap.notifs || []).map(n => [n.id, n.read])); const readIds = (s.notifs || []).filter(n => n.read && rn.get(n.id) === false).map(n => n.id);
    const sms = new Map((snap.messages || []).map(m => [m.id, m.seen])); const seen = s.messages.filter(m => m.seen && sms.has(m.id) && !sms.get(m.id)).map(m => m.id);
    if (readIds.length || seen.length) out.push(['read', { ids: readIds, seen }]);
    const smd = ids(snap.meds); (s.meds || []).filter(m => !smd.has(m.id)).forEach(m => out.push(['med_request', m]));
    const sa = ids(snap.agreements); (s.agreements || []).filter(a => !sa.has(a.id)).forEach(a => out.push(['agreement', a]));
    if (fam.lang && fam.lang !== sf.lang) out.push(['lang', { lang: fam.lang }]);
    return out;
  }
  function send(s) {
    const items = diff(s); snap = JSON.parse(J(s));
    if (!items.length) return;
    queue = queue.then(async () => {
      sending = true;
      for (const [kind, payload] of items) {
        try {
          const r = await call('portal_post', { p_kind: kind, p_payload: payload });
          if (r && r.error === 'rate') { toast(t('rate')); break; }
          if (r && r.error) { location.reload(); return; }
        } catch (e) { toast(t('sendFail')); break; }
      }
      sending = false;
      if (items.some(i => ['message', 'notice', 'people', 'med_request'].includes(i[0]))) SB.fn('notify', { token: tok, pin, staff: true, kind: items[0][0] }, false).catch(() => { });
    });
  }

  window.LFCPB = { call, lock() { try { sessionStorage.removeItem(PINK); localStorage.removeItem(PINK); sessionStorage.removeItem('lfc-unlock'); } catch (e) { } location.reload(); } };
  document.querySelectorAll('[data-act="lang"]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === lang)));
  if (!tok || !pin) pinScreen(); else open();
})();
