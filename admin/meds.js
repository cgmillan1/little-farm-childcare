/* Little Farm: medicine permissions and dose log (admin). Utah asks for: child, medicine, how to give it,
   condition, dose, times and dates, parent signature and date; records kept on site; parents told right away
   about a reaction or a mistake. */
(function () {
  const X = window.LFCX;
  Object.assign(X.T.es, {
    nav_meds: 'Medicinas', md_title: 'Medicinas', md_txt: 'Solo damos medicina con permiso firmado por el papá o la mamá, en su envase original con etiqueta. Cada dosis queda registrada y la familia recibe un aviso.',
    md_due: 'Dosis de hoy', md_noDue: 'No hay dosis para hoy.', md_give: 'Dar dosis', md_given: 'Dada', md_late: 'Atrasada', md_next: 'Más tarde', md_now: 'Ahora',
    md_pending: 'Permisos por revisar', md_active: 'Permisos activos', md_none: 'Nada aquí.', md_log: 'Registro de dosis (6 semanas)', md_print: 'Imprimir registro',
    md_kid: 'Niño', md_name: 'Medicina', md_reason: 'Para qué es', md_dose: 'Dosis', md_route: 'Cómo se da', md_times: 'Horas', md_from: 'Desde', md_to: 'Hasta', md_instr: 'Instrucciones', md_signed: 'Firmó', md_on: 'el',
    routes: { oral: 'Por la boca', topical: 'En la piel', inhaled: 'Inhalada', drops: 'Gotas', other: 'Otra' },
    md_review: 'Revisar', md_accept: 'Aceptar permiso', md_decline: 'No aceptar', md_check: 'Tengo la medicina en su envase original con la etiqueta, y coincide con este permiso', md_declineWhy: 'Por qué no se acepta', md_checkedBy: 'Revisó',
    md_paper: 'Agregar permiso en papel', md_paperTxt: 'Úsalo solo si el papá firmó el formulario en papel. Lo normal es que lo pidan desde su link.', md_paperCheck: 'Tengo el formulario firmado y con fecha', md_parent: 'Nombre del papá o mamá que firmó',
    md_rights: 'Niño, medicina, dosis, hora y forma correctos', md_by: 'La dio', md_note: 'Nota (opcional)', md_saveDose: 'Registrar dosis', md_time: 'Hora',
    md_problem: 'Reportar reacción o error', md_problemTxt: 'Utah pide avisar a la familia de inmediato. Esto les manda un aviso urgente y crea un reporte para que lo firmen.', md_what: 'Qué pasó', md_send: 'Avisar a la familia ahora',
    md_nGiven: 'Le dimos {med} ({dose}) a {kid} a las {time}.', md_nAccepted: 'Aceptamos el permiso de {med} para {kid}.', md_nDeclined: 'No pudimos aceptar el permiso de {med} para {kid}: {why}', md_nProblem: 'Urgente sobre la medicina de {kid}: {what} Llámanos.',
    md_stEnded: 'Terminado', md_stPending: 'Por revisar', md_stActive: 'Activo', md_stDeclined: 'No aceptado', md_end: 'Terminar', md_banner: '{n} dosis de medicina toca dar pronto.', md_bannerP: '{n} permiso(s) de medicina por revisar.', md_see: 'Ver',
    md_needFields: 'Llena niño, medicina, para qué es, dosis, horas y fechas.', md_save: 'Guardar', md_parentSrc: 'desde su link', md_paperSrc: 'en papel'
  });
  Object.assign(X.T.en, {
    nav_meds: 'Medicines', md_title: 'Medicines', md_txt: 'We only give medicine with a permission signed by a parent, in its original labeled container. Every dose is logged and the family gets a notice.',
    md_due: "Today's doses", md_noDue: 'No doses today.', md_give: 'Give dose', md_given: 'Given', md_late: 'Late', md_next: 'Later', md_now: 'Now',
    md_pending: 'Permissions to review', md_active: 'Active permissions', md_none: 'Nothing here.', md_log: 'Dose log (6 weeks)', md_print: 'Print log',
    md_kid: 'Child', md_name: 'Medicine', md_reason: 'What it is for', md_dose: 'Dose', md_route: 'How it is given', md_times: 'Times', md_from: 'From', md_to: 'Until', md_instr: 'Instructions', md_signed: 'Signed by', md_on: 'on',
    routes: { oral: 'By mouth', topical: 'On the skin', inhaled: 'Inhaled', drops: 'Drops', other: 'Other' },
    md_review: 'Review', md_accept: 'Accept permission', md_decline: 'Decline', md_check: 'I have the medicine in its original labeled container, and it matches this permission', md_declineWhy: 'Why it is declined', md_checkedBy: 'Checked by',
    md_paper: 'Add a paper permission', md_paperTxt: 'Only if the parent signed the paper form. Normally parents request it from their link.', md_paperCheck: 'I have the signed and dated form', md_parent: 'Name of the parent who signed',
    md_rights: 'Right child, medicine, dose, time and route', md_by: 'Given by', md_note: 'Note (optional)', md_saveDose: 'Log dose', md_time: 'Time',
    md_problem: 'Report a reaction or mistake', md_problemTxt: 'Utah asks to tell the family right away. This sends an urgent notice and creates a report for them to sign.', md_what: 'What happened', md_send: 'Tell the family now',
    md_nGiven: 'We gave {kid} {med} ({dose}) at {time}.', md_nAccepted: 'We accepted the permission for {kid}\'s {med}.', md_nDeclined: 'We could not accept the permission for {kid}\'s {med}: {why}', md_nProblem: 'Urgent about {kid}\'s medicine: {what} Please call us.',
    md_stEnded: 'Ended', md_stPending: 'To review', md_stActive: 'Active', md_stDeclined: 'Declined', md_end: 'End', md_banner: '{n} medicine dose(s) due soon.', md_bannerP: '{n} medicine permission(s) to review.', md_see: 'See',
    md_needFields: 'Fill in child, medicine, what it is for, dose, times and dates.', md_save: 'Save', md_parentSrc: 'from their link', md_paperSrc: 'on paper'
  });
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => o[k] == null ? '' : o[k]);
  const L = (lang) => X.T[lang];
  X.nav[0].items.splice(X.nav[0].items.indexOf('kids') + 1, 0, 'meds');
  X.icon = ((b) => (id, size) => id === 'meds' ? `<svg width="${size || 20}" height="${size || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-45 12 12.5)"/><path d="M9.5 9.5l5 5"/></svg>` : b(id, size))(X.icon);

  const toM = (hm) => { const [h, m] = String(hm || '0:0').split(':').map(Number); return h * 60 + m; };
  const nowM = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
  const activeOn = (m, d) => m.status === 'active' && (!m.start || m.start <= d) && (!m.end || m.end >= d);
  // every scheduled dose today with its state
  function dosesToday(S, today) {
    const out = [];
    (S.meds || []).filter(m => activeOn(m, today)).forEach(m => (m.times || []).forEach(tm => {
      const logs = (S.medLog || []).filter(l => l.medId === m.id && !l.problem && l.at.slice(0, 10) === today);
      const given = logs.find(l => l.slot === tm) || logs.find(l => !l.slot && Math.abs(toM(l.at.slice(11, 16)) - toM(tm)) <= 90);
      const diff = toM(tm) - nowM();
      out.push({ m, tm, given, state: given ? 'given' : diff < -30 ? 'late' : diff <= 30 ? 'now' : 'next' });
    }));
    return out.sort((a, b) => a.tm.localeCompare(b.tm));
  }
  const kidOf = (c, id) => c.S.kids.find(k => k.id === id) || { first: '?', last: '' };
  X.mdDoses = dosesToday;

  X.badges = ((b) => (c) => Object.assign(b(c), { meds: (c.S.meds || []).filter(m => m.status === 'pending').length + dosesToday(c.S, c.todayStr()).filter(d => d.state === 'now' || d.state === 'late').length }))(X.badges);
  const baseBanner = X.todayBanner;
  X.todayBanner = (c) => {
    const due = dosesToday(c.S, c.todayStr()).filter(d => d.state === 'now' || d.state === 'late').length; const pend = (c.S.meds || []).filter(m => m.status === 'pending').length;
    const b = (txt) => `<div class="alert" style="margin-top:14px;background:#F3E3F1"><div style="flex:1">${c.esc(txt)}</div><button class="btn small" data-act="tab" data-v="meds">${c.t('md_see')}</button></div>`;
    return (due ? b(fmt(c.t('md_banner'), { n: due })) : '') + (pend ? b(fmt(c.t('md_bannerP'), { n: pend })) : '') + baseBanner(c);
  };

  function medLine(c, m) {
    const k = kidOf(c, m.kidId);
    return `<div style="flex:1 1 240px;min-width:0"><b>${c.esc(k.first)}</b> · ${c.esc(m.name)} <span class="muted">(${c.esc(m.dose)}, ${c.esc((c.t('routes') || {})[m.route] || m.route || '')})</span>
      <div class="muted" style="font-size:14px">${c.esc(m.reason)} · ${c.esc((m.times || []).join(', '))} · ${c.fmtDate(m.start)} ${m.end ? '- ' + c.fmtDate(m.end) : ''}</div>
      ${m.instructions ? `<div style="font-size:14px">${c.esc(m.instructions)}</div>` : ''}
      <div class="muted" style="font-size:13px">${c.t('md_signed')} ${c.esc(m.signedBy || '')} ${c.t('md_on')} ${c.fmtDate(String(m.signedAt || '').slice(0, 10))} · ${m.source === 'paper' ? c.t('md_paperSrc') : c.t('md_parentSrc')}${m.checkedBy ? ' · ' + c.t('md_checkedBy') + ' ' + c.esc(m.checkedBy) : ''}</div></div>`;
  }

  X.views.meds = (c) => {
    const today = c.todayStr(); const S = c.S;
    const doses = dosesToday(S, today);
    const pend = (S.meds || []).filter(m => m.status === 'pending');
    const act = (S.meds || []).filter(m => m.status === 'active' && (!m.end || m.end >= today));
    const since = c.todayStr ? new Date(Date.now() - 42 * 864e5).toISOString().slice(0, 10) : '';
    const log = (S.medLog || []).filter(l => l.at.slice(0, 10) >= since).sort((a, b) => b.at.localeCompare(a.at));
    const pill = { given: ['ok', c.t('md_given')], late: ['bad', c.t('md_late')], now: ['warn', c.t('md_now')], next: ['neutral', c.t('md_next')] };
    return `<div class="row between"><h2 class="sec" style="margin:4px 0">${c.t('md_title')}</h2><button class="btn" data-act="mdpaper">${c.t('md_paper')}</button></div>
    <p class="muted">${c.t('md_txt')}</p>
    <h3 class="sec">${c.t('md_due')}</h3>
    <div class="list">${doses.map(d => { const k = kidOf(c, d.m.kidId); const p = pill[d.state];
      return `<div class="item"><div style="display:flex;gap:12px;align-items:center;flex:1;min-width:0"><b style="font-size:20px;min-width:56px">${c.esc(d.tm)}</b><div style="min-width:0"><b>${c.esc(k.first)}</b> · ${c.esc(d.m.name)} <span class="muted">${c.esc(d.m.dose)}</span>${d.given ? `<div class="muted" style="font-size:13px">${c.fmtTime(d.given.at)} · ${c.esc(d.given.by)}</div>` : ''}</div></div>
        <span class="pill ${p[0]}">${p[1]}</span>${d.given ? '' : `<button class="btn small ${d.state === 'next' ? '' : 'primary'}" data-act="mdgive" data-v="${d.m.id}|${d.tm}">${c.t('md_give')}</button>`}</div>`; }).join('') || `<div class="empty">${c.t('md_noDue')}</div>`}</div>
    ${pend.length ? `<h3 class="sec">${c.t('md_pending')}</h3><div class="list">${pend.map(m => `<div class="item" style="align-items:flex-start">${medLine(c, m)}<button class="btn small primary" data-act="mdreview" data-v="${m.id}">${c.t('md_review')}</button></div>`).join('')}</div>` : ''}
    <h3 class="sec">${c.t('md_active')}</h3>
    <div class="list">${act.map(m => `<div class="item" style="align-items:flex-start">${medLine(c, m)}<div class="row" style="gap:6px"><button class="btn small" data-act="mdproblem" data-v="${m.id}">${c.t('md_problem')}</button><button class="btn small" data-act="mdend" data-v="${m.id}">${c.t('md_end')}</button></div></div>`).join('') || `<div class="empty">${c.t('md_none')}</div>`}</div>
    <div class="row between" style="margin-top:18px"><h3 class="sec" style="margin:0">${c.t('md_log')}</h3><button class="btn small" onclick="window.print()">${c.t('md_print')}</button></div>
    <div class="tbl" style="margin-top:8px;background:#fff"><table><thead><tr><th>${c.t('md_time')}</th><th>${c.t('md_kid')}</th><th>${c.t('md_name')}</th><th>${c.t('md_dose')}</th><th>${c.t('md_by')}</th></tr></thead><tbody>
      ${log.map(l => { const m = (S.meds || []).find(x => x.id === l.medId) || {}; return `<tr${l.problem ? ' class="bad"' : ''}><td>${c.fmtDate(l.at.slice(0, 10))} ${c.fmtTime(l.at)}</td><td>${c.esc(kidOf(c, l.kidId).first)}</td><td>${c.esc(m.name || '')}${l.problem ? ' · ' + c.esc(l.note) : ''}</td><td>${c.esc(l.dose || '')}</td><td>${c.esc(l.by || '')}</td></tr>`; }).join('') || `<tr><td colspan="5" class="muted">${c.t('md_none')}</td></tr>`}</tbody></table></div>`;
  };

  const dlg = (c, html, onSubmit) => {
    c.$('#dlg-body').innerHTML = html; const d = document.getElementById('dlg'); d.showModal();
    const f = d.querySelector('form'); if (f) f.addEventListener('submit', (e) => { e.preventDefault(); onSubmit(new FormData(f), f, d, e.submitter); });
  };
  const head = (c, title) => `<div class="row between" style="margin-bottom:12px"><h2>${c.esc(title)}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>`;
  const staffSel = (c, name) => `<select class="in" name="by" required>${c.S.staff.map(s => `<option>${c.esc(s.name)}</option>`).join('')}${c.S.staff.length ? '' : `<option>${c.esc((window.LFC_ME && LFC_ME.email) || 'Little Farm')}</option>`}</select>`;
  const both = (k, o) => [fmt(X.T.es[k], o), fmt(X.T.en[k], o)];

  X.actions.mdgive = (c, v) => {
    const [id, tm] = v.split('|'); const m = c.S.meds.find(x => x.id === id); if (!m) return; const k = kidOf(c, m.kidId);
    const now = new Date(); const hm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    dlg(c, `<form>${head(c, c.t('md_give'))}<p style="font-size:20px"><b>${c.esc(k.first)}</b> · ${c.esc(m.name)}</p><p class="muted">${c.esc(m.instructions || '')}</p>
      <div class="grid2"><label class="f">${c.t('md_dose')}<input class="in" name="dose" value="${c.esc(m.dose)}" required></label><label class="f">${c.t('md_time')}<input class="in" type="time" name="tm" value="${hm}" required></label></div>
      <label class="f">${c.t('md_by')}${staffSel(c)}</label><label class="f">${c.t('md_note')}<input class="in" name="note"></label>
      <label class="row" style="gap:10px;font-weight:800;min-height:44px;margin:8px 0 14px"><input type="checkbox" required style="width:24px;height:24px">${c.t('md_rights')}</label>
      <button class="btn primary">${c.t('md_saveDose')}</button></form>`, (fd, f, d) => {
      const at = c.todayStr() + 'T' + fd.get('tm') + ':00';
      c.S.medLog.push({ id: LFC.uid(), medId: m.id, kidId: m.kidId, at, slot: tm, dose: String(fd.get('dose')).slice(0, 80), by: String(fd.get('by')), note: String(fd.get('note') || '').slice(0, 300) });
      const [es, en] = both('md_nGiven', { med: m.name, dose: fd.get('dose'), kid: k.first, time: fd.get('tm') });
      LFC.notifyFamily(c.S, k.familyId, es, en); c.persist(); d.close(); c.toast(c.t('saved')); c.render();
    });
  };
  X.actions.mdreview = (c, v) => {
    const m = c.S.meds.find(x => x.id === v); if (!m) return; const k = kidOf(c, m.kidId);
    dlg(c, `<form>${head(c, c.t('md_review'))}<div class="item" style="align-items:flex-start">${medLine(c, m)}</div>
      <label class="row" style="gap:10px;font-weight:800;min-height:44px;margin:12px 0"><input type="checkbox" name="ok" style="width:24px;height:24px">${c.t('md_check')}</label>
      <label class="f">${c.t('md_checkedBy')}${staffSel(c)}</label>
      <label class="f">${c.t('md_declineWhy')}<input class="in" name="why"></label>
      <div class="row" style="gap:8px;margin-top:12px"><button class="btn primary" name="go" value="accept">${c.t('md_accept')}</button><button class="btn" name="go" value="decline" formnovalidate>${c.t('md_decline')}</button></div></form>`, (fd, f, d, sub) => {
      const go = (sub && sub.value) || 'accept';
      if (go === 'accept') {
        if (!fd.get('ok')) { f.querySelector('[name=ok]').focus(); X.shake && X.shake(f.querySelector('[name=ok]').parentNode); return; }
        Object.assign(m, { status: 'active', checkedBy: String(fd.get('by')), checkedAt: new Date().toISOString() });
        const [es, en] = both('md_nAccepted', { med: m.name, kid: k.first }); LFC.notifyFamily(c.S, k.familyId, es, en);
      } else {
        const why = String(fd.get('why') || '').trim(); if (!why) { f.querySelector('[name=why]').focus(); return; }
        Object.assign(m, { status: 'declined', declinedWhy: why, checkedBy: String(fd.get('by')), checkedAt: new Date().toISOString() });
        const [es, en] = both('md_nDeclined', { med: m.name, kid: k.first, why }); LFC.notifyFamily(c.S, k.familyId, es, en);
      }
      c.persist(); d.close(); c.toast(c.t('saved')); c.render();
    });
  };
  X.actions.mdend = (c, v) => { const m = c.S.meds.find(x => x.id === v); if (!m) return; m.status = 'ended'; m.end = c.todayStr(); c.persist(); c.render(); };
  X.actions.mdproblem = (c, v) => {
    const m = c.S.meds.find(x => x.id === v); if (!m) return; const k = kidOf(c, m.kidId);
    dlg(c, `<form>${head(c, c.t('md_problem'))}<p><b>${c.esc(k.first)}</b> · ${c.esc(m.name)}</p><p class="muted">${c.t('md_problemTxt')}</p>
      <label class="f">${c.t('md_what')}<textarea class="in" name="what" rows="3" required minlength="5"></textarea></label><label class="f">${c.t('md_by')}${staffSel(c)}</label>
      <button class="btn primary" style="margin-top:12px">${c.t('md_send')}</button></form>`, (fd, f, d) => {
      const what = String(fd.get('what')).trim().slice(0, 600); const at = new Date().toISOString();
      c.S.medLog.push({ id: LFC.uid(), medId: m.id, kidId: m.kidId, at: at.slice(0, 19), dose: '', by: String(fd.get('by')), note: what, problem: true });
      c.S.incidents.push({ id: LFC.uid(), kidId: m.kidId, date: c.todayStr(), text: m.name + ': ' + what, signedBy: null, signedAt: null });
      c.S.messages.push({ id: LFC.uid(), familyId: k.familyId, from: 'staff', at, text: fmt(X.T.es.md_nProblem, { kid: k.first, what }) + ' / ' + fmt(X.T.en.md_nProblem, { kid: k.first, what }), urgent: true });
      const [es, en] = both('md_nProblem', { kid: k.first, what }); LFC.notifyFamily(c.S, k.familyId, es, en);
      c.persist(); d.close(); c.toast(c.t('saved')); c.render();
    });
  };
  // form shared with the parent portal (same fields)
  X.medFields = (c, kids) => `<label class="f">${c.t('md_kid')}<select class="in" name="kid" required>${kids.map(k => `<option value="${k.id}">${c.esc(k.first + ' ' + k.last)}</option>`).join('')}</select></label>
    <div class="grid2"><label class="f">${c.t('md_name')}<input class="in" name="name" required maxlength="120"></label><label class="f">${c.t('md_reason')}<input class="in" name="reason" required maxlength="200"></label></div>
    <div class="grid2"><label class="f">${c.t('md_dose')}<input class="in" name="dose" required maxlength="80"></label><label class="f">${c.t('md_route')}<select class="in" name="route">${Object.entries(c.t('routes')).map(([k, l]) => `<option value="${k}">${c.esc(l)}</option>`).join('')}</select></label></div>
    <fieldset><legend>${c.t('md_times')}</legend><div class="row" style="gap:8px">${[0, 1, 2, 3].map(i => `<input class="in" type="time" name="t${i}" aria-label="${c.t('md_times')} ${i + 1}" style="width:130px"${i === 0 ? ' required' : ''}>`).join('')}</div></fieldset>
    <div class="grid2"><label class="f">${c.t('md_from')}<input class="in" type="date" name="start" required value="${c.todayStr()}"></label><label class="f">${c.t('md_to')}<input class="in" type="date" name="end" required></label></div>
    <label class="f">${c.t('md_instr')}<input class="in" name="instr" maxlength="500"></label>`;
  X.medRead = (fd) => ({ kidId: fd.get('kid'), name: String(fd.get('name')).trim(), reason: String(fd.get('reason')).trim(), dose: String(fd.get('dose')).trim(), route: fd.get('route'),
    times: [0, 1, 2, 3].map(i => fd.get('t' + i)).filter(Boolean).sort(), start: fd.get('start'), end: fd.get('end'), instructions: String(fd.get('instr') || '').trim() });
  X.actions.mdpaper = (c) => {
    dlg(c, `<form>${head(c, c.t('md_paper'))}<p class="muted">${c.t('md_paperTxt')}</p>${X.medFields(c, c.activeKids())}
      <label class="f">${c.t('md_parent')}<input class="in" name="parent" required minlength="3"></label>
      <label class="row" style="gap:10px;font-weight:800;min-height:44px;margin:8px 0"><input type="checkbox" required style="width:24px;height:24px">${c.t('md_paperCheck')}</label>
      <label class="row" style="gap:10px;font-weight:800;min-height:44px;margin:0 0 12px"><input type="checkbox" required style="width:24px;height:24px">${c.t('md_check')}</label>
      <label class="f">${c.t('md_checkedBy')}${staffSel(c)}</label><button class="btn primary" style="margin-top:12px">${c.t('md_save')}</button></form>`, (fd, f, d) => {
      const m = X.medRead(fd); if (!m.times.length || m.end < m.start) { c.toast(c.t('md_needFields')); return; }
      c.S.meds.push(Object.assign(m, { id: LFC.uid(), signedBy: String(fd.get('parent')).trim(), signedAt: new Date().toISOString(), source: 'paper', status: 'active', checkedBy: String(fd.get('by')), checkedAt: new Date().toISOString() }));
      c.persist(); d.close(); c.toast(c.t('saved')); c.render();
    });
  };
})();
