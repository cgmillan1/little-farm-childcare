/* Little Farm: roles (owner / teacher), team accounts, this device's notifications, and the note helper
   (dictation + bilingual writing with AI). Teachers never see money pages; the database also blocks it. */
(function () {
  const X = window.LFCX; const CLOUD = !!window.LFC_CLOUD;
  Object.assign(X.T.es, {
    nav_team: 'Equipo y cuenta', tm_title: 'Equipo y cuenta', tm_me: 'Tu cuenta', tm_role: { owner: 'Dueño', teacher: 'Maestra o maestro' }, tm_signOut: 'Salir', tm_pass: 'Cambiar contraseña', tm_passSent: 'Te mandamos un correo para cambiarla.',
    tm_team: 'Equipo', tm_teamTxt: 'Invita a tu personal con su correo. Las maestras ven el día a día (niños, entradas, notas, medicinas, calendario) pero nunca el dinero ni los ajustes del negocio.', tm_invite: 'Invitar', tm_email: 'Correo', tm_name: 'Nombre', tm_roleL: 'Rol',
    tm_pendingInv: 'Invitación pendiente', tm_remove: 'Quitar acceso', tm_removeQ: '¿Quitar el acceso de {who}?', tm_invited: 'Invitación guardada. Dile que entre a esta página, toque "¿Te invitaron? Crea tu cuenta" y use este correo.', tm_you: 'Tú',
    tm_push: 'Avisos en este teléfono', tm_pushTxt: 'Recibe un aviso cuando un papá manda un mensaje, un aviso o un permiso.', tm_pushOn: 'Activar avisos', tm_pushOff: 'Desactivar', tm_pushIsOn: 'Avisos activados en este teléfono.', tm_pushNo: 'Este navegador no puede recibir avisos.', tm_pushDenied: 'Los avisos están bloqueados. Actívalos en los ajustes del navegador.', tm_iosInstall: 'En iPhone: toca Compartir y luego "Agregar a pantalla de inicio". Abre Little Farm desde ese ícono y activa los avisos ahí.',
    tm_backup: 'Respaldo', tm_backupTxt: 'Descarga una copia de todos los datos. Guárdala en un lugar privado una vez por semana.', tm_backupBtn: 'Descargar respaldo', tm_install: 'Instalar como app', tm_installTxt: 'Agrega Little Farm a la pantalla de inicio para abrirla como una app.', tm_ownerOnly: 'Esta sección es solo para el dueño.',
    ai_dictate: 'Dictar', ai_stop: 'Parar', ai_write: 'Escribir en español e inglés', ai_working: 'Escribiendo...', ai_demo: 'En la versión real la IA escribe la nota en los dos idiomas.', ai_fail: 'No se pudo usar la IA ahora. Puedes guardar la nota así.', ai_hint: 'Tip: dicta en tu idioma y la IA la deja clara en español e inglés. Revísala antes de guardar.', ai_limit: 'Se llegó al límite de hoy de notas con IA.'
  });
  Object.assign(X.T.en, {
    nav_team: 'Team and account', tm_title: 'Team and account', tm_me: 'Your account', tm_role: { owner: 'Owner', teacher: 'Teacher' }, tm_signOut: 'Sign out', tm_pass: 'Change password', tm_passSent: 'We sent you an email to change it.',
    tm_team: 'Team', tm_teamTxt: 'Invite your staff by email. Teachers see daily work (children, check-ins, notes, medicines, calendar) but never money or business settings.', tm_invite: 'Invite', tm_email: 'Email', tm_name: 'Name', tm_roleL: 'Role',
    tm_pendingInv: 'Invitation pending', tm_remove: 'Remove access', tm_removeQ: 'Remove access for {who}?', tm_invited: 'Invitation saved. Tell them to open this page, tap "Were you invited? Create your account" and use this email.', tm_you: 'You',
    tm_push: 'Notifications on this phone', tm_pushTxt: 'Get a notice when a parent sends a message, a notice or a permission.', tm_pushOn: 'Turn on notifications', tm_pushOff: 'Turn off', tm_pushIsOn: 'Notifications are on for this phone.', tm_pushNo: 'This browser cannot receive notifications.', tm_pushDenied: 'Notifications are blocked. Turn them on in the browser settings.', tm_iosInstall: 'On iPhone: tap Share, then "Add to Home Screen". Open Little Farm from that icon and turn on notifications there.',
    tm_backup: 'Backup', tm_backupTxt: 'Download a copy of all the data. Keep it somewhere private, once a week.', tm_backupBtn: 'Download backup', tm_install: 'Install as an app', tm_installTxt: 'Add Little Farm to the home screen to open it like an app.', tm_ownerOnly: 'This section is for the owner only.',
    ai_dictate: 'Dictate', ai_stop: 'Stop', ai_write: 'Write in Spanish and English', ai_working: 'Writing...', ai_demo: 'In the real version AI writes the note in both languages.', ai_fail: 'AI is not available right now. You can save the note as it is.', ai_hint: 'Tip: dictate in your language and AI makes it clear in Spanish and English. Check it before saving.', ai_limit: 'Today\'s limit of AI notes was reached.'
  });
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => o[k] == null ? '' : o[k]);
  const role = window.LFC_ROLE;

  /* ---------- teachers: no money pages ---------- */
  if (role === 'teacher') {
    const hide = ['money', 'business', 'enroll', 'kioskset'];
    X.nav.forEach(g => { g.items = g.items.filter(id => !hide.includes(id)); });
    const blocked = (c) => `<div class="empty" style="margin-top:20px">${c.t('tm_ownerOnly')}</div>`;
    hide.forEach(id => { X.views[id] = blocked; X.top[id] = () => ''; X.extra[id] = () => ''; });
  }
  if (CLOUD) {
    X.nav[X.nav.length - 1].items.push('team');
    X.actions.reset = () => { };
  }
  X.icon = ((b) => (id, size) => id === 'team' ? `<svg width="${size || 20}" height="${size || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5M15 14.2c3.3-.6 6.5 1.6 6.5 5.8"/></svg>` : b(id, size))(X.icon);

  /* ---------- team page (real mode) ---------- */
  let team = null, pushOn = null, pushMsg = '';
  async function loadTeam(c) {
    try {
      const [m, inv] = await Promise.all([SB.select('staff_members', 'select=user_id,email,name,role&order=created_at.asc'), role === 'owner' ? SB.select('staff_invites', 'select=email,name,role') : Promise.resolve([])]);
      team = { members: m, invites: inv };
    } catch (e) { team = { members: [], invites: [], err: e.message }; }
    pushOn = !!(window.LFCPush && await LFCPush.current());
    c.render();
  }
  X.views.team = (c) => {
    if (!CLOUD) return '';
    if (!team) { loadTeam(c); return `<div class="card skel" style="height:160px" aria-busy="true"></div>`; }
    const me = window.LFC_ME || {};
    const P = window.LFCPush || {};
    return `<h2 class="sec" style="margin-top:4px">${c.t('tm_title')}</h2>
    <div class="grid">
      <section class="card"><h3 style="margin-top:0">${c.t('tm_me')}</h3><p style="margin:0"><b>${c.esc(me.email || '')}</b></p><p class="muted" style="margin:4px 0 12px">${c.esc(c.t('tm_role')[role] || role)}</p>
        <div class="row" style="gap:8px"><button class="btn small" data-act="tmpass">${c.t('tm_pass')}</button><button class="btn small" data-act="tmout">${c.t('tm_signOut')}</button></div></section>
      <section class="card"><h3 style="margin-top:0">${c.t('tm_push')}</h3><p class="muted" style="margin-top:0">${c.t('tm_pushTxt')}</p>
        ${!P.supported ? `<p>${P.needsInstall ? c.t('tm_iosInstall') : c.t('tm_pushNo')}</p>` : P.needsInstall ? `<p>${c.t('tm_iosInstall')}</p>` : pushOn ? `<p class="ok" style="font-weight:800">${c.t('tm_pushIsOn')}</p><button class="btn small" data-act="tmpushoff">${c.t('tm_pushOff')}</button>` : `<button class="btn primary" data-act="tmpush">${c.t('tm_pushOn')}</button>`}
        ${pushMsg ? `<p class="bad" role="alert">${c.esc(pushMsg)}</p>` : ''}</section>
      ${role === 'owner' ? `<section class="card"><h3 style="margin-top:0">${c.t('tm_backup')}</h3><p class="muted" style="margin-top:0">${c.t('tm_backupTxt')}</p><button class="btn small" data-act="tmbackup">${c.t('tm_backupBtn')}</button></section>` : ''}
    </div>
    ${role === 'owner' ? `<section class="card" style="margin-top:16px"><h3 style="margin-top:0">${c.t('tm_team')}</h3><p class="muted" style="margin-top:0">${c.t('tm_teamTxt')}</p>
      <div class="list">${team.members.map(m => `<div class="item"><div style="flex:1;min-width:0"><b>${c.esc(m.name || m.email)}</b> <span class="muted">${c.esc(m.email)}</span></div><span class="pill ${m.role === 'owner' ? 'ok' : 'neutral'}">${c.esc(c.t('tm_role')[m.role])}</span>${m.user_id === me.id ? `<span class="muted">${c.t('tm_you')}</span>` : `<button class="btn small" data-act="tmrm" data-v="${c.esc(m.user_id)}|">${c.t('tm_remove')}</button>`}</div>`).join('')}
        ${team.invites.map(i => `<div class="item"><div style="flex:1;min-width:0"><b>${c.esc(i.name || i.email)}</b> <span class="muted">${c.esc(i.email)}</span></div><span class="pill warn">${c.t('tm_pendingInv')}</span><button class="btn small" data-act="tmrm" data-v="|${c.esc(i.email)}">${c.t('tm_remove')}</button></div>`).join('')}</div>
      <form id="tminv" class="row" style="gap:10px;align-items:flex-end;margin-top:14px"><label class="f" style="margin:0;flex:1;min-width:180px">${c.t('tm_email')}<input class="in" type="email" name="e" required></label><label class="f" style="margin:0;flex:1;min-width:140px">${c.t('tm_name')}<input class="in" name="n" required></label>
        <label class="f" style="margin:0">${c.t('tm_roleL')}<select class="in" name="r"><option value="teacher">${c.t('tm_role').teacher}</option><option value="owner">${c.t('tm_role').owner}</option></select></label><button class="btn primary">${c.t('tm_invite')}</button></form></section>` : ''}`;
  };
  X.after = ((b) => (c, view) => {
    b(c, view);
    const f = view.querySelector('#tminv'); if (f) f.addEventListener('submit', async (e) => { e.preventDefault(); const fd = new FormData(f);
      try { await SB.rpc('invite_staff', { p_email: fd.get('e'), p_name: fd.get('n'), p_role: fd.get('r') }); c.toast(c.t('tm_invited')); team = null; c.render(); } catch (x) { c.toast(x.message); } });
  })(X.after);
  X.actions.tmbackup = (c) => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(c.S)], { type: 'application/json' }));
    a.download = 'little-farm-respaldo-' + c.todayStr() + '.json'; document.body.appendChild(a); a.click(); a.remove();
  };
  X.actions.tmout = () => window.LFCC && LFCC.signOut();
  X.actions.tmpass = async (c) => { try { await SB.recover((window.LFC_ME || {}).email); c.toast(c.t('tm_passSent')); } catch (e) { c.toast(e.message); } };
  X.actions.tmrm = async (c, v) => { const [uid, email] = v.split('|'); const who = email || (team.members.find(m => m.user_id === uid) || {}).email; if (!confirm(fmt(c.t('tm_removeQ'), { who }))) return;
    try { await SB.rpc('remove_staff', { p_user: uid || null, p_email: email || null }); team = null; c.render(); } catch (e) { c.toast(e.message); } };
  X.actions.tmpush = async (c) => {
    pushMsg = '';
    try {
      const key = (window.LFC_CONFIG && LFC_CONFIG.vapid) || (await SB.fn('notify', { vapid: true })).key;
      const s = await LFCPush.subscribe(key);
      await SB.rpc('staff_push', { p_endpoint: s.endpoint, p_p256dh: s.p256dh, p_auth: s.auth, p_lang: c.lang });
      pushOn = true;
    } catch (e) { pushMsg = e.message === 'denied' ? c.t('tm_pushDenied') : e.message; }
    c.render();
  };
  X.actions.tmpushoff = async (c) => { await LFCPush.unsubscribe(); pushOn = false; c.render(); };

  /* ---------- note helper: dictation + AI in both languages ---------- */
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  function enhance(form) {
    const ta = form.querySelector('textarea[name=text]'); if (!ta || form.querySelector('.ai-bar')) return;
    const c = X._ctx();
    ta.insertAdjacentHTML('afterend', `<div class="ai-bar">${Rec ? `<button type="button" class="btn small" data-ai="mic" aria-pressed="false">${X.icon('mic', 16)}<span>${c.t('ai_dictate')}</span></button>` : ''}<button type="button" class="btn small" data-ai="write">${X.icon('spark', 16)}<span>${c.t('ai_write')}</span></button><p class="muted" style="margin:4px 0 0;font-size:13px;width:100%">${c.t('ai_hint')}</p></div>`);
    const mic = form.querySelector('[data-ai=mic]'), wr = form.querySelector('[data-ai=write]');
    if (mic) mic.onclick = () => {
      if (rec) { rec.stop(); return; }
      rec = new Rec(); rec.lang = c.lang === 'en' ? 'en-US' : 'es-MX'; rec.interimResults = true; rec.continuous = true;
      const start = ta.value ? ta.value.replace(/\s*$/, ' ') : '';
      rec.onresult = (e) => { let s = ''; for (let i = 0; i < e.results.length; i++) s += e.results[i][0].transcript; ta.value = start + s; };
      rec.onend = () => { rec = null; mic.setAttribute('aria-pressed', 'false'); mic.querySelector('span').textContent = c.t('ai_dictate'); };
      rec.onerror = () => { if (rec) rec.stop(); };
      rec.start(); mic.setAttribute('aria-pressed', 'true'); mic.querySelector('span').textContent = c.t('ai_stop');
    };
    wr.onclick = async () => {
      const text = ta.value.trim(); if (!text) { ta.focus(); return; }
      if (!CLOUD) { c.toast(c.t('ai_demo')); return; }
      if (rec) rec.stop();
      const kidName = (form.querySelector('p b') || {}).textContent || '';
      wr.disabled = true; wr.setAttribute('aria-busy', 'true'); const lbl = wr.querySelector('span'); lbl.textContent = c.t('ai_working'); ta.classList.add('ai-busy');
      try {
        const r = await SB.fn('ai-note', { text, kid: kidName.split(' ')[0], type: (form.querySelector('[name=type]') || {}).value || 'note' });
        if (r && r.es && r.en) { ta.value = r.es.trim() + ' / ' + r.en.trim(); if (ta.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) ta.animate([{ background: '#E6EEDC' }, { background: '#fff' }], { duration: 700 }); }
        else c.toast(c.t('ai_fail'));
      } catch (e) { c.toast(e.status === 429 ? c.t('ai_limit') : c.t('ai_fail')); }
      wr.disabled = false; wr.removeAttribute('aria-busy'); lbl.textContent = c.t('ai_write'); ta.classList.remove('ai-busy');
    };
  }
  new MutationObserver(() => { const f = document.getElementById('noteform'); if (f) enhance(f); if (!f && rec) rec.stop(); }).observe(document.getElementById('dlg-body'), { childList: true });
  X.icon = ((b) => (id, size) => id === 'mic' ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>`
    : id === 'spark' ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2 5.5L19.5 10 14 12l-2 5.5L10 12 4.5 10 10 8.5zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>` : b(id, size))(X.icon);

  /* app install + service worker */
  if (window.LFCPush) LFCPush.register();
})();
