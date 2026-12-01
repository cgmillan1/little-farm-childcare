/* Parent portal extras: calendar, medicines, learning progress and phone notifications. */
(function () {
  const T = {
    es: { cal: 'Calendario', meds: 'Medicinas', calNone: 'No hay nada próximo.', addCal: 'Agregar a mi calendario', ct: { event: 'Evento', closed: 'Cerrado', meeting: 'Junta', reminder: 'Recordatorio' },
      mdTitle: 'Medicinas', mdTxt: 'Para que le demos una medicina a tu hijo necesitamos tu permiso firmado. Trae la medicina en su envase original con la etiqueta.', mdAsk: 'Pedir que le den una medicina', mdNone: 'No hay medicinas registradas.',
      mdSt: { pending: 'Esperando revisión', active: 'Activo', declined: 'No aceptado', ended: 'Terminado' }, mdGiven: 'Dosis dadas', mdKid: 'Niño', mdName: 'Medicina', mdReason: 'Para qué es', mdDose: 'Dosis', mdRoute: 'Cómo se da', mdTimes: 'A qué horas', mdFrom: 'Desde', mdTo: 'Hasta', mdInstr: 'Instrucciones (opcional)',
      routes: { oral: 'Por la boca', topical: 'En la piel', inhaled: 'Inhalada', drops: 'Gotas', other: 'Otra' },
      mdAuth: 'Autorizo a Little Farm Childcare a darle a {kid} {med} ({dose}, {route}) para {reason}, a las {times}, del {from} al {to}.', mdSign: 'Escribe tu nombre completo para firmar', mdGuard: 'Confirmo que soy el papá, la mamá o el tutor legal', mdSend: 'Firmar y enviar', mdSent: 'Permiso enviado. Little Farm lo revisa cuando entregues la medicina.', mdNeed: 'Llena todos los datos, al menos una hora y la firma.', cancel: 'Cancelar', why: 'Motivo',
      lrTitle: 'Así va aprendiendo', lrNone: 'La maestra todavía no registra observaciones.', lrOpen: 'Ver reporte completo', lrClose: 'Cerrar reporte',
      pushT: 'Recibe avisos en tu teléfono', pushTxt: 'Te avisamos cuando tu hijo entra o sale, cuando le damos medicina y cuando hay recordatorios.', pushOn: 'Activar avisos', pushIsOn: 'Avisos activados en este teléfono.', pushOff: 'Desactivar', pushDenied: 'Los avisos están bloqueados. Actívalos en los ajustes del teléfono.', pushIOS: 'En iPhone: toca Compartir y luego "Agregar a pantalla de inicio". Abre Little Farm desde ese ícono y activa los avisos ahí.', pushFail: 'No se pudieron activar los avisos.',
      agr: 'Acuerdos firmados', signedBy: 'Firmado por' },
    en: { cal: 'Calendar', meds: 'Medicines', calNone: 'Nothing coming up.', addCal: 'Add to my calendar', ct: { event: 'Event', closed: 'Closed', meeting: 'Meeting', reminder: 'Reminder' },
      mdTitle: 'Medicines', mdTxt: 'We need your signed permission before giving your child any medicine. Bring it in its original labeled container.', mdAsk: 'Ask us to give a medicine', mdNone: 'No medicines on file.',
      mdSt: { pending: 'Waiting for review', active: 'Active', declined: 'Declined', ended: 'Ended' }, mdGiven: 'Doses given', mdKid: 'Child', mdName: 'Medicine', mdReason: 'What it is for', mdDose: 'Dose', mdRoute: 'How it is given', mdTimes: 'At what times', mdFrom: 'From', mdTo: 'Until', mdInstr: 'Instructions (optional)',
      routes: { oral: 'By mouth', topical: 'On the skin', inhaled: 'Inhaled', drops: 'Drops', other: 'Other' },
      mdAuth: 'I authorize Little Farm Childcare to give {kid} {med} ({dose}, {route}) for {reason}, at {times}, from {from} to {to}.', mdSign: 'Type your full name to sign', mdGuard: 'I confirm I am the parent or legal guardian', mdSend: 'Sign and send', mdSent: 'Permission sent. Little Farm reviews it when you drop off the medicine.', mdNeed: 'Fill in every field, at least one time and the signature.', cancel: 'Cancel', why: 'Reason',
      lrTitle: 'Learning progress', lrNone: 'The teacher has not recorded observations yet.', lrOpen: 'See full report', lrClose: 'Close report',
      pushT: 'Get notices on your phone', pushTxt: 'We let you know when your child checks in or out, when we give medicine and when there are reminders.', pushOn: 'Turn on notices', pushIsOn: 'Notices are on for this phone.', pushOff: 'Turn off', pushDenied: 'Notices are blocked. Turn them on in your phone settings.', pushIOS: 'On iPhone: tap Share, then "Add to Home Screen". Open Little Farm from that icon and turn on notices there.', pushFail: 'Could not turn on notices.',
      agr: 'Signed agreements', signedBy: 'Signed by' }
  };
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => o[k] == null ? '' : o[k]);
  const MS = window.LFC_MILESTONES;
  const tt = (c, k) => T[c.lang][k];
  const ageOf = (dob) => { const d = new Date(dob + 'T12:00:00'); const n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
  const dateL = (c, ds) => { const x = new Date(ds + 'T12:00:00').toLocaleDateString(c.lang === 'es' ? 'es-MX' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' }); return x.charAt(0).toUpperCase() + x.slice(1); };
  let medForm = false, openReport = null, pushState = null, pushMsg = '';

  window.LFCP = {
    top: {}, extra: {}, views: {}, actions: {},
    tabs(c, tabs) {
      const today = LFC.iso(new Date());
      const soon = (c.S.events || []).filter(e => (e.end || e.date) >= today && e.date <= LFC.iso(LFC.addDays(new Date(), 7))).length;
      const i = tabs.findIndex(x => x[0] === 'menu');
      tabs.splice(i + 1, 0, ['cal', tt(c, 'cal'), soon]);
      const j = tabs.findIndex(x => x[0] === 'notice');
      tabs.splice(j, 0, ['meds', tt(c, 'meds'), (c.S.meds || []).filter(m => m.status === 'declined' && !m.seen).length]);
    },
    after(c, tab) {
      const f = document.getElementById('medf'); if (f) f.addEventListener('input', () => preview(c, f));
      if (f) f.addEventListener('submit', (e) => submitMed(c, e));
      if (tab === 'meds') { let ch = false; (c.S.meds || []).forEach(m => { if (m.status === 'declined' && !m.seen) { m.seen = true; ch = true; } }); }
    }
  };
  const L = window.LFCP;

  /* calendar */
  L.views.cal = (c) => {
    const today = LFC.iso(new Date());
    const ev = (c.S.events || []).filter(e => (e.end || e.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
    const col = { event: '#3F5A73', closed: '#A8382B', meeting: '#3E6330', reminder: '#8A5A00' };
    return `<h2 class="sec" style="margin-top:4px">${tt(c, 'cal')}</h2><div class="list">${ev.map(e => `<div class="item" style="border-left:6px solid ${col[e.type] || col.event}">
      <div style="flex:1 1 200px;min-width:0"><b>${c.esc(c.lang === 'es' ? e.es : e.en)}</b><div class="muted">${c.esc(dateL(c, e.date))}${e.end && e.end !== e.date ? ' - ' + c.esc(dateL(c, e.end)) : ''}${e.time ? ' · ' + c.esc(e.time) : ''}</div>${e.notes ? `<div style="font-size:14px">${c.esc(c.half(e.notes))}</div>` : ''}</div>
      <span class="pill neutral">${c.esc(tt(c, 'ct')[e.type] || '')}</span><button class="btn small" data-act="ics" data-v="${e.id}">${tt(c, 'addCal')}</button></div>`).join('') || `<div class="empty">${tt(c, 'calNone')}</div>`}</div>`;
  };
  L.actions.ics = (c, id) => {
    const e = (c.S.events || []).find(x => x.id === id); if (!e) return;
    const d = (s) => s.replace(/-/g, ''); const next = (s) => LFC.iso(LFC.addDays(new Date(s + 'T12:00:00'), 1)).replace(/-/g, '');
    const title = (c.lang === 'es' ? e.es : e.en).replace(/[\r\n,;]/g, ' ');
    let when;
    if (e.time) { const [h, m] = e.time.split(':'); const st = d(e.date) + 'T' + h + m + '00'; const en = d(e.date) + 'T' + String(Math.min(23, Number(h) + 1)).padStart(2, '0') + m + '00'; when = `DTSTART;TZID=America/Denver:${st}\r\nDTEND;TZID=America/Denver:${en}`; }
    else when = `DTSTART;VALUE=DATE:${d(e.date)}\r\nDTEND;VALUE=DATE:${next(e.end || e.date)}`;
    const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Little Farm Childcare//ES\r\nBEGIN:VEVENT\r\nUID:${e.id}@littlefarm\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z\r\n${when}\r\nSUMMARY:${title}\r\nLOCATION:Little Farm Childcare\\, 7164 W Hikers Pass Dr\\, West Jordan UT\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'little-farm-' + e.date + '.ics'; document.body.appendChild(a); a.click(); a.remove();
  };

  /* medicines */
  L.views.meds = (c) => {
    const kids = c.kids(); const has = new Set(kids.map(k => k.id));
    const meds = (c.S.meds || []).filter(m => has.has(m.kidId)).sort((a, b) => String(b.signedAt).localeCompare(String(a.signedAt)));
    const pill = { pending: 'warn', active: 'ok', declined: 'bad', ended: 'neutral' };
    if (medForm) return medFormView(c, kids);
    return `<div class="row between"><h2 class="sec" style="margin:4px 0">${tt(c, 'mdTitle')}</h2><button class="btn primary" data-act="medask">${tt(c, 'mdAsk')}</button></div><p class="muted">${tt(c, 'mdTxt')}</p>
      <div class="list">${meds.map(m => { const k = kids.find(x => x.id === m.kidId) || {}; const log = (c.S.medLog || []).filter(l => l.medId === m.id && !l.problem).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 5);
        return `<div class="card"><div class="row between"><b>${c.esc(k.first)} · ${c.esc(m.name)}</b><span class="pill ${pill[m.status] || 'neutral'}">${c.esc(tt(c, 'mdSt')[m.status] || m.status)}</span></div>
          <div class="muted" style="font-size:14px">${c.esc(m.dose)} · ${c.esc((m.times || []).join(', '))} · ${c.esc(m.start)} - ${c.esc(m.end)}</div>
          ${m.status === 'declined' && m.declinedWhy ? `<p class="bad" style="margin:6px 0 0">${tt(c, 'why')}: ${c.esc(m.declinedWhy)}</p>` : ''}
          ${log.length ? `<p style="margin:8px 0 0;font-size:14px"><b>${tt(c, 'mdGiven')}:</b> ${log.map(l => c.esc(new Date(l.at).toLocaleString(c.lang === 'es' ? 'es-MX' : 'en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' }) + ' (' + l.by + ')')).join(' · ')}</p>` : ''}</div>`; }).join('') || `<div class="empty">${tt(c, 'mdNone')}</div>`}</div>`;
  };
  function medFormView(c, kids) {
    const today = LFC.iso(new Date());
    return `<form id="medf" class="card" novalidate><h2 style="margin-top:0">${tt(c, 'mdAsk')}</h2><p class="muted">${tt(c, 'mdTxt')}</p>
      <label class="f">${tt(c, 'mdKid')}<select class="in" name="kid">${kids.map(k => `<option value="${k.id}">${c.esc(k.first)}</option>`).join('')}</select></label>
      <label class="f">${tt(c, 'mdName')}<input class="in" name="name" maxlength="120" required></label>
      <label class="f">${tt(c, 'mdReason')}<input class="in" name="reason" maxlength="200" required></label>
      <label class="f">${tt(c, 'mdDose')}<input class="in" name="dose" maxlength="80" required placeholder="5 ml"></label>
      <label class="f">${tt(c, 'mdRoute')}<select class="in" name="route">${Object.entries(tt(c, 'routes')).map(([k, l]) => `<option value="${k}">${c.esc(l)}</option>`).join('')}</select></label>
      <fieldset style="border:2px solid var(--line);border-radius:14px;padding:10px 12px"><legend style="font-weight:800">${tt(c, 'mdTimes')}</legend><div class="row" style="gap:8px">${[0, 1, 2, 3].map(i => `<input class="in" type="time" name="t${i}" aria-label="${tt(c, 'mdTimes')} ${i + 1}" style="width:130px">`).join('')}</div></fieldset>
      <div class="row" style="gap:10px"><label class="f" style="flex:1">${tt(c, 'mdFrom')}<input class="in" type="date" name="start" value="${today}" min="${today}" required></label><label class="f" style="flex:1">${tt(c, 'mdTo')}<input class="in" type="date" name="end" min="${today}" required></label></div>
      <label class="f">${tt(c, 'mdInstr')}<input class="in" name="instr" maxlength="500"></label>
      <div class="card" style="background:var(--bg);margin:10px 0" id="med-auth" aria-live="polite"></div>
      <label class="f">${tt(c, 'mdSign')}<input class="in" name="sig" autocomplete="name" minlength="5" required></label>
      <label class="row" style="gap:10px;font-weight:800;min-height:44px"><input type="checkbox" name="guard" style="width:24px;height:24px">${tt(c, 'mdGuard')}</label>
      <div class="sticky-cta"><button type="button" class="btn" data-act="medcancel">${tt(c, 'cancel')}</button><button class="btn primary">${tt(c, 'mdSend')}</button></div></form>`;
  }
  function read(f) {
    const fd = new FormData(f);
    return { kidId: fd.get('kid'), name: String(fd.get('name') || '').trim(), reason: String(fd.get('reason') || '').trim(), dose: String(fd.get('dose') || '').trim(), route: fd.get('route'),
      times: [0, 1, 2, 3].map(i => fd.get('t' + i)).filter(Boolean).sort(), start: fd.get('start'), end: fd.get('end'), instructions: String(fd.get('instr') || '').trim(), sig: String(fd.get('sig') || '').trim(), guard: !!fd.get('guard') };
  }
  function preview(c, f) {
    const m = read(f); const k = c.kids().find(x => x.id === m.kidId) || {};
    document.getElementById('med-auth').textContent = fmt(tt(c, 'mdAuth'), { kid: k.first || '', med: m.name || '___', dose: m.dose || '___', route: (tt(c, 'routes')[m.route] || '').toLowerCase(), reason: m.reason || '___', times: m.times.join(', ') || '___', from: m.start || '___', to: m.end || '___' });
  }
  function submitMed(c, e) {
    e.preventDefault(); const f = e.target; const m = read(f);
    if (!m.name || !m.reason || !m.dose || !m.times.length || !m.start || !m.end || m.end < m.start || m.sig.length < 5 || !m.guard) {
      c.toast(tt(c, 'mdNeed')); if (f.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) f.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 300 }); return;
    }
    c.S.meds = c.S.meds || [];
    c.S.meds.push({ id: LFC.uid(), kidId: m.kidId, name: m.name, reason: m.reason, dose: m.dose, route: m.route, times: m.times, start: m.start, end: m.end, instructions: m.instructions, signedBy: m.sig, signedAt: new Date().toISOString(), source: 'parent', status: 'pending',
      authText: document.getElementById('med-auth').textContent });
    c.persist(); medForm = false; c.toast(tt(c, 'mdSent')); c.render(); window.scrollTo(0, 0);
  }
  L.actions.medask = (c) => { medForm = true; c.render(); window.scrollTo(0, 0); setTimeout(() => { const f = document.getElementById('medf'); if (f) { preview(c, f); f.querySelector('[name=name]').focus(); } }, 0); };
  L.actions.medcancel = (c) => { medForm = false; c.render(); };

  /* learning progress under the journal */
  L.extra.journal = (c) => {
    if (!MS) return '';
    return `<h2 class="sec">${tt(c, 'lrTitle')}</h2>${c.kids().map(k => {
      const latest = MS.latest(c.S.progress, k.id); const items = MS.forAge(ageOf(k.dob)); const lv = MS.levels[c.lang];
      const seen = items.filter(i => latest[i.id]);
      if (!seen.length) return `<div class="card" style="margin-bottom:12px"><b>${c.esc(k.first)}</b><p class="muted" style="margin:6px 0 0">${tt(c, 'lrNone')}</p></div>`;
      const dom = (window.LFCX_T || {});
      return `<div class="card" style="margin-bottom:12px"><div class="row between"><b style="font-size:20px">${c.esc(k.first)}</b><button class="btn small" data-act="lrfull" data-v="${k.id}" aria-expanded="${openReport === k.id}">${openReport === k.id ? tt(c, 'lrClose') : tt(c, 'lrOpen')}</button></div>
        <ul class="lr-mini">${seen.slice(0, 6).map(i => `<li><span class="lv l${latest[i.id].level}">${c.esc(lv[latest[i.id].level])}</span> ${c.esc(c.lang === 'es' ? i.es : i.en)}</li>`).join('')}</ul>
        ${openReport === k.id && window.LFC_REPORT ? LFC_REPORT(c.S, k, c.lang, c.esc, ageOf) : ''}</div>`;
    }).join('')}`;
  };
  L.actions.lrfull = (c, id) => { openReport = openReport === id ? null : id; c.render(); };

  /* signed agreements under Sign */
  L.extra.sign = (c) => { const a = (c.S.agreements || []).filter(x => c.fam && x.familyId === c.fam.id); if (!a.length) return '';
    return `<h2 class="sec">${tt(c, 'agr')}</h2><div class="list">${a.map(x => `<details class="card"><summary style="font-weight:800;min-height:44px;cursor:pointer">${c.esc(x.title)} · ${c.esc(String(x.signedAt).slice(0, 10))}</summary><p style="white-space:pre-wrap">${c.esc(x.text)}</p><p class="muted">${tt(c, 'signedBy')} ${c.esc(x.signedBy)}</p></details>`).join('')}</div>`; };

  /* phone notifications (real mode) */
  L.top.today = (c) => {
    if (!window.LFC_CLOUD || !window.LFCPush) return '';
    const P = window.LFCPush;
    if (pushState === null) { pushState = 'checking'; P.current().then(s => { pushState = s ? 'on' : 'off'; c.render(); }); return ''; }
    if (pushState === 'on' || pushState === 'checking') return '';
    if (pushState === 'hidden') return '';
    return `<div class="card push-card" style="margin-bottom:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div style="flex:1 1 220px"><b>${tt(c, 'pushT')}</b><p class="muted" style="margin:4px 0 0;font-size:14px">${P.needsInstall || !P.supported ? tt(c, 'pushIOS') : tt(c, 'pushTxt')}</p>${pushMsg ? `<p class="bad" style="margin:6px 0 0">${c.esc(pushMsg)}</p>` : ''}</div>
      ${P.supported && !P.needsInstall ? `<button class="btn primary" data-act="pushon">${tt(c, 'pushOn')}</button>` : ''}<button class="btn small" data-act="pushhide" aria-label="${tt(c, 'cancel')}">×</button></div>`;
  };
  L.actions.pushhide = (c) => { pushState = 'hidden'; c.render(); };
  L.actions.pushon = async (c, v, b) => {
    b.disabled = true; b.setAttribute('aria-busy', 'true'); pushMsg = '';
    try {
      const key = (window.LFC_CONFIG && LFC_CONFIG.vapid) || (await SB.fn('notify', { vapid: true }, false)).key;
      const s = await LFCPush.subscribe(key);
      const r = await window.LFCPB.call('portal_push', { p_endpoint: s.endpoint, p_p256dh: s.p256dh, p_auth: s.auth, p_lang: c.lang });
      if (r && r.error) throw new Error(r.error);
      pushState = 'on'; c.toast(tt(c, 'pushIsOn'));
    } catch (e) { pushMsg = e.message === 'denied' ? tt(c, 'pushDenied') : tt(c, 'pushFail'); }
    c.render();
  };
})();
