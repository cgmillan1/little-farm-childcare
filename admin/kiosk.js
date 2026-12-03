/* Little Farm kiosk v2: PIN or QR, health check at drop-off, who picks up (with photos),
   one-time pickup code with ID check, owner PIN to exit, lockout. Plus admin "Kiosko" settings page.
   Overrides the kiosk actions of admin.js through window.LFCX. */
(function () {
  const X = window.LFCX;
  Object.assign(X.T.es, {
    nav_kioskset: 'Kiosko', kTitle2: 'Bienvenidos a Little Farm', kPin: 'Escribe tu PIN', kScan: 'Escanear mi QR', kCodeBtn: 'Tengo un código de recogida', kLocked: 'Demasiados intentos. Espera {n} segundos.',
    kQrTitle: 'Muestra tu QR a la cámara', kQrNo: 'Este navegador no puede leer códigos QR. Usa tu PIN.', kQrCam: 'No pudimos abrir la cámara. Usa tu PIN.', kQrBad: 'Ese QR no es de una familia de Little Farm.',
    kExitT: 'Salir del kiosko', kExitSub: 'Solo personal: escribe el PIN del dueño', kExitDemo: 'PIN del dueño en este demo:', kStay: 'Seguir en el kiosko', kPwBtn: 'Salir con mi contraseña', kPwT: 'Tu contraseña de Little Farm', kPwGo: 'Salir del kiosko', kPwBad: 'Contraseña incorrecta', kExitHint: 'El PIN del dueño se cambia en Ajustes del kiosko.', kChoose: 'Toca a tus hijos', kNext: 'Continuar', kBackBtn: 'Atrás', kWillIn: 'Entrada', kWillOut: 'Salida', kAbsentNote: 'Aviso: no viene hoy',
    kHealth: 'Revisión de salud', kHealthTxt: 'Contesta por cada niño. Si contestas que sí, la maestra lo revisa contigo antes de que te vayas.', yes: 'Sí', no: 'No', kNoteT: 'Nota para la maestra (opcional)',
    kWho: '¿Quién recoge a {kids}?', kWhoTxt: 'Toca tu nombre. Si es otra persona, el papá debe crear un código de recogida desde su link.', kNoPeople: 'No hay personas autorizadas en común para estos niños. Recógelos por separado o pide ayuda al personal.',
    kIdTitle: 'Personal: revisa identificación', kIdTxt: '{who} viene por {kid} con un código. Pide una identificación con foto antes de entregar.', kIdOk: 'Identificación revisada, entregar', kCancel: 'Cancelar',
    kFirstTime: 'Es su primera recogida. Pide una identificación con foto y compárala con la foto que puso el papá.', kNewPerson: 'Nueva', kDone: '¡Listo!', kDoneIn: '{n} entrada(s) registrada(s)', kDoneOut: '{n} salida(s) registrada(s)', kSeeStaff: 'La maestra va a revisar la salud contigo.',
    ks_title: 'Ajustes del kiosko', ks_txt: 'Cómo entran y salen los niños. Los cambios se aplican de inmediato en la tablet.', ks_qr: 'Entrar con código QR', ks_health: 'Revisión de salud al llegar', ks_notify: 'Avisar a los papás en cada entrada y salida', ks_id: 'Pedir identificación cuando recogen con código', ks_ask: 'Preguntar quién recoge al salir',
    ks_pinlen: 'Largo del PIN de familia', ks_pinNote: 'Al cambiarlo, se crean PINs nuevos para todas las familias. Avísales.', ks_owner: 'PIN del dueño para salir del kiosko', ks_tries: 'Intentos antes de bloquear', ks_secs: 'Segundos de bloqueo',
    ks_q: 'Preguntas de salud', ks_qes: 'Español', ks_qen: 'English', ks_qflag: 'Alerta si contestan que sí', ks_qadd: 'Agregar pregunta', ks_fams: 'PIN, QR y avisos por familia', ks_newpin: 'Nuevo PIN', ks_showqr: 'Ver QR', ks_newqr: 'Nuevo QR', ks_notifyF: 'Avisos', ks_regen: '¿Crear PINs nuevos para todas las familias?', ks_pinShown: 'PIN', ks_qrTxt: 'Imprímelo o mándalo a la familia. También lo ven en su link privado. Si se pierde, crea uno nuevo y el anterior deja de servir.',
    ks_today: 'Revisión de salud de hoy', ks_noHealth: 'Nadie contestó que sí hoy.', healthFlag: 'Revisar salud', photo: 'Foto', changePhoto: 'Cambiar foto', ownerBad: 'El PIN del dueño debe tener de 4 a 6 números.'
  });
  Object.assign(X.T.en, {
    nav_kioskset: 'Kiosk', kTitle2: 'Welcome to Little Farm', kPin: 'Enter your PIN', kScan: 'Scan my QR', kCodeBtn: 'I have a pickup code', kLocked: 'Too many tries. Wait {n} seconds.',
    kQrTitle: 'Show your QR to the camera', kQrNo: 'This browser cannot read QR codes. Use your PIN.', kQrCam: 'We could not open the camera. Use your PIN.', kQrBad: 'That QR is not from a Little Farm family.',
    kExitT: 'Exit the kiosk', kExitSub: 'Staff only: enter the owner PIN', kExitDemo: 'Owner PIN in this demo:', kStay: 'Stay in the kiosk', kPwBtn: 'Exit with my password', kPwT: 'Your Little Farm password', kPwGo: 'Exit the kiosk', kPwBad: 'Wrong password', kExitHint: 'The owner PIN is changed in Kiosk settings.', kChoose: 'Tap your children', kNext: 'Continue', kBackBtn: 'Back', kWillIn: 'Check in', kWillOut: 'Check out', kAbsentNote: 'Notice: not coming today',
    kHealth: 'Health check', kHealthTxt: 'Answer for each child. If you answer yes, the teacher will check with you before you leave.', yes: 'Yes', no: 'No', kNoteT: 'Note for the teacher (optional)',
    kWho: 'Who is picking up {kids}?', kWhoTxt: 'Tap your name. If it is someone else, the parent must create a pickup code from their link.', kNoPeople: 'There is no authorized person shared by these children. Pick them up separately or ask the staff.',
    kIdTitle: 'Staff: check ID', kIdTxt: '{who} is here for {kid} with a code. Ask for a photo ID before handing over.', kIdOk: 'ID checked, hand over', kCancel: 'Cancel',
    kFirstTime: 'This is their first pickup. Ask for a photo ID and compare it with the photo the parent added.', kNewPerson: 'New', kDone: 'Done!', kDoneIn: '{n} check in(s) saved', kDoneOut: '{n} check out(s) saved', kSeeStaff: 'The teacher will review the health check with you.',
    ks_title: 'Kiosk settings', ks_txt: 'How children come and go. Changes apply right away on the tablet.', ks_qr: 'Check in with a QR code', ks_health: 'Health check at drop-off', ks_notify: 'Notify parents on every check in and out', ks_id: 'Ask for ID when picking up with a code', ks_ask: 'Ask who picks up at check out',
    ks_pinlen: 'Family PIN length', ks_pinNote: 'Changing it creates new PINs for every family. Let them know.', ks_owner: 'Owner PIN to leave the kiosk', ks_tries: 'Tries before lockout', ks_secs: 'Lockout seconds',
    ks_q: 'Health questions', ks_qes: 'Español', ks_qen: 'English', ks_qflag: 'Alert if they answer yes', ks_qadd: 'Add question', ks_fams: 'PIN, QR and notifications per family', ks_newpin: 'New PIN', ks_showqr: 'Show QR', ks_newqr: 'New QR', ks_notifyF: 'Notify', ks_regen: 'Create new PINs for every family?', ks_pinShown: 'PIN', ks_qrTxt: 'Print it or send it to the family. They also see it in their private link. If it is lost, create a new one and the old one stops working.',
    ks_today: 'Today\'s health check', ks_noHealth: 'Nobody answered yes today.', healthFlag: 'Check health', photo: 'Photo', changePhoto: 'Change photo', ownerBad: 'The owner PIN must be 4 to 6 digits.'
  });
  X.nav[2].items.splice(2, 0, 'kioskset');
  const fmt = (c, k, m) => String(c.t(k)).replace(/\{(\w+)\}/g, (_, x) => m[x] !== undefined ? m[x] : '');
  const K = { mode: 'pin', pin: '', fam: null, sel: new Set(), health: {}, note: '', who: null, notice: null, stream: null, done: null };
  const LOCK = 'lfc-kiosk-lock';
  const lock = () => { try { return JSON.parse(localStorage.getItem(LOCK) || '{}'); } catch (e) { return {}; } };
  const setLock = (v) => { try { localStorage.setItem(LOCK, JSON.stringify(v)); } catch (e) { } };
  const randPin = (n) => { const a = new Uint32Array(n); crypto.getRandomValues(a); return Array.from(a, x => x % 10).join(''); };
  const initial = (n) => String(n || '?').trim().charAt(0).toUpperCase();
  const face = (c, p, size) => p && p.photo ? `<img src="${c.esc(p.photo)}" alt="" width="${size}" height="${size}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;display:block">` : `<span aria-hidden="true" style="width:${size}px;height:${size}px;border-radius:50%;background:#FBE3B0;color:#2B2A26;display:grid;place-items:center;font-family:Fredoka,sans-serif;font-weight:700;font-size:${Math.round(size / 2.6)}px">${c.esc(initial(p && p.name))}</span>`;
  const cfg = (c) => c.S.settings.kiosk;

  function stopCam() { if (K.stream) { K.stream.getTracks().forEach(t => t.stop()); K.stream = null; } }
  function reset(c, msg) { stopCam(); Object.assign(K, { mode: 'pin', pin: '', fam: null, sel: new Set(), health: {}, note: '', who: null, whoP: null, idChecked: false, notice: null, done: null }); draw(c, msg); }
  const keypad = () => `<div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(n => n === '' ? '<span></span>' : `<button data-act="key" data-v="${n}" aria-label="${n === '⌫' ? 'Borrar / Delete' : n}">${n}</button>`).join('')}</div>`;
  const dots = (n) => `<div class="pin-dots" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<span class="${i < K.pin.length ? 'on' : ''}"></span>`).join('')}</div>`;

  function draw(c, msg) {
    const el = document.getElementById('kiosk'); const S = c.S; const k = cfg(c);
    const exit = `<button class="btn exit" data-act="kexit">${c.t('kExit')}</button>`;
    const lk = lock(); const wait = Math.ceil(((lk.until || 0) - Date.now()) / 1000);
    let h = '';
    if (K.mode === 'pin') {
      h = `${exit}<h1>${c.t('kTitle2')}</h1><p class="k-msg" role="status">${msg ? c.esc(msg) : wait > 0 ? fmt(c, 'kLocked', { n: wait }) : c.t('kPin')}</p>${dots(k.pinLen)}${keypad()}
        <div class="row" style="justify-content:center">${k.qr ? `<button class="btn k-ghost" data-act="kqr">${c.t('kScan')}</button>` : ''}<button class="btn k-ghost" data-act="kmode" data-v="code">${c.t('kCodeBtn')}</button></div>
        <p style="opacity:.85;font-size:14px;margin:0">${c.t('kDemo')}</p>`;
    } else if (K.mode === 'owner') {
      const op = S.settings.ownerPin || '0000';
      h = `<div class="k-lock" aria-hidden="true"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div>
        <h1>${c.t('kExitT')}</h1><p class="k-msg" role="status">${msg ? c.esc(msg) : c.t('kExitSub')}</p>${dots(op.length)}${keypad()}
        ${window.LFC_CLOUD ? `<button class="btn k-ghost" data-act="kmode" data-v="ownerpw">${c.t('kPwBtn')}</button>` : `<p class="k-hint">${c.t('kExitDemo')} <b>${c.esc(op)}</b></p>`}
        <button class="btn k-main" data-act="kmode" data-v="pin">${c.t('kStay')}</button><p style="opacity:.75;font-size:13px;margin:0">${c.t('kExitHint')}</p>`;
    } else if (K.mode === 'ownerpw') {
      h = `<h1>${c.t('kExitT')}</h1><p class="k-msg" role="status">${msg ? c.esc(msg) : ''}</p>
        <form id="kpw" style="display:grid;gap:12px;width:min(360px,90vw)"><label class="f" style="color:#fff">${c.t('kPwT')}<input class="in" type="password" name="pw" autocomplete="current-password" required></label><button class="btn k-main">${c.t('kPwGo')}</button></form>
        <button class="btn k-ghost" data-act="kmode" data-v="pin">${c.t('kStay')}</button>`;
    } else if (K.mode === 'code') {
      h = `${exit}<h1>${c.t('kCodeT')}</h1><p class="k-msg" role="status">${msg ? c.esc(msg) : ''}</p>${dots(6)}${keypad()}
        <button class="btn k-ghost" data-act="kmode" data-v="pin">← ${c.t('kBackBtn')}</button>`;
    } else if (K.mode === 'qr') {
      h = `${exit}<h1>${c.t('kQrTitle')}</h1><p class="k-msg" role="status">${msg ? c.esc(msg) : ''}</p><video id="kcam" playsinline muted style="width:min(420px,90vw);aspect-ratio:1;object-fit:cover;border-radius:24px;background:#000"></video><button class="btn k-ghost" data-act="kmode" data-v="pin">← ${c.t('kBackBtn')}</button>`;
    } else if (K.mode === 'family') {
      const kids = S.kids.filter(x => x.active && x.familyId === K.fam.id);
      const absent = (id) => S.notices.some(n => n.kidId === id && n.date === c.todayStr() && n.type === 'absent');
      h = `${exit}<h1>${c.esc(K.fam.name)}</h1><p class="k-msg">${msg ? c.esc(msg) : c.t('kChoose')}</p>
        <div class="kid-tiles">${kids.map(x => { const r = c.todayRec(x.id); const gone = r && r.out; return `<button class="kid-tile" data-act="ksel" data-v="${x.id}" aria-pressed="${K.sel.has(x.id)}" ${gone ? 'disabled' : ''}>${c.esc(x.first)}<div style="font-size:15px;font-weight:700;color:#5E5A50">${gone ? c.t('leftAt') + ' ' + c.fmtTime(r.out) : c.isHere(x.id) ? c.t('kWillOut') : c.t('kWillIn')}</div>${absent(x.id) ? `<div style="font-size:13px;color:#8A5A00">${c.t('kAbsentNote')}</div>` : ''}</button>`; }).join('')}</div>
        <button class="btn k-main" data-act="knext" ${K.sel.size ? '' : 'disabled'}>${c.t('kNext')}</button>`;
    } else if (K.mode === 'health') {
      const arriving = [...K.sel].filter(id => !c.isHere(id)).map(id => S.kids.find(x => x.id === id));
      h = `<h1>${c.t('kHealth')}</h1><p class="k-msg" style="max-width:560px">${c.t('kHealthTxt')}</p>
        <div class="k-card">${arriving.map(kid => `<div class="k-kid"><h2 style="font-size:24px;margin:0 0 8px">${c.esc(kid.first)}</h2>${k.questions.map(q => { const v = (K.health[kid.id] || {})[q.id] === true; return `<div class="k-q"><span>${c.esc(c.lang === 'es' ? q.es : q.en)}</span><div class="seg" role="group" aria-label="${c.esc(c.lang === 'es' ? q.es : q.en)}"><button data-act="kans" data-v="${kid.id}|${q.id}|0" aria-pressed="${!v}">${c.t('no')}</button><button data-act="kans" data-v="${kid.id}|${q.id}|1" aria-pressed="${v}">${c.t('yes')}</button></div></div>`; }).join('')}</div>`).join('')}
        <label class="f" style="color:#2B2A26">${c.t('kNoteT')}<textarea class="in" id="knote" maxlength="300">${c.esc(K.note)}</textarea></label></div>
        <div class="row" style="justify-content:center"><button class="btn k-ghost" data-act="kmode" data-v="family">← ${c.t('kBackBtn')}</button><button class="btn k-main" data-act="khealthok">${c.t('kNext')}</button></div>`;
    } else if (K.mode === 'pickup') {
      const leaving = [...K.sel].filter(id => c.isHere(id)).map(id => S.kids.find(x => x.id === id));
      const names = leaving.map(x => x.first).join(', ');
      let people = (leaving[0] ? leaving[0].pickups : []).filter(p => leaving.every(kd => kd.pickups.some(q => q.name === p.name)));
      h = `<h1 style="font-size:32px">${c.esc(fmt(c, 'kWho', { kids: names }))}</h1><p class="k-msg" style="max-width:560px">${c.t('kWhoTxt')}</p>
        ${people.length ? `<div class="kid-tiles">${people.map((p, i) => `<button class="kid-tile person" data-act="kwho" data-v="${i}" aria-pressed="${K.who === p.name}">${face(c, p, 72)}<span>${c.esc(p.name)}<span style="display:block;font-size:14px;color:#5E5A50">${c.esc(p.rel || '')}</span>${p.verified ? '' : `<span class="pill warn" style="margin-top:4px">${c.t('kNewPerson')}</span>`}</span></button>`).join('')}</div>` : `<p class="k-card" style="color:#2B2A26">${c.t('kNoPeople')}</p>`}
        <div class="row" style="justify-content:center"><button class="btn k-ghost" data-act="kmode" data-v="family">← ${c.t('kBackBtn')}</button><button class="btn k-main" data-act="kfinish" ${K.who ? '' : 'disabled'}>${c.t('kConfirm')}</button></div>`;
      K._people = people;
    } else if (K.mode === 'idperson') {
      const p = K.whoP;
      h = `<h1>${c.t('kIdTitle')}</h1><div class="k-card" style="color:#2B2A26;text-align:center">${face(c, p, 120).replace('display:block', 'display:block;margin:0 auto 12px')}<p style="font-size:22px;font-weight:800;margin:0">${c.esc(p.name)}</p><p class="muted" style="margin:2px 0 10px">${c.esc(p.rel || '')}</p><p style="font-size:18px;margin:0">${c.t('kFirstTime')}</p></div>
        <div class="row" style="justify-content:center"><button class="btn k-ghost" data-act="kmode" data-v="family">${c.t('kCancel')}</button><button class="btn k-main" data-act="kidperson">${c.t('kIdOk')}</button></div>`;
    } else if (K.mode === 'idcheck') {
      const n = K.notice; const kid = S.kids.find(x => x.id === n.kidId);
      h = `<h1>${c.t('kIdTitle')}</h1><div class="k-card" style="color:#2B2A26;text-align:center">${face(c, { name: n.who }, 96).replace('display:block', 'display:block;margin:0 auto 10px')}<p style="font-size:20px;margin:0">${c.esc(fmt(c, 'kIdTxt', { who: n.who, kid: kid ? kid.first : '' }))}</p></div>
        <div class="row" style="justify-content:center"><button class="btn k-ghost" data-act="kmode" data-v="pin">${c.t('kCancel')}</button><button class="btn k-main" data-act="kidok">${c.t('kIdOk')}</button></div>`;
    } else if (K.mode === 'done') {
      const d = K.done || {};
      h = `<div class="k-check" aria-hidden="true">${X.checkSvg().replace('width="18" height="18"', 'width="96" height="96"')}</div><h1>${c.t('kDone')}</h1>
        ${d.in ? `<p class="k-msg">${fmt(c, 'kDoneIn', { n: d.in })}</p>` : ''}${d.out ? `<p class="k-msg">${fmt(c, 'kDoneOut', { n: d.out })}</p>` : ''}${d.flag ? `<p class="k-card" style="color:#2B2A26;font-weight:800">${c.t('kSeeStaff')}</p>` : ''}`;
      clearTimeout(K._t); K._t = setTimeout(() => { if (K.mode === 'done') reset(c); }, d.flag ? 6000 : 3000);
    }
    el.innerHTML = h;
    const pwf = document.getElementById('kpw');
    if (pwf) { const inp = pwf.querySelector('input'); setTimeout(() => inp.focus(), 50);
      pwf.onsubmit = async (e) => { e.preventDefault(); const b = pwf.querySelector('button'); b.disabled = true;
        try { await SB.signIn((window.LFC_ME || {}).email, inp.value); exitKiosk(c); } catch (x) { draw(c, c.t('kPwBad')); } }; }
    if (msg && K.mode === 'owner') { const d = el.querySelector('.pin-dots'); if (d && d.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-10px)' }, { transform: 'translateX(10px)' }, { transform: 'none' }], { duration: 300 }); }
    if (K.mode === 'qr') startCam(c);
    const first = el.querySelector('.k-main:not([disabled]), .keypad button, button'); if (first && !el.contains(document.activeElement)) first.focus({ preventScroll: true });
  }

  async function startCam(c) {
    if (!('BarcodeDetector' in window)) { K.mode = 'pin'; draw(c, c.t('kQrNo')); return; }
    try {
      const det = new window.BarcodeDetector({ formats: ['qr_code'] });
      K.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      const v = document.getElementById('kcam'); if (!v) return stopCam(); v.srcObject = K.stream; await v.play();
      const tick = async () => {
        if (K.mode !== 'qr' || !K.stream) return;
        try { const r = await det.detect(v); if (r[0]) { const raw = r[0].rawValue || ''; const f = raw.startsWith('LFC:') && c.S.families.find(x => x.kioskToken === raw.slice(4)); stopCam(); if (f) { K.fam = f; K.mode = 'family'; K.sel = new Set(); if (f.lang) c.setLang(f.lang); draw(c); } else { K.mode = 'pin'; draw(c, c.t('kQrBad')); } return; } } catch (e) { }
        setTimeout(tick, 250);
      }; tick();
    } catch (e) { stopCam(); K.mode = 'pin'; draw(c, c.t('kQrCam')); }
  }

  function finish(c) {
    const S = c.S; const inN = [], outN = []; let flag = false;
    [...K.sel].forEach(id => {
      const kid = S.kids.find(x => x.id === id);
      if (c.isHere(id)) { const who = K.who || (kid.pickups[0] && kid.pickups[0].name) || K.fam.name; c.checkOut(id, who + (K.idChecked ? ' (PIN, ID ✓)' : ' (PIN)'), K.idChecked ? { idChecked: true } : {}); outN.push(id); }
      else {
        const ans = K.health[id] || {}; const qs = cfg(c).health ? cfg(c).questions : [];
        const flagged = qs.filter(q => q.flag && ans[q.id]).map(q => q.id);
        if (flagged.length) flag = true;
        const who = (kid.pickups[0] && kid.pickups[0].name) || K.fam.name;
        c.checkIn(id, who + ' (PIN)', cfg(c).health ? { health: { answers: ans, flagged, note: K.note } } : {}); inN.push(id);
      }
    });
    K.done = { in: inN.length, out: outN.length, flag }; K.mode = 'done'; draw(c);
  }

  function exitKiosk(c) { stopCam(); K.mode = 'pin'; K.pin = ''; document.getElementById('kiosk').hidden = true; X.inert(false); c.adminLangRestore(); c.render(); }
  // Esc starts leaving the kiosk (digits and Backspace are handled in admin.js)
  document.addEventListener('keydown', (e) => {
    const el = document.getElementById('kiosk'); if (!el || el.hidden || e.key !== 'Escape' || e.target.closest('input, textarea')) return;
    e.preventDefault(); const c = X._ctx();
    if (K.mode === 'owner' || K.mode === 'ownerpw') X.actions.kmode(c, 'pin'); else X.actions.kexit(c);
  });

  /* ---------- kiosk actions (override admin.js) ---------- */
  X.actions.kiosk = (c) => { c.adminLangSave(); document.getElementById('kiosk').hidden = false; X.inert(true); reset(c); };
  X.actions.kexit = (c) => { stopCam(); K.mode = 'owner'; K.pin = ''; draw(c); };
  X.actions.kmode = (c, v) => { stopCam(); if (v === 'pin' && K.mode !== 'family') { c.adminLangRestore(); } K.mode = v || 'pin'; K.pin = ''; if (v === 'pin') { K.fam = null; K.sel = new Set(); } draw(c); };
  X.actions.kqr = (c) => { K.mode = 'qr'; draw(c); };
  X.actions.ksel = (c, id) => { K.sel.has(id) ? K.sel.delete(id) : K.sel.add(id); draw(c); };
  X.actions.knext = (c) => {
    const arriving = [...K.sel].filter(id => !c.isHere(id)); const leaving = [...K.sel].filter(id => c.isHere(id));
    if (arriving.length && cfg(c).health && cfg(c).questions.length) { K.mode = 'health'; draw(c); return; }
    if (leaving.length && cfg(c).askPickup) { K.mode = 'pickup'; draw(c); return; }
    finish(c);
  };
  X.actions.kans = (c, v) => { const [kid, q, yes] = v.split('|'); K.health[kid] = K.health[kid] || {}; K.health[kid][q] = yes === '1'; const n = document.getElementById('knote'); if (n) K.note = n.value; draw(c); };
  X.actions.khealthok = (c) => { const n = document.getElementById('knote'); if (n) K.note = n.value.trim(); const leaving = [...K.sel].filter(id => c.isHere(id)); if (leaving.length && cfg(c).askPickup) { K.mode = 'pickup'; draw(c); } else finish(c); };
  X.actions.kwho = (c, i) => { const p = (K._people || [])[Number(i)]; K.who = p ? p.name : null; K.whoP = p || null; draw(c); };
  X.actions.kfinish = (c) => { if (K.whoP && !K.whoP.verified && cfg(c).requireId) { K.mode = 'idperson'; draw(c); return; } finish(c); };
  X.actions.kidperson = (c) => {
    const f = c.S.families.find(x => (x.people || []).some(p => p.id === K.whoP.pid)); const p = f && f.people.find(x => x.id === K.whoP.pid);
    if (p) { p.verified = true; p.verifiedAt = new Date().toISOString(); p.verifiedBy = c.t('nav_kioskset'); p.history = p.history || []; p.history.push({ at: p.verifiedAt, es: 'Identificación revisada en el kiosko en su primera recogida', en: 'ID checked at the kiosk on first pickup' }); }
    K.idChecked = true; finish(c);
  };
  X.actions.kidok = (c) => { const n = K.notice; c.checkOut(n.kidId, n.who + ' (' + c.t('code') + ', ID ✓)', { idChecked: true }); n.used = true; c.persist(); K.done = { out: 1 }; K.mode = 'done'; draw(c); };
  X.actions.kconfirm = (c) => X.actions.knext(c);
  X.actions.key = (c, v) => {
    const S = c.S; const k = cfg(c);
    if (K.mode === 'pin') { const lk = lock(); if ((lk.until || 0) > Date.now()) { draw(c); return; } }
    const need = K.mode === 'code' ? 6 : K.mode === 'owner' ? (S.settings.ownerPin || '0000').length : k.pinLen;
    if (v === '⌫') K.pin = K.pin.slice(0, -1); else if (K.pin.length < need) K.pin += v;
    if (K.pin.length < need) { draw(c); return; }
    const pin = K.pin; K.pin = '';
    if (K.mode === 'owner') {
      if (pin === (S.settings.ownerPin || '0000')) exitKiosk(c);
      else draw(c, c.t('kWrong'));
      return;
    }
    if (K.mode === 'code') {
      const n = c.todayNotices().find(x => x.type === 'pickup' && x.code === pin && !x.used);
      if (n && c.isHere(n.kidId)) { K.notice = n; if (k.requireId) { K.mode = 'idcheck'; draw(c); } else { c.checkOut(n.kidId, n.who + ' (' + c.t('code') + ')'); n.used = true; c.persist(); K.done = { out: 1 }; K.mode = 'done'; draw(c); } }
      else draw(c, c.t('kCodeBad'));
      return;
    }
    const f = S.families.find(x => x.pin === pin && S.kids.some(kd => kd.active && kd.familyId === x.id));
    if (f) { setLock({}); K.fam = f; K.mode = 'family'; K.sel = new Set(); if (f.lang) c.setLang(f.lang); draw(c); }
    else { const lk = lock(); const tries = (lk.tries || 0) + 1; if (tries >= k.lockTries) setLock({ tries: 0, until: Date.now() + k.lockSecs * 1000 }); else setLock({ tries }); draw(c, tries >= k.lockTries ? fmt(c, 'kLocked', { n: k.lockSecs }) : c.t('kWrong')); }
  };

  /* ---------- health alerts on Today ---------- */
  const baseBanner = X.todayBanner;
  X.todayBanner = (c) => {
    const flagged = c.S.attendance.filter(a => a.date === c.todayStr() && a.health && a.health.flagged && a.health.flagged.length);
    const qs = cfg(c).questions;
    return (flagged.length ? `<div class="list" style="margin-top:14px">${flagged.map(a => { const kid = c.S.kids.find(x => x.id === a.kidId); return `<div class="alert bad"><div style="flex:1"><b>${c.t('healthFlag')}: ${c.esc(kid ? kid.first : '')}</b> · ${a.health.flagged.map(id => { const q = qs.find(x => x.id === id); return c.esc(q ? (c.lang === 'es' ? q.es : q.en) : id); }).join(' · ')}${a.health.note ? `<div>${c.esc(a.health.note)}</div>` : ''}</div></div>`; }).join('')}</div>` : '') + baseBanner(c);
  };

  /* ---------- pickup rows with photos (kid profile) ---------- */
  X.pickRow = (c, p, i) => `<div class="pick-row" data-pick="${i}"><div class="pick-face">${face(c, p, 56)}<label class="btn small" style="margin-top:6px">${p.photo ? c.t('changePhoto') : c.t('photo')}<input type="file" accept="image/*" data-act="pickphoto" style="position:absolute;width:1px;height:1px;opacity:0"></label><input type="hidden" name="pph" value="${c.esc(p.photo || '')}"></div>
    <div class="fgrid" style="flex:1"><label class="f">${c.t('name')}<input class="in" name="pn" value="${c.esc(p.name)}"></label><label class="f">${c.t('rel')}<input class="in" name="pr" value="${c.esc(p.rel)}"></label><label class="f">${c.t('phone')}<input class="in" name="pp" type="tel" value="${c.esc(p.phone)}"></label></div></div>`;
  X.changes.pickphoto = (c, v, el) => {
    const file = el.files && el.files[0]; if (!file || !/^image\//.test(file.type) || file.size > 15e6) return;
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => { const s = 160; const cv = document.createElement('canvas'); cv.width = s; cv.height = s; const g = cv.getContext('2d'); const m = Math.min(img.width, img.height);
      g.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s); const data = cv.toDataURL('image/jpeg', 0.8); URL.revokeObjectURL(url);
      const row = el.closest('.pick-row'); row.querySelector('[name=pph]').value = data; row.querySelector('.pick-face').firstElementChild.outerHTML = `<img src="${data}" alt="" width="56" height="56" style="width:56px;height:56px;border-radius:50%;object-fit:cover;display:block">`; };
    img.src = url;
  };

  /* ---------- admin page: Kiosk settings ---------- */
  X.views.kioskset = (c) => {
    const S = c.S; const k = cfg(c);
    const tog = (key, lbl) => `<label class="row" style="gap:10px;font-weight:700;min-height:44px"><input type="checkbox" data-act="kset" data-v="${key}" ${k[key] ? 'checked' : ''} style="width:22px;height:22px">${c.t(lbl)}</label>`;
    const today = S.attendance.filter(a => a.date === c.todayStr() && a.health);
    const fams = S.families.filter(f => LFC.familyKids(S, f.id).length);
    return `<h2 class="sec" style="margin-top:4px">${c.t('ks_title')}</h2><p class="muted">${c.t('ks_txt')}</p>
    <div class="dash"><section class="card">${tog('qr', 'ks_qr')}${tog('health', 'ks_health')}${tog('askPickup', 'ks_ask')}${tog('requireId', 'ks_id')}${tog('notify', 'ks_notify')}
      <div class="fgrid" style="margin-top:10px"><label class="f">${c.t('ks_pinlen')}<select class="in" data-act="kpinlen"><option value="4" ${k.pinLen === 4 ? 'selected' : ''}>4</option><option value="6" ${k.pinLen === 6 ? 'selected' : ''}>6</option></select></label>
      <label class="f">${c.t('ks_owner')}<input class="in" inputmode="numeric" maxlength="6" data-act="kowner" value="${c.esc(S.settings.ownerPin || '0000')}"></label>
      <label class="f">${c.t('ks_tries')}<input class="in" type="number" min="3" max="10" data-act="knum" data-v="lockTries" value="${k.lockTries}"></label>
      <label class="f">${c.t('ks_secs')}<input class="in" type="number" min="30" max="600" data-act="knum" data-v="lockSecs" value="${k.lockSecs}"></label></div>
      <p class="muted" style="font-size:13px;margin:8px 0 0">${c.t('ks_pinNote')}</p></section>
    <section class="card"><h3>${c.t('ks_today')}</h3>${today.filter(a => a.health.flagged && a.health.flagged.length || a.health.note).map(a => { const kid = S.kids.find(x => x.id === a.kidId); return `<div class="alert ${a.health.flagged.length ? 'bad' : ''}" style="margin-bottom:8px"><div><b>${c.esc(kid ? kid.first : '')}</b> ${a.health.flagged.map(id => { const q = k.questions.find(x => x.id === id); return c.esc(q ? (c.lang === 'es' ? q.es : q.en) : ''); }).join(' · ')}${a.health.note ? `<div>${c.esc(a.health.note)}</div>` : ''}</div></div>`; }).join('') || `<p class="muted" style="margin:0">${c.t('ks_noHealth')}</p>`}</section></div>
    <h2 class="sec">${c.t('ks_q')}</h2>
    <div class="list">${k.questions.map((q, i) => `<div class="card fgrid"><label class="f">${c.t('ks_qes')}<input class="in" data-act="kq" data-v="${i}|es" value="${c.esc(q.es)}"></label><label class="f">${c.t('ks_qen')}<input class="in" data-act="kq" data-v="${i}|en" value="${c.esc(q.en)}"></label>
      <div class="row" style="align-self:end"><label class="row" style="gap:8px;font-weight:700"><input type="checkbox" data-act="kqflag" data-v="${i}" ${q.flag ? 'checked' : ''} style="width:22px;height:22px">${c.t('ks_qflag')}</label><button class="icon-x" data-act="kqdel" data-v="${i}" aria-label="${c.t('del')}">×</button></div></div>`).join('')}</div>
    <button class="btn" style="margin-top:10px" data-act="kqadd">${c.t('ks_qadd')}</button>
    <h2 class="sec">${c.t('ks_fams')}</h2>
    <div class="list">${fams.map(f => `<div class="item"><div><b>${c.esc(f.name)}</b><div class="muted" style="font-size:14px">${c.t('ks_pinShown')}: <b>${c.esc(f.pin)}</b></div></div>
      <div class="row"><label class="row" style="gap:6px;font-weight:700"><input type="checkbox" data-act="kfnotify" data-v="${f.id}" ${f.notify !== false ? 'checked' : ''} style="width:22px;height:22px">${c.t('ks_notifyF')}</label>
      <button class="btn small" data-act="knewpin" data-v="${f.id}">${c.t('ks_newpin')}</button><button class="btn small" data-act="kshowqr" data-v="${f.id}">${c.t('ks_showqr')}</button></div></div>`).join('')}</div>`;
  };
  const save = (c, re) => { c.persist(); c.toast(c.t('saved')); if (re) c.render(); };
  X.changes.kset = (c, key, el) => { cfg(c)[key] = el.checked; save(c); };
  X.changes.knum = (c, key, el) => { cfg(c)[key] = Math.max(1, parseInt(el.value, 10) || 1); save(c); };
  X.changes.kowner = (c, v, el) => { const p = el.value.replace(/\D/g, ''); if (p.length < 4 || p.length > 6) { c.toast(c.t('ownerBad')); el.value = c.S.settings.ownerPin; return; } c.S.settings.ownerPin = p; save(c); };
  X.changes.kpinlen = (c, v, el) => { const n = Number(el.value); if (n === cfg(c).pinLen) return; if (!confirm(c.t('ks_regen'))) { el.value = cfg(c).pinLen; return; } cfg(c).pinLen = n; c.S.families.forEach(f => { f.pin = randPin(n); }); save(c, true); };
  X.changes.kq = (c, v, el) => { const [i, l] = v.split('|'); cfg(c).questions[Number(i)][l] = el.value.trim(); save(c); };
  X.changes.kqflag = (c, i, el) => { cfg(c).questions[Number(i)].flag = el.checked; save(c); };
  X.changes.kfnotify = (c, id, el) => { const f = c.S.families.find(x => x.id === id); f.notify = el.checked; save(c); };
  X.actions.kqdel = (c, i) => { cfg(c).questions.splice(Number(i), 1); save(c, true); };
  X.actions.kqadd = (c) => { cfg(c).questions.push({ id: 'q' + LFC.uid(), es: '', en: '', flag: true }); save(c, true); };
  X.actions.knewpin = (c, id) => { const f = c.S.families.find(x => x.id === id); f.pin = randPin(cfg(c).pinLen); save(c, true); };
  X.actions.kshowqr = (c, id) => {
    const f = c.S.families.find(x => x.id === id);
    c.$('#dlg-body').innerHTML = `<div class="row between noprint" style="margin-bottom:10px"><h2>${c.esc(f.name)}</h2><button class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <div class="card" style="text-align:center"><h3 style="justify-content:center">Little Farm Childcare · QR</h3><div style="display:inline-block">${window.LFCQR.svg('LFC:' + f.kioskToken, 240)}</div><p style="font-weight:800;margin:6px 0 0">${c.esc(f.name)}</p></div>
      <p class="muted noprint">${c.t('ks_qrTxt')}</p><div class="row noprint"><button class="btn primary" data-act="print">${c.t('print')}</button><button class="btn" data-act="knewqr" data-v="${f.id}">${c.t('ks_newqr')}</button></div>`;
    const d = document.getElementById('dlg'); if (!d.open) d.showModal();
  };
  X.actions.knewqr = (c, id) => { const f = c.S.families.find(x => x.id === id); f.kioskToken = LFC.token(); c.persist(); X.actions.kshowqr(c, id); c.toast(c.t('saved')); };
  X.badges = ((base) => (c) => Object.assign(base(c), { kioskset: c.S.attendance.filter(a => a.date === c.todayStr() && a.health && a.health.flagged && a.health.flagged.length).length }))(X.badges);
  X.icon = ((base) => (id, size) => id === 'kioskset' ? `<svg width="${size || 20}" height="${size || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M10 17h4M9 8h2v2H9zM13 8h2v2h-2zM9 12h2M13 12h2"/></svg>` : base(id, size))(X.icon);
})();
