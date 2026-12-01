/* Little Farm: calendar of closed days, events and meetings, with reminders to families (admin). */
(function () {
  const X = window.LFCX;
  Object.assign(X.T.es, {
    nav_calendar: 'Calendario', cal_title: 'Calendario', cal_txt: 'Días cerrados, eventos y juntas. Las familias lo ven en su link y reciben un recordatorio los días que elijas antes.',
    cal_add: 'Agregar al calendario', cal_up: 'Próximos', cal_none: 'No hay nada próximo.', cal_prev: 'Mes anterior', cal_next: 'Mes siguiente', cal_today: 'Hoy',
    cal_type: 'Tipo', ct: { event: 'Evento', closed: 'Cerrado', meeting: 'Junta', reminder: 'Recordatorio' }, cal_es: 'Título en español', cal_en: 'Title in English', cal_date: 'Fecha', cal_end: 'Hasta (si son varios días)', cal_time: 'Hora (opcional)', cal_notes: 'Detalles (opcional)',
    cal_remind: 'Recordar a las familias', rem: { 0: 'No mandar recordatorio', 1: '1 día antes', 2: '2 días antes', 3: '3 días antes', 7: '1 semana antes' }, cal_now: 'Avisar ahora también', cal_save: 'Guardar', cal_del: 'Borrar', cal_delQ: '¿Borrar este evento?', cal_edit: 'Editar',
    cal_reminded: 'Recordatorio enviado', cal_nRem: 'Recordatorio: {title} el {date}{time}.', cal_nNew: 'Nuevo en el calendario: {title} el {date}{time}.', cal_at: ' a las ', cal_needTitle: 'Escribe el título en los dos idiomas.',
    wk: ['L', 'M', 'M', 'J', 'V', 'S', 'D']
  });
  Object.assign(X.T.en, {
    nav_calendar: 'Calendar', cal_title: 'Calendar', cal_txt: 'Closed days, events and meetings. Families see it in their link and get a reminder the days before that you choose.',
    cal_add: 'Add to calendar', cal_up: 'Coming up', cal_none: 'Nothing coming up.', cal_prev: 'Previous month', cal_next: 'Next month', cal_today: 'Today',
    cal_type: 'Type', ct: { event: 'Event', closed: 'Closed', meeting: 'Meeting', reminder: 'Reminder' }, cal_es: 'Title in Spanish', cal_en: 'Title in English', cal_date: 'Date', cal_end: 'Until (if several days)', cal_time: 'Time (optional)', cal_notes: 'Details (optional)',
    cal_remind: 'Remind families', rem: { 0: 'No reminder', 1: '1 day before', 2: '2 days before', 3: '3 days before', 7: '1 week before' }, cal_now: 'Also notify now', cal_save: 'Save', cal_del: 'Delete', cal_delQ: 'Delete this event?', cal_edit: 'Edit',
    cal_reminded: 'Reminder sent', cal_nRem: 'Reminder: {title} on {date}{time}.', cal_nNew: 'New on the calendar: {title} on {date}{time}.', cal_at: ' at ', cal_needTitle: 'Write the title in both languages.',
    wk: ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  });
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => o[k] == null ? '' : o[k]);
  const mi = X.nav[0].items.indexOf('menu'); X.nav[0].items.splice(mi < 0 ? X.nav[0].items.length : mi, 0, 'calendar');
  X.icon = ((b) => (id, size) => id === 'calendar' ? `<svg width="${size || 20}" height="${size || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>` : b(id, size))(X.icon);
  const COLORS = { event: '#3F5A73', closed: '#A8382B', meeting: '#3E6330', reminder: '#8A5A00' };
  const iso = (d) => LFC.iso(d);
  const dayOn = (e, d) => d >= e.date && d <= (e.end || e.date);
  let month = null; // 'YYYY-MM'

  function dateLabel(lang, ds) { const x = new Date(ds + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' }); return x.charAt(0).toUpperCase() + x.slice(1); }
  function notifyAll(c, key, e) {
    const fams = c.S.families.filter(f => c.S.kids.some(k => k.familyId === f.id && k.active));
    const o = (lang) => ({ title: lang === 'es' ? e.es : e.en, date: dateLabel(lang, e.date) + (e.end && e.end !== e.date ? ' - ' + dateLabel(lang, e.end) : ''), time: e.time ? X.T[lang].cal_at + e.time : '' });
    fams.forEach(f => LFC.notifyFamily(c.S, f.id, fmt(X.T.es[key], o('es')), fmt(X.T.en[key], o('en'))));
  }
  // send reminders that are due (runs whenever the admin app shows a page)
  X.calReminders = (c) => {
    const today = c.todayStr(); let n = 0;
    (c.S.events || []).forEach(e => {
      if (!e.remind || e.reminded || e.date < today) return;
      const from = iso(LFC.addDays(new Date(e.date + 'T12:00:00'), -Number(e.remind)));
      if (today >= from) { notifyAll(c, 'cal_nRem', e); e.reminded = true; n++; }
    });
    if (n) c.persist();
  };
  X.after = ((b) => (c, view) => { b(c, view); try { X.calReminders(c); } catch (e) { } })(X.after);

  X.views.calendar = (c) => {
    const today = c.todayStr(); month = month || today.slice(0, 7);
    const [y, m] = month.split('-').map(Number); const first = new Date(y, m - 1, 1); const lead = (first.getDay() + 6) % 7; const days = new Date(y, m, 0).getDate();
    const ev = c.S.events || [];
    const cells = []; for (let i = 0; i < lead; i++) cells.push('<div class="cal-cell off" aria-hidden="true"></div>');
    for (let d = 1; d <= days; d++) {
      const ds = month + '-' + String(d).padStart(2, '0'); const on = ev.filter(e => dayOn(e, ds));
      cells.push(`<div class="cal-cell${ds === today ? ' today' : ''}${on.some(e => e.type === 'closed') ? ' closed' : ''}"><span class="cal-d">${d}</span>${on.slice(0, 3).map(e => `<button class="cal-ev" style="--c:${COLORS[e.type] || COLORS.event}" data-act="caledit" data-v="${e.id}" title="${c.esc(c.lang === 'es' ? e.es : e.en)}">${c.esc(c.lang === 'es' ? e.es : e.en)}</button>`).join('')}</div>`);
    }
    const up = ev.filter(e => (e.end || e.date) >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 12);
    const mName = first.toLocaleDateString(c.lang === 'es' ? 'es-MX' : 'en-US', { month: 'long', year: 'numeric' });
    return `<div class="row between"><h2 class="sec" style="margin:4px 0">${c.t('cal_title')}</h2><button class="btn primary" data-act="caladd">${c.t('cal_add')}</button></div>
      <p class="muted">${c.t('cal_txt')}</p>
      <div class="cal-wrap"><div class="card cal"><div class="row between" style="margin-bottom:8px"><button class="btn small" data-act="calm" data-v="-1" aria-label="${c.t('cal_prev')}">&lsaquo;</button><b style="text-transform:capitalize;font-size:18px">${c.esc(mName)}</b><button class="btn small" data-act="calm" data-v="1" aria-label="${c.t('cal_next')}">&rsaquo;</button></div>
        <div class="cal-grid">${c.t('wk').map(w => `<div class="cal-h" aria-hidden="true">${w}</div>`).join('')}${cells.join('')}</div></div>
      <div><h3 class="sec" style="margin-top:0">${c.t('cal_up')}</h3><div class="list">${up.map(e => `<button class="item cal-item" data-act="caledit" data-v="${e.id}" style="--c:${COLORS[e.type] || COLORS.event}">
        <div style="flex:1;min-width:0;text-align:left"><b>${c.esc(c.lang === 'es' ? e.es : e.en)}</b><div class="muted" style="font-size:14px">${c.esc(dateLabel(c.lang, e.date))}${e.end && e.end !== e.date ? ' - ' + c.esc(dateLabel(c.lang, e.end)) : ''}${e.time ? ' · ' + c.esc(e.time) : ''}</div></div>
        <span class="pill neutral">${c.esc(c.t('ct')[e.type] || '')}</span>${e.reminded ? `<span class="pill ok">${c.t('cal_reminded')}</span>` : ''}</button>`).join('') || `<div class="empty">${c.t('cal_none')}</div>`}</div></div></div>`;
  };
  X.actions.calm = (c, v) => { const [y, m] = month.split('-').map(Number); const d = new Date(y, m - 1 + Number(v), 1); month = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); c.render(); };
  function form(c, e) {
    e = e || { type: 'event', date: c.todayStr(), remind: 1 };
    c.$('#dlg-body').innerHTML = `<form id="calf"><div class="row between" style="margin-bottom:12px"><h2>${e.id ? c.t('cal_edit') : c.t('cal_add')}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <label class="f">${c.t('cal_type')}<select class="in" name="type">${Object.entries(c.t('ct')).map(([k, l]) => `<option value="${k}"${e.type === k ? ' selected' : ''}>${c.esc(l)}</option>`).join('')}</select></label>
      <div class="grid2"><label class="f">${c.t('cal_es')}<input class="in" name="es" value="${c.esc(e.es || '')}" required maxlength="100"></label><label class="f">${c.t('cal_en')}<input class="in" name="en" value="${c.esc(e.en || '')}" required maxlength="100"></label></div>
      <div class="grid2"><label class="f">${c.t('cal_date')}<input class="in" type="date" name="date" value="${c.esc(e.date)}" required></label><label class="f">${c.t('cal_end')}<input class="in" type="date" name="end" value="${c.esc(e.end || '')}"></label></div>
      <div class="grid2"><label class="f">${c.t('cal_time')}<input class="in" type="time" name="time" value="${c.esc(e.time || '')}"></label><label class="f">${c.t('cal_remind')}<select class="in" name="remind">${Object.entries(c.t('rem')).map(([k, l]) => `<option value="${k}"${String(e.remind || 0) === k ? ' selected' : ''}>${c.esc(l)}</option>`).join('')}</select></label></div>
      <label class="f">${c.t('cal_notes')}<input class="in" name="notes" value="${c.esc(e.notes || '')}" maxlength="300"></label>
      ${e.id ? '' : `<label class="row" style="gap:10px;font-weight:700;min-height:44px"><input type="checkbox" name="now" style="width:22px;height:22px">${c.t('cal_now')}</label>`}
      <div class="row" style="gap:8px;margin-top:12px"><button class="btn primary">${c.t('cal_save')}</button>${e.id ? `<button type="button" class="btn" data-act="caldel" data-v="${e.id}">${c.t('cal_del')}</button>` : ''}</div></form>`;
    const d = document.getElementById('dlg'); d.showModal();
    document.getElementById('calf').addEventListener('submit', (ev) => {
      ev.preventDefault(); const fd = new FormData(ev.target);
      const o = { type: fd.get('type'), es: String(fd.get('es')).trim(), en: String(fd.get('en')).trim(), date: fd.get('date'), end: fd.get('end') && fd.get('end') > fd.get('date') ? fd.get('end') : '', time: fd.get('time') || '', notes: String(fd.get('notes') || '').trim(), remind: Number(fd.get('remind')) };
      if (!o.es || !o.en) { c.toast(c.t('cal_needTitle')); return; }
      if (e.id) { const ex = c.S.events.find(x => x.id === e.id); if (ex.date !== o.date || ex.remind !== o.remind) o.reminded = false; Object.assign(ex, o); }
      else { const n = Object.assign({ id: LFC.uid(), reminded: false }, o); c.S.events.push(n); if (fd.get('now')) notifyAll(c, 'cal_nNew', n); }
      c.persist(); d.close(); c.toast(c.t('saved')); c.render();
    });
  }
  X.actions.caladd = (c) => form(c);
  X.actions.caledit = (c, v) => { const e = (c.S.events || []).find(x => x.id === v); if (e) form(c, e); };
  X.actions.caldel = (c, v) => { if (!confirm(c.t('cal_delQ'))) return; c.S.events = c.S.events.filter(e => e.id !== v); c.persist(); document.getElementById('dlg').close(); c.render(); };
})();
