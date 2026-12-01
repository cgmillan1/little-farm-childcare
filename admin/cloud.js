/* Little Farm admin: real mode on Supabase. Without config this only loads the demo scripts.
   Data lives in two parts: 'ops' (owner + teachers) and 'money' (owner only, enforced by the database).
   Saves are versioned; if another device saved first, changes are merged by record id and saved again. */
(function () {
  const SCRIPTS = ['qr.js', 'features.js', 'kiosk.js', 'pickups.js', 'meds.js', 'calendar.js', 'learning.js', 'apps.js', 'team.js', 'admin.js'];
  const V = '?v=7';
  const MONEY = ['ledger', 'billedWeeks', 'expenses'];
  const J = (x) => JSON.stringify(x === undefined ? null : x);
  const $ = (s) => document.querySelector(s);
  let lang = 'es';
  try { lang = localStorage.getItem('lfc-admin-lang') || ((navigator.language || 'es').slice(0, 2) === 'en' ? 'en' : 'es'); } catch (e) { }

  function loadScripts(i) {
    i = i || 0; if (i >= SCRIPTS.length) return;
    const s = document.createElement('script'); s.src = SCRIPTS[i] + V; s.onload = () => loadScripts(i + 1); document.body.appendChild(s);
  }
  window.LFC_ROLE = 'demo';
  if (!window.LFC_CLOUD) { loadScripts(); return; }
  document.documentElement.classList.add('cloud');

  /* ---------- texts for the sign-in screen ---------- */
  const T = {
    es: { title: 'Entrar a Little Farm', sub: 'Para el dueño y el personal.', email: 'Correo', pass: 'Contraseña', go: 'Entrar', create: 'Crear mi cuenta', haveInvite: '¿Te invitaron? Crea tu cuenta', haveAcc: 'Ya tengo cuenta', forgot: 'Olvidé mi contraseña',
      sent: 'Te mandamos un correo con un link. Ábrelo en este teléfono o computadora.', confirm: 'Revisa tu correo para confirmar la cuenta y luego entra.', newPass: 'Escribe tu nueva contraseña', savePass: 'Guardar contraseña',
      noAccess: 'Tu cuenta todavía no tiene acceso.', noAccessTxt: 'Pide al dueño que te invite con este mismo correo y vuelve a entrar.', imOwner: 'Soy el dueño: configurar Little Farm', yourName: 'Tu nombre', code: 'Código de configuración', badCode: 'Ese código no es correcto.', retry: 'Volver a intentar', signOut: 'Salir',
      loading: 'Cargando Little Farm...', errLogin: 'Correo o contraseña incorrectos.', errShort: 'La contraseña debe tener al menos 8 caracteres.', errNet: 'Sin conexión. Revisa el internet e intenta otra vez.', ownerTaken: 'Little Farm ya tiene dueño. Pídele que te invite.',
      priv: 'Privacidad', working: 'Un momento...' },
    en: { title: 'Sign in to Little Farm', sub: 'For the owner and staff.', email: 'Email', pass: 'Password', go: 'Sign in', create: 'Create my account', haveInvite: 'Were you invited? Create your account', haveAcc: 'I already have an account', forgot: 'Forgot my password',
      sent: 'We sent you an email with a link. Open it on this phone or computer.', confirm: 'Check your email to confirm the account, then sign in.', newPass: 'Type your new password', savePass: 'Save password',
      noAccess: 'Your account does not have access yet.', noAccessTxt: 'Ask the owner to invite you with this same email, then sign in again.', imOwner: 'I am the owner: set up Little Farm', yourName: 'Your name', code: 'Setup code', badCode: 'That code is not right.', retry: 'Try again', signOut: 'Sign out',
      loading: 'Loading Little Farm...', errLogin: 'Wrong email or password.', errShort: 'Password must be at least 8 characters.', errNet: 'No connection. Check the internet and try again.', ownerTaken: 'Little Farm already has an owner. Ask them to invite you.',
      priv: 'Privacy', working: 'One moment...' }
  };
  const t = (k) => T[lang][k];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const auth = document.createElement('div'); auth.id = 'auth'; auth.className = 'auth'; document.body.appendChild(auth);
  const shell = $('.shell'); if (shell) shell.hidden = true;
  let mode = 'in';

  function screen(inner) {
    auth.hidden = false;
    auth.innerHTML = `<div class="auth-card card" role="main"><div class="auth-brand"><svg width="44" height="44" viewBox="0 0 40 40" aria-hidden="true"><path d="M4 18 L20 6 L36 18 V36 H4 Z" fill="#A8382B"/><path d="M14 36 V24 H26 V36" fill="#FBF7EE"/><path d="M14 24 L26 36 M26 24 L14 36" stroke="#A8382B" stroke-width="2"/><path d="M4 18 L20 6 L36 18" fill="none" stroke="#2B2A26" stroke-width="2.5" stroke-linejoin="round"/></svg>
      <div class="lang" role="group" aria-label="Idioma / Language"><button data-al="es" aria-pressed="${lang === 'es'}">ES</button><button data-al="en" aria-pressed="${lang === 'en'}">EN</button></div></div>${inner}
      <p class="muted auth-foot"><a href="../privacidad.html">${t('priv')}</a></p></div>`;
    auth.querySelectorAll('[data-al]').forEach(b => b.onclick = () => { lang = b.dataset.al; try { localStorage.setItem('lfc-admin-lang', lang); } catch (e) { } screen.last && screen.last(); });
    const first = auth.querySelector('input'); if (first) first.focus();
  }
  function shake(el) { if (el && el.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 }); }
  function busy(btn, on) { if (!btn) return; btn.disabled = on; btn.setAttribute('aria-busy', String(on)); if (on) { btn.dataset.l = btn.textContent; btn.textContent = t('working'); } else if (btn.dataset.l) btn.textContent = btn.dataset.l; }

  function signInScreen(msg, isErr) {
    screen.last = () => signInScreen(msg, isErr);
    screen(`<h1 class="auth-h">${t('title')}</h1><p class="muted" style="margin-top:0">${t('sub')}</p>
      ${msg ? `<p class="auth-msg ${isErr ? 'bad' : 'ok'}" role="${isErr ? 'alert' : 'status'}">${esc(msg)}</p>` : ''}
      <form id="af" novalidate><label class="f">${t('email')}<input class="in" type="email" name="e" autocomplete="email" required inputmode="email"></label>
      <label class="f">${t('pass')}<input class="in" type="password" name="p" autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}" required minlength="8"></label>
      <button class="btn primary wide" type="submit">${mode === 'up' ? t('create') : t('go')}</button></form>
      <div class="auth-links"><button class="linkbtn" data-m="${mode === 'up' ? 'in' : 'up'}">${mode === 'up' ? t('haveAcc') : t('haveInvite')}</button><button class="linkbtn" data-m="forgot">${t('forgot')}</button></div>`);
    auth.querySelectorAll('[data-m]').forEach(b => b.onclick = async () => {
      if (b.dataset.m === 'forgot') { const e = auth.querySelector('[name=e]').value.trim(); if (!/@/.test(e)) { shake(auth.querySelector('[name=e]')); auth.querySelector('[name=e]').focus(); return; }
        busy(b, true); try { await SB.recover(e); signInScreen(t('sent')); } catch (x) { signInScreen(x.offline ? t('errNet') : x.message, true); } return; }
      mode = b.dataset.m; signInScreen();
    });
    $('#af').onsubmit = async (ev) => {
      ev.preventDefault(); const f = new FormData(ev.target); const e = String(f.get('e')).trim(), p = String(f.get('p'));
      if (p.length < 8) { shake(ev.target); return signInScreen(t('errShort'), true); }
      const btn = ev.target.querySelector('button'); busy(btn, true);
      try {
        if (mode === 'up') { const r = await SB.signUp(e, p); if (r.confirm) { mode = 'in'; return signInScreen(t('confirm')); } }
        else await SB.signIn(e, p);
        start();
      } catch (x) { busy(btn, false); signInScreen(x.offline ? t('errNet') : (mode === 'in' && x.status === 400 ? t('errLogin') : x.message), true); }
    };
  }
  function newPassScreen(msg) {
    screen.last = () => newPassScreen(msg);
    screen(`<h1 class="auth-h">${t('newPass')}</h1>${msg ? `<p class="auth-msg bad" role="alert">${esc(msg)}</p>` : ''}<form id="af"><label class="f">${t('pass')}<input class="in" type="password" name="p" autocomplete="new-password" minlength="8" required></label><button class="btn primary wide">${t('savePass')}</button></form>`);
    $('#af').onsubmit = async (ev) => { ev.preventDefault(); const p = new FormData(ev.target).get('p'); if (String(p).length < 8) return newPassScreen(t('errShort'));
      try { await SB.setPassword(p); start(); } catch (x) { newPassScreen(x.message); } };
  }
  function noAccessScreen(email, msg) {
    screen.last = () => noAccessScreen(email, msg);
    screen(`<h1 class="auth-h">${t('noAccess')}</h1><p>${t('noAccessTxt')}</p><p class="muted">${esc(email || '')}</p>${msg ? `<p class="auth-msg bad" role="alert">${esc(msg)}</p>` : ''}
      <button class="btn wide" id="retry">${t('retry')}</button>
      <details class="auth-owner"><summary>${t('imOwner')}</summary><form id="of"><label class="f">${t('yourName')}<input class="in" name="n" required minlength="2" autocomplete="name"></label><label class="f">${t('code')}<input class="in" name="c" required autocomplete="off" autocapitalize="characters"></label><button class="btn primary wide">${t('imOwner')}</button></form></details>
      <button class="linkbtn" id="so">${t('signOut')}</button>`);
    $('#retry').onclick = () => start();
    $('#so').onclick = async () => { await SB.signOut(); signInScreen(); };
    $('#of').onsubmit = async (ev) => { ev.preventDefault(); const fd = new FormData(ev.target);
      try { const r = await SB.rpc('claim_owner', { p_name: fd.get('n'), p_code: String(fd.get('c')).trim() }); if (r === 'owner') start(); else noAccessScreen(email, r === 'bad_code' ? t('badCode') : t('ownerTaken')); } catch (x) { noAccessScreen(email, x.message); } };
  }

  /* ---------- state ---------- */
  const base = {}, ver = {};   // what the server has, per part
  let cur = null;               // the composed state the app edits
  let role = null, me = null;

  function split(S) {
    const ops = {}, money = {};
    Object.keys(S).forEach(k => { if (k[0] === '_') return; if (MONEY.includes(k)) money[k] = S[k]; else ops[k] = S[k]; });
    ops.staff = (S.staff || []).map(st => { const r = Object.assign({}, st); delete r.rate; return r; });
    money.staffRates = {}; (S.staff || []).forEach(st => { money.staffRates[st.id] = Number(st.rate) || 0; });
    return { ops, money };
  }
  function compose(ops, money) {
    const S = JSON.parse(J(ops));
    if (role === 'owner') { MONEY.forEach(k => { S[k] = (money && money[k]) || []; }); const r = (money && money.staffRates) || {}; (S.staff || []).forEach(st => { st.rate = r[st.id] || 0; }); }
    else { MONEY.forEach(k => { S[k] = []; }); (S.staff || []).forEach(st => { st.rate = 0; }); S._teacher = true; }
    return LFC.migrate(S);
  }
  function replaceInto(target, src) { Object.keys(target).forEach(k => { delete target[k]; }); Object.assign(target, src); }

  // three-way merge: keep both sides' changes; records with an id are merged one by one
  const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
  const idList = (a) => Array.isArray(a) && a.length > 0 && a.every(x => isObj(x) && x.id != null);
  const primList = (a) => Array.isArray(a) && a.every(x => x == null || typeof x !== 'object');
  function merge3(b, m, th) {
    b = isObj(b) ? b : {};
    const out = {};
    new Set([...Object.keys(m || {}), ...Object.keys(th || {})]).forEach(k => {
      const bs = J(b[k]), ms = J(m[k]), ts = J(th[k]);
      if (ms === bs) { if (k in th) out[k] = th[k]; return; }
      if (ts === bs || ts === ms) { if (k in m) out[k] = m[k]; return; }
      if ((idList(m[k]) || idList(th[k])) && Array.isArray(m[k]) && Array.isArray(th[k])) { out[k] = mergeList(b[k] || [], m[k], th[k]); return; }
      if (primList(m[k]) && primList(th[k])) { out[k] = m[k].concat(th[k].filter(x => !m[k].includes(x) && !(b[k] || []).includes(x))); return; }
      if (isObj(m[k]) && isObj(th[k])) { out[k] = merge3(b[k], m[k], th[k]); return; }
      out[k] = m[k];
    });
    return out;
  }
  function mergeList(b, m, th) {
    const by = (a) => { const x = new Map(); (a || []).forEach(i => { if (isObj(i) && i.id != null) x.set(String(i.id), i); }); return x; };
    const B = by(b), M = by(m), Th = by(th);
    const out = []; const seen = new Set();
    const pick = (id) => {
      const bi = B.get(id), mi = M.get(id), ti = Th.get(id);
      if (!mi && bi) { if (ti && J(ti) !== J(bi)) return ti; return null; }   // I deleted it
      if (!ti && bi) { if (mi && J(mi) !== J(bi)) return mi; return null; }   // they deleted it
      if (mi && ti) { if (J(mi) === J(bi)) return ti; if (J(ti) === J(bi)) return mi; return merge3(bi, mi, ti); }
      return mi || ti;
    };
    th.concat(m).forEach(i => { if (!isObj(i) || i.id == null) return; const id = String(i.id); if (seen.has(id)) return; seen.add(id); const v = pick(id); if (v) out.push(v); });
    return out;
  }

  /* ---------- saving ---------- */
  let timer = null, saving = false, again = false, dirty = false;
  function setSync(state) {
    const el = $('#sync'); if (!el) return;
    const L = { es: { saving: 'Guardando', saved: 'Guardado', off: 'Sin conexión: se guarda al volver', err: 'No se pudo guardar' }, en: { saving: 'Saving', saved: 'Saved', off: 'Offline: will save when back', err: 'Could not save' } }[(window.LFCX && LFCX._ctx && LFCX._ctx().lang) || lang];
    el.dataset.s = state; el.textContent = L[state] || '';
  }
  function save(S) {
    if (S && S.v5) LFC.syncPickups(S);
    dirty = true; clearTimeout(timer); timer = setTimeout(flush, 500);
  }
  async function flush() {
    if (saving) { again = true; return; }
    saving = true; again = false; setSync('saving');
    try {
      const parts = split(cur);
      for (const key of role === 'owner' ? ['ops', 'money'] : ['ops']) await pushPart(key, parts[key]);
      dirty = false; setSync('saved'); schedulePublish();
    } catch (e) { setSync(e.offline ? 'off' : 'err'); clearTimeout(timer); timer = setTimeout(flush, e.offline ? 8000 : 15000); if (!e.offline) console.error(e); }
    saving = false; if (again) flush();
  }
  async function pushPart(key, data, n) {
    if (J(data) === J(base[key])) return;
    const v = await SB.rpc('save_section', { p_key: key, p_data: data, p_version: ver[key] });
    if (v !== -1) { ver[key] = v; base[key] = JSON.parse(J(data)); return; }
    if ((n || 0) > 4) throw new Error('conflict');
    const row = (await SB.select('sections', 'select=key,data,version&key=eq.' + key))[0];
    const merged = merge3(base[key], data, row.data);
    base[key] = row.data; ver[key] = row.version;
    const parts = split(cur); parts[key] = merged;
    replaceInto(cur, compose(parts.ops, parts.money));
    refreshUI();
    return pushPart(key, split(cur)[key], (n || 0) + 1);
  }
  function refreshUI() { try { window.dispatchEvent(new StorageEvent('storage', { key: LFC.KEY })); } catch (e) { } }

  /* ---------- what each family sees in its link ---------- */
  const pubHash = {}; let pubTimer = null;
  function schedulePublish() { clearTimeout(pubTimer); pubTimer = setTimeout(publishAll, 1200); }
  function viewsFor(S, f) {
    const today = new Date(); const since = LFC.iso(LFC.addDays(today, -45)); const evSince = LFC.iso(LFC.addDays(today, -30));
    const kids = S.kids.filter(k => k.familyId === f.id); const has = new Set(kids.map(k => k.id));
    const fam = Object.assign({}, f); delete fam.pin; delete fam.token; delete fam.autopay; delete fam.subsidy;
    const st = S.settings || {};
    const ops = {
      families: [fam], kids, staff: [], leads: [], billedWeeks: [],
      attendance: S.attendance.filter(a => has.has(a.kidId) && a.date >= since),
      reports: S.reports.filter(r => has.has(r.kidId) && r.date >= since).map(r => { const k = kids.find(x => x.id === r.kidId); return k && k.photoOk ? r : Object.assign({}, r, { photo: null }); }),
      messages: S.messages.filter(m => m.familyId === f.id).slice(-200),
      notices: S.notices.filter(n => n.familyId === f.id && (n.date || '') >= since),
      incidents: S.incidents.filter(i => has.has(i.kidId)),
      notifs: (S.notifs || []).filter(n => n.familyId === f.id).slice(-100),
      menu: S.menu, words: S.words, journal: S.journal.filter(j => has.has(j.kidId)),
      meds: S.meds.filter(m => has.has(m.kidId)), medLog: S.medLog.filter(l => has.has(l.kidId) && l.at.slice(0, 10) >= since),
      events: S.events.filter(e => (e.end || e.date) >= evSince), progress: S.progress.filter(p => has.has(p.kidId)),
      agreements: S.agreements.filter(a => a.familyId === f.id),
      settings: { kiosk: { qr: !!(st.kiosk && st.kiosk.qr) }, closeTime: st.closeTime, providerName: st.providerName, providerAddress: st.providerAddress, payLink: st.payLink || '' }
    };
    const money = role === 'owner' ? {
      ledger: S.ledger.filter(e => e.familyId === f.id), family: { autopay: f.autopay || null, subsidy: f.subsidy || null },
      settings: { rates: st.rates, siblingPct: st.siblingPct, registrationFee: st.registrationFee, passCardFee: st.passCardFee, ein: st.ein, latePayFee: st.latePayFee, graceDays: st.graceDays }
    } : null;
    return { ops, money };
  }
  async function publishAll() {
    if (!cur) return;
    for (const f of cur.families) {
      if (!f.token || !/^\d{4,6}$/.test(String(f.pin || ''))) continue;
      const v = viewsFor(cur, f);
      const h = J([f.token, f.pin, v.ops, v.money]);
      if (pubHash[f.id] === h) continue;
      try { await SB.rpc('publish_family', { p_family: f.id, p_token: f.token, p_pin: String(f.pin), p_ops: v.ops, p_money: v.money }); pubHash[f.id] = h; }
      catch (e) { if (!e.offline) console.error('publish', f.id, e.message); }
    }
  }

  /* ---------- what parents sent ---------- */
  const str = (x, n) => String(x == null ? '' : x).slice(0, n || 500);
  function mergePerson(S, f, p, kidsOf, at) {
    if (!p || !p.id || !p.name) return;
    if (p.photo && !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(String(p.photo))) p.photo = '';
    f.people = f.people || [];
    const kids = (p.kids || []).filter(id => kidsOf.includes(id));
    const ex = f.people.find(x => x.id === p.id);
    const hist = (p.history || []).slice(-3).map(h => ({ at: str(h.at, 30), es: str(h.es, 200), en: str(h.en, 200) }));
    if (ex) {
      const ident = J([ex.name, ex.phone, ex.photo]) !== J([str(p.name, 80), str(p.phone, 30), str(p.photo, 60000)]);
      Object.assign(ex, { name: str(p.name, 80), rel: str(p.rel, 40), phone: str(p.phone, 30), photo: str(p.photo, 60000), kids, expires: p.expires ? str(p.expires, 10) : null, active: p.active !== false, consent: str(p.consent, 80), consentText: str(p.consentText, 600) });
      if (ident) { ex.verified = false; ex.verifiedAt = null; ex.verifiedBy = null; }
      ex.history = ex.history || []; hist.forEach(h => { if (!ex.history.some(x => x.at === h.at && x.es === h.es)) ex.history.push(h); });
    } else {
      f.people.push({ id: str(p.id, 40), name: str(p.name, 80), rel: str(p.rel, 40), phone: str(p.phone, 30), photo: str(p.photo, 60000), kids, addedBy: str(p.addedBy || f.name, 80), addedRole: 'parent', addedAt: at,
        consent: str(p.consent, 80), consentText: str(p.consentText, 600), expires: p.expires ? str(p.expires, 10) : null, verified: false, active: p.active !== false, history: hist });
    }
  }
  function applyItem(S, it) {
    const f = S.families.find(x => x.id === it.family_id); if (!f) return null;
    const p = it.payload || {}; const id = 'ib' + it.id; const at = it.created_at;
    const kidsOf = S.kids.filter(k => k.familyId === f.id).map(k => k.id);
    const once = (arr) => !(arr || []).some(x => x.id === id);
    switch (it.kind) {
      case 'message': if (once(S.messages) && str(p.text).trim()) S.messages.push({ id, familyId: f.id, from: 'parent', at, text: str(p.text, 2000), read: false }); return { f, es: 'Mensaje nuevo de ' + f.name, en: 'New message from ' + f.name };
      case 'notice': if (kidsOf.includes(p.kidId) && once(S.notices)) S.notices.push({ id, familyId: f.id, kidId: p.kidId, date: str(p.date, 10), type: ['absent', 'late', 'pickup'].includes(p.type) ? p.type : 'absent', time: str(p.time, 5), who: str(p.who, 80), note: str(p.note, 500), code: /^\d{6}$/.test(String(p.code || '')) ? String(p.code) : undefined, created: at }); return { f, es: 'Aviso de ' + f.name, en: 'Notice from ' + f.name };
      case 'people': mergePerson(S, f, p.person, kidsOf, at); return { f, es: f.name + ' cambió quién recoge', en: f.name + ' changed who picks up' };
      case 'sign': { const inc = S.incidents.find(i => i.id === p.id && kidsOf.includes(i.kidId)); if (inc && !inc.signedBy) { inc.signedBy = str(p.name, 80); inc.signedAt = at; } return null; }
      case 'read': (S.notifs || []).forEach(n => { if (n.familyId === f.id && (p.ids || []).includes(n.id)) n.read = true; }); S.messages.forEach(m => { if (m.familyId === f.id && (p.seen || []).includes(m.id)) m.seen = true; }); return null;
      case 'med_request': if (kidsOf.includes(p.kidId) && once(S.meds)) S.meds.push({ id, kidId: p.kidId, name: str(p.name, 120), reason: str(p.reason, 200), dose: str(p.dose, 80), route: str(p.route, 20), times: (p.times || []).slice(0, 6).map(x => str(x, 5)), start: str(p.start, 10), end: str(p.end, 10), instructions: str(p.instructions, 500), signedBy: str(p.signedBy, 80), signedAt: at, source: 'parent', status: 'pending' }); return { f, es: 'Permiso de medicina de ' + f.name, en: 'Medicine permission from ' + f.name };
      case 'agreement': if (once(S.agreements)) S.agreements.push({ id, familyId: f.id, kind: str(p.kind, 30), title: str(p.title, 120), text: str(p.text, 6000), signedBy: str(p.signedBy, 80), signedAt: at }); return { f, es: f.name + ' firmó un acuerdo', en: f.name + ' signed an agreement' };
      case 'lang': if (['es', 'en'].includes(p.lang)) f.lang = p.lang; return null;
    }
    return null;
  }
  async function pullInbox() {
    const items = await SB.select('family_inbox', 'select=*&processed_at=is.null&order=id.asc&limit=100');
    if (!items || !items.length) return;
    const alerts = [];
    items.forEach(it => { const a = applyItem(cur, it); if (a) alerts.push(a); });
    LFC.save(cur); await flushNow();
    await SB.rpc('inbox_done', { p_ids: items.map(i => i.id) });
    refreshUI();
    if (alerts.length && window.LFCX && LFCX._ctx) { const c = LFCX._ctx(); c.toast(alerts.map(a => c.lang === 'en' ? a.en : a.es).slice(0, 2).join(' · ')); }
  }
  async function flushNow() { clearTimeout(timer); await flush(); }

  /* ---------- push notifications to families ---------- */
  const pushQ = []; let pushT = null;
  const origNotify = LFC.notifyFamily;
  LFC.notifyFamily = function (s, famId, es, en) {
    origNotify(s, famId, es, en);
    const f = s.families.find(x => x.id === famId);
    if (!f || !s.settings.kiosk || !s.settings.kiosk.notify || f.notify === false) return;
    pushQ.push({ family_id: famId, es: String(es).slice(0, 300), en: String(en).slice(0, 300) });
    clearTimeout(pushT); pushT = setTimeout(async () => { const items = pushQ.splice(0, 50); try { await SB.fn('notify', { items }); } catch (e) { console.warn('push', e.message); } }, 1500);
  };

  /* ---------- polling for changes from other devices ---------- */
  async function poll() {
    if (document.hidden || !cur) return;
    try {
      const vs = await SB.rpc('section_versions');
      if (vs && !dirty && !saving && Object.keys(vs).some(k => vs[k] !== ver[k])) {
        await loadSections(); refreshUI();
      }
      await pullInbox();
      setSync('saved');
    } catch (e) { if (e.offline) setSync('off'); else if (e.status === 401) location.reload(); }
  }
  async function loadSections() {
    const rows = await SB.select('sections', 'select=key,data,version');
    const by = {}; rows.forEach(r => { by[r.key] = r; });
    let ops = by.ops ? by.ops.data : {}, money = by.money ? by.money.data : {};
    const fresh = !by.ops || by.ops.version === 0 || !ops || !ops.v;
    if (fresh) { const b = split(LFC.blank()); if (!ops || !ops.v) ops = b.ops; if (role === 'owner' && (!money || !money.ledger)) money = b.money; }
    base.ops = by.ops && by.ops.version ? by.ops.data : {}; ver.ops = by.ops ? by.ops.version : 0;
    if (by.money) { base.money = by.money.version ? by.money.data : {}; ver.money = by.money.version; }
    const S = compose(ops, money);
    if (cur) replaceInto(cur, S); else cur = S;
    if (fresh) dirty = true;
  }

  /* ---------- start ---------- */
  async function start() {
    screen.last = null; screen(`<p class="auth-loading" role="status"><span class="spin" aria-hidden="true"></span> ${t('loading')}</p>`);
    try {
      me = await SB.user();
      role = await SB.rpc('my_role');
      if (!role) role = await SB.rpc('join_center');
      if (!role) return noAccessScreen(me && me.email);
      await loadSections();
    } catch (e) {
      if (e.status === 401 || e.status === 403 || !SB.session) { await SB.signOut(); return signInScreen(); }
      return signInScreen(e.offline ? t('errNet') : e.message, true);
    }
    window.LFC_ROLE = role; window.LFC_ME = me;
    LFC.load = () => cur;
    LFC.save = save;
    LFC.reset = () => { };
    window.LFCC = { flushNow, publishAll, get role() { return role; }, get me() { return me; }, signOut: async () => { await flushNow().catch(() => { }); await SB.signOut(); location.reload(); }, viewsFor };
    auth.hidden = true; auth.innerHTML = ''; if (shell) shell.hidden = false;
    try { localStorage.setItem('lfc-admin-lang', lang); } catch (e) { }
    loadScripts();
    const wait = setInterval(() => {
      if (!window.LFCX || !LFCX._ctx) return; clearInterval(wait);
      const ta = $('.top-actions'); if (ta && !$('#sync')) ta.insertAdjacentHTML('afterbegin', '<span id="sync" class="sync" role="status" aria-live="polite"></span>');
      if (dirty) save(cur); else { setSync('saved'); schedulePublish(); }
      pullInbox().catch(() => { });
      setInterval(poll, 15000);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); });
      window.addEventListener('online', () => { if (dirty) flush(); });
    }, 50);
  }

  const kind = SB.fromHash();
  if (kind === 'recovery') newPassScreen();
  else if (SB.session) start();
  else signInScreen();

  // test hook (only on this computer): expose merge for unit tests
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__lfcMerge = { merge3, mergeList };
})();
