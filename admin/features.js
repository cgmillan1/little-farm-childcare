/* Little Farm admin v3 features: dashboard, emergency + drills, ratio forecast + staff hours,
   menu + allergies, Farm Journal, waitlist, business. Registers into window.LFCX; admin.js calls it. */
(function () {
  const X = window.LFCX = { T: { es: {}, en: {} }, views: {}, top: {}, extra: {}, actions: {}, changes: {} };

  Object.assign(X.T.es, {
    skip: 'Saltar al contenido', menuLbl: 'Menú', sectionsLbl: 'Secciones', kOwner: 'PIN del dueño para salir', kOwnerDemo: 'Demo: el PIN del dueño es 0000', kBack: 'Volver',
    sosBtn: 'Emergencia', moreFor: 'Más opciones para', checkedInT: 'Entrada registrada', checkedOutT: 'Salida registrada',
    g_daily: 'Día a día', g_people: 'Personas', g_office: 'Oficina',
    nav_home: 'Inicio', nav_today: 'Hoy', nav_kids: 'Niños', nav_money: 'Pagos', nav_more: 'Más', nav_enroll: 'Inscripciones', nav_menu: 'Menú', nav_journal: 'Diario', nav_staff: 'Personal', nav_business: 'Negocio', nav_safety: 'Seguridad', nav_inspect: 'Inspección',
    hi_m: 'Buenos días', hi_a: 'Buenas tardes', hi_e: 'Buenas noches', openKiosk: 'Abrir kiosko',
    k_here: 'Aquí ahora', k_got: 'Cobrado', k_owed: 'Por cobrar', k_profit: 'Ganancia', k_open: 'Lugares libres',
    c_today: 'Hoy en la granja', expected: 'esperados hoy', arrived: 'ya llegaron', notices: 'avisos de papás', seeToday: 'Ir a Hoy',
    c_ratio: 'Ratio de hoy por hora', l_ok: 'Cubierto', l_short: 'Falta cuidador', l_extra: 'Sobra personal por ratio', seeStaff: 'Ver personal',
    c_todo: 'Pendientes', allDone: 'Todo al día.', seeAll: 'Ver todo', c_money: 'Dinero', c_wait: 'Lista de espera', c_safety: 'Seguridad', c_journal: 'Diario de esta semana',
    owes: 'debe', nobodyOwes: 'Nadie debe. ¡Bien!', spots: 'lugares libres', nextUp: 'Siguiente', noSpots: 'Sin lugares libres por ahora.', inLine: 'en lista',
    lastFire: 'Último simulacro de incendio', lastDisaster: 'Último simulacro de desastre', daysAgo: 'hace {n} días', never: 'nunca', due: 'Toca hacer uno', regDrill: 'Registrar simulacro',
    written: 'escritos', of: 'de',
    menuWarn: 'Alerta de comida', menuWarnTxt: '{kid} es alérgico a {al}: hoy hay {item} en {meal}.', alt: 'Opción',
    meals: { breakfast: 'Desayuno', lunch: 'Almuerzo', snack: 'Merienda' },
    al: { peanut: 'cacahuate', treenut: 'nueces', dairy: 'lácteos', egg: 'huevo', gluten: 'gluten', soy: 'soya', fish: 'pescado', shellfish: 'mariscos', sesame: 'ajonjolí' },
    days: ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
    rowNote: 'Agregar nota', rowProfile: 'Ver perfil', rowIncident: 'Registrar incidente',
    sosTitle: 'Emergencia', sosInside: 'niños adentro ahora', sosRoll: 'Pasa lista: toca a cada niño cuando lo veas a salvo', counted: 'contados', allCounted: 'Todos contados',
    sosStaff: 'Personal en turno', sosNotify: 'Avisar a los papás', sosContacts: 'Contactos y alergias', sosEnd: 'Terminar', sosSaveDrill: 'Guardar como simulacro', sosElapsed: 'Tiempo',
    notifyTitle: 'Mensaje para las familias', tplEvac: 'Evacuamos por precaución. Todos los niños están a salvo con nosotros afuera de la casa. Les avisamos en cuanto podamos regresar. / We evacuated as a precaution. All children are safe with us outside the house. We will update you as soon as we can go back in.', tplPickup: 'Por una emergencia necesitamos que recojan a sus hijos lo antes posible. Todos están a salvo. / Due to an emergency, please pick up your children as soon as possible. Everyone is safe.', tplClear: 'Todo está en orden y regresamos a la rutina normal. Gracias por su paciencia. / Everything is fine and we are back to our normal routine. Thank you for your patience.',
    sendAll: 'Enviar a {n} familias', sentAll: 'Enviado a {n} familias en la app. En la versión real también va por mensaje de texto.',
    safetyTitle: 'Seguridad y simulacros', safetyTxt: 'Utah pide documentar cada simulacro, variar días y horas, y guardar 12 meses de registros. Desastre: al menos uno cada 12 meses. Incendio: confirma la frecuencia exacta con tu licencia; aquí te recordamos cada mes.',
    drillType: 'Tipo', d_fire: 'Incendio', d_earthquake: 'Terremoto', d_flood: 'Inundación', d_power: 'Sin luz o agua', d_lockdown: 'Encierro', d_other: 'Otro',
    date: 'Fecha', time: 'Hora', kidsN: 'Niños', minutes: 'Minutos para salir', by: 'A cargo', notesL: 'Problemas y cómo se resolvieron', save: 'Guardar', saved: 'Guardado',
    varyWarn: 'Los últimos simulacros fueron el mismo día de la semana o a la misma hora. Cámbialo la próxima vez.', planBtn: 'Abrir modo emergencia', drillsLog: 'Registro (últimos 12 meses)',
    staffTitle: 'Personal y horas', clockIn: 'Entrar a turno', clockOut: 'Salir de turno', onShiftSince: 'En turno desde', hoursWeek: 'horas esta semana', estPay: 'pago estimado', shift: 'Turno',
    fcTitle: 'Pronóstico del ratio', fcTxt: 'Con los horarios de cada niño y los turnos del personal.', fcShort: 'Falta un cuidador {day} de {from} a {to}.', fcExtra: 'Por ratio, {name} no hace falta {day} de {from} a {to}. Si no la necesitas para comida o siesta, son unos {usd} a la semana.', fcAllOk: 'Toda la semana está cubierta.',
    settings: 'Ajustes',
    menuTitle: 'Menú de la semana', menuTxt: 'Escribe cada comida como "español / English" y marca los alérgenos. La app cruza el menú con las alergias de cada niño.', edit: 'Editar', name: 'Platillo', allergens: 'Alérgenos', altL: 'Opción para alérgicos', conflicts: 'Conflictos esta semana', noConflicts: 'Ningún conflicto con las alergias registradas.',
    jTitle: 'Farm Journal', jTxt: 'Lo que aprendió cada niño esta semana, por área de los estándares de Utah. Los papás lo ven en su link.', words: 'Palabras de la semana', wordsEdit: 'Editar palabras', highlight: 'Momento de la semana', write: 'Escribir', areasDone: 'áreas',
    dom: { lang: 'Lenguaje', math: 'Matemáticas', science: 'Ciencia y naturaleza', social: 'Social y emocional', physical: 'Salud física', arts: 'Arte y creatividad' },
    waitTitle: 'Hay {n} lugares libres', waitTxt: 'Siguiente en la lista: {who}. Avísale antes de que busque otro lugar.', notify: 'Avisar', notified: 'Avisado el', msgFor: 'Mensaje para', copyMsg: 'Copiar mensaje', sms: 'Mandar SMS', email: 'Mandar email', markNotified: 'Marcar como avisado',
    waitMsg: 'Hola {who}, ¡buenas noticias! Se abrió un lugar en Little Farm Childcare. ¿Les gustaría agendar una visita esta semana? / Hi {who}, good news! A spot opened at Little Farm Childcare. Would you like to schedule a visit this week?',
    bizTitle: 'Negocio', income: 'Ingresos', expenses: 'Gastos', profit: 'Ganancia', margin: 'margen', month: 'Mes', subsidyIn: 'incluye subsidio DWS',
    breakeven: 'Punto de equilibrio', beTxt: 'Necesitas unos {n} niños de tiempo completo (a {rate} por semana) solo para cubrir los gastos de este mes. Tienes {have} inscritos.',
    addExp: 'Agregar gasto', cat: 'Categoría', amount: 'Monto', note: 'Nota', del: 'Borrar', csv: 'Exportar CSV para el contador', byCat: 'Gastos por categoría',
    cats: { rent: 'Renta', food: 'Comida', supplies: 'Materiales', payroll: 'Nómina', insurance: 'Seguro', utilities: 'Servicios', training: 'Capacitación', other: 'Otro' },
    schedTitle: 'Horario esperado', schedDays: 'Días', arriveL: 'Llega', leaveL: 'Sale'
  });
  Object.assign(X.T.en, {
    skip: 'Skip to content', menuLbl: 'Menu', sectionsLbl: 'Sections', kOwner: 'Owner PIN to exit', kOwnerDemo: 'Demo: the owner PIN is 0000', kBack: 'Back',
    sosBtn: 'Emergency', moreFor: 'More options for', checkedInT: 'Checked in', checkedOutT: 'Checked out',
    g_daily: 'Day to day', g_people: 'People', g_office: 'Office',
    nav_home: 'Home', nav_today: 'Today', nav_kids: 'Children', nav_money: 'Billing', nav_more: 'More', nav_enroll: 'Enrollment', nav_menu: 'Menu', nav_journal: 'Journal', nav_staff: 'Staff', nav_business: 'Business', nav_safety: 'Safety', nav_inspect: 'Inspection',
    hi_m: 'Good morning', hi_a: 'Good afternoon', hi_e: 'Good evening', openKiosk: 'Open kiosk',
    k_here: 'Here now', k_got: 'Collected', k_owed: 'Owed', k_profit: 'Profit', k_open: 'Open spots',
    c_today: 'Today on the farm', expected: 'expected today', arrived: 'already here', notices: 'parent notices', seeToday: 'Go to Today',
    c_ratio: 'Today\'s ratio by hour', l_ok: 'Covered', l_short: 'Need a caregiver', l_extra: 'Extra staff for ratio', seeStaff: 'See staff',
    c_todo: 'To do', allDone: 'All caught up.', seeAll: 'See all', c_money: 'Money', c_wait: 'Waitlist', c_safety: 'Safety', c_journal: 'This week\'s journal',
    owes: 'owes', nobodyOwes: 'Nobody owes. Nice!', spots: 'open spots', nextUp: 'Next', noSpots: 'No open spots right now.', inLine: 'waiting',
    lastFire: 'Last fire drill', lastDisaster: 'Last disaster drill', daysAgo: '{n} days ago', never: 'never', due: 'One is due', regDrill: 'Log a drill',
    written: 'written', of: 'of',
    menuWarn: 'Food alert', menuWarnTxt: '{kid} is allergic to {al}: today {meal} has {item}.', alt: 'Option',
    meals: { breakfast: 'Breakfast', lunch: 'Lunch', snack: 'Snack' },
    al: { peanut: 'peanut', treenut: 'tree nuts', dairy: 'dairy', egg: 'egg', gluten: 'gluten', soy: 'soy', fish: 'fish', shellfish: 'shellfish', sesame: 'sesame' },
    days: ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    rowNote: 'Add note', rowProfile: 'View profile', rowIncident: 'Log incident',
    sosTitle: 'Emergency', sosInside: 'children inside now', sosRoll: 'Roll call: tap each child when you see them safe', counted: 'counted', allCounted: 'Everyone counted',
    sosStaff: 'Staff on duty', sosNotify: 'Notify parents', sosContacts: 'Contacts and allergies', sosEnd: 'Finish', sosSaveDrill: 'Save as drill', sosElapsed: 'Time',
    notifyTitle: 'Message for families', tplEvac: 'Evacuamos por precaución. Todos los niños están a salvo con nosotros afuera de la casa. Les avisamos en cuanto podamos regresar. / We evacuated as a precaution. All children are safe with us outside the house. We will update you as soon as we can go back in.', tplPickup: 'Por una emergencia necesitamos que recojan a sus hijos lo antes posible. Todos están a salvo. / Due to an emergency, please pick up your children as soon as possible. Everyone is safe.', tplClear: 'Todo está en orden y regresamos a la rutina normal. Gracias por su paciencia. / Everything is fine and we are back to our normal routine. Thank you for your patience.',
    sendAll: 'Send to {n} families', sentAll: 'Sent to {n} families in the app. The real version also sends a text message.',
    safetyTitle: 'Safety and drills', safetyTxt: 'Utah asks you to document each drill, vary days and times, and keep 12 months of records. Disaster: at least one every 12 months. Fire: confirm the exact frequency with your license; we remind you monthly.',
    drillType: 'Type', d_fire: 'Fire', d_earthquake: 'Earthquake', d_flood: 'Flood', d_power: 'No power or water', d_lockdown: 'Lockdown', d_other: 'Other',
    date: 'Date', time: 'Time', kidsN: 'Children', minutes: 'Minutes to get out', by: 'In charge', notesL: 'Problems and how they were fixed', save: 'Save', saved: 'Saved',
    varyWarn: 'The last drills were on the same weekday or at the same hour. Change it next time.', planBtn: 'Open emergency mode', drillsLog: 'Log (last 12 months)',
    staffTitle: 'Staff and hours', clockIn: 'Clock in', clockOut: 'Clock out', onShiftSince: 'On shift since', hoursWeek: 'hours this week', estPay: 'estimated pay', shift: 'Shift',
    fcTitle: 'Ratio forecast', fcTxt: 'From each child\'s schedule and staff shifts.', fcShort: 'One caregiver short on {day} from {from} to {to}.', fcExtra: 'By ratio, {name} is not needed on {day} from {from} to {to}. If you do not need her for lunch or naps, that is about {usd} a week.', fcAllOk: 'The whole week is covered.',
    settings: 'Settings',
    menuTitle: 'Menu of the week', menuTxt: 'Write each meal as "español / English" and tick the allergens. The app checks the menu against each child\'s allergies.', edit: 'Edit', name: 'Dish', allergens: 'Allergens', altL: 'Option for allergic kids', conflicts: 'Conflicts this week', noConflicts: 'No conflicts with the recorded allergies.',
    jTitle: 'Farm Journal', jTxt: 'What each child learned this week, by Utah standards area. Parents see it in their link.', words: 'Words of the week', wordsEdit: 'Edit words', highlight: 'Moment of the week', write: 'Write', areasDone: 'areas',
    dom: { lang: 'Language', math: 'Math', science: 'Science and nature', social: 'Social and emotional', physical: 'Physical health', arts: 'Creative arts' },
    waitTitle: '{n} open spots', waitTxt: 'Next on the list: {who}. Let them know before they look elsewhere.', notify: 'Notify', notified: 'Notified on', msgFor: 'Message for', copyMsg: 'Copy message', sms: 'Send text', email: 'Send email', markNotified: 'Mark as notified',
    waitMsg: 'Hola {who}, ¡buenas noticias! Se abrió un lugar en Little Farm Childcare. ¿Les gustaría agendar una visita esta semana? / Hi {who}, good news! A spot opened at Little Farm Childcare. Would you like to schedule a visit this week?',
    bizTitle: 'Business', income: 'Income', expenses: 'Expenses', profit: 'Profit', margin: 'margin', month: 'Month', subsidyIn: 'includes DWS subsidy',
    breakeven: 'Break-even', beTxt: 'You need about {n} full-time children (at {rate} a week) just to cover this month\'s expenses. You have {have} enrolled.',
    addExp: 'Add expense', cat: 'Category', amount: 'Amount', note: 'Note', del: 'Delete', csv: 'Export CSV for your accountant', byCat: 'Expenses by category',
    cats: { rent: 'Rent', food: 'Food', supplies: 'Supplies', payroll: 'Payroll', insurance: 'Insurance', utilities: 'Utilities', training: 'Training', other: 'Other' },
    schedTitle: 'Expected schedule', schedDays: 'Days', arriveL: 'Arrives', leaveL: 'Leaves'
  });

  X.nav = [
    { group: 'g_daily', items: ['home', 'today', 'kids', 'menu', 'journal'] },
    { group: 'g_people', items: ['money', 'enroll', 'staff'] },
    { group: 'g_office', items: ['business', 'safety', 'inspect'] }
  ];

  /* ---------- icons (inline stroke SVG, no emoji) ---------- */
  const P = {
    home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
    today: 'M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    kids: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c.6-.3 1.3-.5 2-.5 2.8 0 5 2.2 5 5',
    money: 'M3 6h18v12H3zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 9v.01M18 15v.01',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    enroll: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M8 12h8M8 16h5',
    menu: 'M7 3v8a2 2 0 0 0 2 2v8M5 3v5M9 3v5M17 3c-2 1.5-2.5 5-.5 7.5V21',
    journal: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6',
    staff: 'M4 6h16v13H4zM9 3v3M15 3v3M9.5 11.5a2 2 0 1 0 0 .01M7 16c.5-1.5 1.5-2 2.5-2s2 .5 2.5 2M14 11h3M14 14h3',
    business: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    safety: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z',
    inspect: 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM14.5 14.5L20 20',
    sos: 'M12 4l9 16H3zM12 10v4M12 17v.01',
    in: 'M4 12h12M12 6l6 6-6 6', out: 'M20 12H8M12 6l-6 6 6 6',
    copy: 'M9 9h11v11H9zM5 15H4V4h11v1'
  };
  X.icon = (id, size) => `<svg width="${size || 20}" height="${size || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[id] || P.more}"/></svg>`;
  X.checkSvg = () => `<svg class="check-draw" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

  /* ---------- helpers ---------- */
  const fmt = (c, s, map) => String(c.t(s)).replace(/\{(\w+)\}/g, (_, k) => map[k] !== undefined ? map[k] : '');
  const half = (c, txt) => { const p = String(txt || '').split(' / '); return p.length === 2 ? (c.lang === 'es' ? p[0] : p[1]) : (txt || ''); };
  const wd = () => { const d = new Date().getDay(); return d >= 1 && d <= 5 ? d : 1; };
  const monthKey = (d) => (d || new Date()).toISOString().slice(0, 7);
  const monthsBack = (n) => { const out = []; const d = new Date(); for (let i = n - 1; i >= 0; i--) out.push(new Date(d.getFullYear(), d.getMonth() - i, 15).toISOString().slice(0, 7)); return out; };
  const monthLabel = (c, k) => new Date(k + '-15T12:00:00').toLocaleDateString(c.lang === 'es' ? 'es-MX' : 'en-US', { month: 'short' });
  const daysSince = (c, d) => d ? Math.round((new Date(c.todayStr() + 'T12:00:00') - new Date(d + 'T12:00:00')) / 86400000) : null;
  function bizMonth(S, k) {
    const income = S.ledger.filter(e => e.date.slice(0, 7) === k && (e.type === 'payment' || e.type === 'subsidy')).reduce((a, e) => a - e.amount, 0);
    const sub = S.ledger.filter(e => e.date.slice(0, 7) === k && e.type === 'subsidy').reduce((a, e) => a - e.amount, 0);
    const exp = S.expenses.filter(e => e.date.slice(0, 7) === k).reduce((a, e) => a + e.amount, 0);
    const fees = S.ledger.filter(e => e.date.slice(0, 7) === k && e.type === 'payment' && e.fee && !e.feePaidByFamily).reduce((a, e) => a + e.fee, 0);
    return { income, sub, exp: exp + fees, fees, profit: income - exp - fees };
  }
  const openings = (S) => Math.max(0, (S.settings.capacity || 8) - S.kids.filter(k => k.active).length);
  const waitlist = (S) => S.leads.filter(l => l.stage === 'waitlist' || l.stage === 'tour' || l.stage === 'new').sort((a, b) => (a.stage === 'waitlist' ? 0 : 1) - (b.stage === 'waitlist' ? 0 : 1) || a.created.localeCompare(b.created));
  const lastDrill = (S, fire) => S.drills.filter(d => fire ? d.type === 'fire' : d.type !== 'fire').sort((a, b) => b.date.localeCompare(a.date))[0];
  const ranges = (slots, pred) => { const out = []; let cur = null; slots.forEach((s, i) => { if (pred(s)) { if (!cur) cur = { from: s.label, i }; cur.to = slots[i + 1] ? slots[i + 1].label : '18:30'; } else if (cur) { out.push(cur); cur = null; } }); if (cur) out.push(cur); return out; };

  X.badges = (c) => {
    const S = c.S;
    const late = S.families.filter(f => { const o = LFC.overdue(S, f.id); return o && o.late; }).length;
    const fire = lastDrill(S, true);
    return {
      money: late, enroll: S.leads.filter(l => l.stage === 'new').length,
      menu: LFC.menuConflicts(S, wd()).length,
      safety: (!fire || daysSince(c, fire.date) > 30) ? 1 : 0,
      home: 0
    };
  };

  X.inert = (on) => { ['.shell', '#bottom', '#demo-bar', '.skip'].forEach(sel => { const el = document.querySelector(sel); if (el) el.inert = !!on; }); };
  X.closeSheet = () => { const s = document.getElementById('sheet'); if (s) { s.hidden = true; document.getElementById('sheet-back').hidden = true; } };

  X.copied = (btn, txt) => {
    if (!btn) return; const old = btn.innerHTML; btn.classList.add('done'); btn.innerHTML = X.checkSvg() + '<span>' + txt + '</span>';
    setTimeout(() => { btn.classList.remove('done'); btn.innerHTML = old; }, 1800);
  };

  /* number count-up and progress ring after each render */
  X.after = (c, view) => {
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    view.querySelectorAll('[data-count]').forEach(el => {
      const end = Number(el.dataset.count); const isMoney = el.dataset.money === '1';
      const show = (v) => { el.textContent = isMoney ? c.money(Math.round(v)) : String(Math.round(v)); };
      if (reduce || !end) { show(end); return; }
      const t0 = performance.now(), dur = 700;
      const step = (now) => { const p = Math.min(1, (now - t0) / dur); show(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    view.querySelectorAll('.ring[data-p]').forEach(r => requestAnimationFrame(() => r.style.setProperty('--p', r.dataset.p)));
  };

  /* ---------- Today banner: food alerts for today ---------- */
  X.todayBanner = (c) => {
    const cf = LFC.menuConflicts(c.S, wd());
    if (!cf.length || new Date().getDay() === 0 || new Date().getDay() === 6) return '';
    return `<div class="list" style="margin-top:14px">${cf.map(x => `<div class="alert bad"><span aria-hidden="true">${X.icon('menu', 18)}</span><div style="flex:1"><b>${c.t('menuWarn')}:</b> ${c.esc(fmt(c, 'menuWarnTxt', { kid: x.kid.first, al: x.hit.map(a => c.T[c.lang].al[a]).join(', '), item: half(c, x.item.name), meal: c.T[c.lang].meals[x.meal].toLowerCase() }))}${x.item.alt ? `<div><b>${c.t('alt')}:</b> ${c.esc(half(c, x.item.alt))}</div>` : ''}</div></div>`).join('')}</div>`;
  };

  /* ---------- DASHBOARD ---------- */
  X.views.home = (c) => {
    const S = c.S; const h = new Date().getHours();
    const kids = c.activeKids(); const here = kids.filter(k => c.isHere(k.id)).length;
    const cap = S.settings.capacity || 8;
    const fams = S.families.filter(f => LFC.familyKids(S, f.id).length);
    const owed = fams.reduce((a, f) => a + Math.max(0, LFC.balanceOf(S, f.id)), 0);
    const early = new Date().getDate() < 8;
    const mk = early ? monthsBack(2)[0] : monthKey();
    const mName = new Date(mk + '-15T12:00:00').toLocaleDateString(c.lang === 'es' ? 'es-MX' : 'en-US', { month: 'long' });
    const m = bizMonth(S, mk);
    const got = S.ledger.filter(e => e.type === 'payment' && e.date.slice(0, 7) === mk).reduce((a, e) => a - e.amount, 0);
    const today = new Date().getDay();
    const expected = kids.filter(k => k.schedule && k.schedule.days.includes(today)).length;
    const arrived = kids.filter(k => c.todayRec(k.id)).length;
    const slots = LFC.forecast(S, wd());
    const maxK = Math.max(1, ...slots.map(s => s.kids));
    const al = c.alerts();
    const owers = fams.map(f => ({ f, b: LFC.balanceOf(S, f.id), o: LFC.overdue(S, f.id) })).filter(x => x.b > 0).sort((a, b) => b.b - a.b).slice(0, 3);
    const open = openings(S); const wl = waitlist(S);
    const fire = lastDrill(S, true), dis = lastDrill(S, false);
    const fireDays = fire ? daysSince(c, fire.date) : null;
    const wk = LFC.weekStart(new Date());
    const jDone = S.journal.filter(j => j.week === wk).length;
    const card = (title, icon, body, go, goLbl) => `<section class="card"><h3>${X.icon(icon, 20)} ${title}${go ? `<button class="link-btn more" data-act="tab" data-v="${go}">${goLbl} →</button>` : ''}</h3>${body}</section>`;
    return `
    <div class="hello"><div><p class="muted" style="margin:0;font-weight:700">${(s => s.charAt(0).toUpperCase() + s.slice(1))(new Date().toLocaleDateString(c.lang === 'es' ? 'es-MX' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric' }))}</p>
      <h1>${c.t(h < 12 ? 'hi_m' : h < 19 ? 'hi_a' : 'hi_e')}</h1></div>
      <button class="btn primary glow" data-act="kiosk">${X.icon('in', 18)} ${c.t('openKiosk')}</button></div>
    <div class="kpis">
      <div class="card kpi" style="display:flex;gap:14px;align-items:center"><div class="ring" data-p="${Math.round(here / cap * 100)}"><span><b data-count="${here}">0</b></span></div><div><div class="lbl">${c.t('k_here')}</div><div class="muted">${c.t('of')} ${cap}</div></div></div>
      ${S._teacher ? '' : `      <div class="card kpi"><div class="big" data-count="${got}" data-money="1">$0</div><div class="lbl">${c.t('k_got')}</div><div class="muted" style="font-size:13px;text-transform:capitalize">${mName}</div></div>
      <div class="card kpi"><div class="big ${owed ? 'bad' : 'ok'}" data-count="${owed}" data-money="1">$0</div><div class="lbl">${c.t('k_owed')}</div></div>
      <div class="card kpi"><div class="big ${m.profit < 0 ? 'bad' : 'ok'}" data-count="${m.profit}" data-money="1">$0</div><div class="lbl">${c.t('k_profit')}</div><div class="muted" style="font-size:13px;text-transform:capitalize">${mName}</div></div>`}
      <div class="card kpi"><div class="big" data-count="${open}">0</div><div class="lbl">${c.t('k_open')}</div></div>
    </div>
    <div class="dash">
      <div style="display:grid;gap:16px">
        ${card(c.t('c_today'), 'today', `<div class="row" style="gap:22px"><div><div class="kpi"><div class="big" data-count="${arrived}">0</div></div><div class="muted">${c.t('arrived')}</div></div><div><div class="kpi"><div class="big">${expected}</div></div><div class="muted">${c.t('expected')}</div></div><div><div class="kpi"><div class="big">${c.todayNotices().length}</div></div><div class="muted">${c.t('notices')}</div></div></div>${X.todayBanner(c)}`, 'today', c.t('seeToday'))}
        ${card(c.t('c_ratio'), 'staff', `<div class="fc" role="img" aria-label="${c.t('c_ratio')}">${slots.map((s, i) => `<div class="bar ${s.kids && !s.ok ? 'short' : s.staff > s.need && s.kids ? 'extra' : ''}" style="height:${Math.max(4, s.kids / maxK * 100)}%;animation-delay:${i * 18}ms" title="${s.label}: ${s.kids} / ${s.staff}"><i style="height:${s.staff ? Math.min(100, s.need / s.staff * 100) : 100}%"></i></div>`).join('')}</div>
          <div class="fc-l" aria-hidden="true">${slots.map(s => `<span>${s.label.endsWith(':00') ? s.label.slice(0, 2) : ''}</span>`).join('')}</div>
          <div class="legend"><span><i style="background:var(--green)"></i>${c.t('l_ok')}</span><span><i style="background:#F4B6AE"></i>${c.t('l_short')}</span><span><i style="background:var(--amber-bg)"></i>${c.t('l_extra')}</span></div>`, 'staff', c.t('seeStaff'))}
        ${card(c.t('c_todo'), 'enroll', al.length ? `<div class="list">${al.slice(0, 5).map(a => `<div class="alert ${a.lvl === 'bad' ? 'bad' : ''}"><div style="flex:1">${c.esc(a.txt)}</div>${a.kid ? `<button class="btn small" data-act="kid" data-v="${a.kid}">${c.t('open')}</button>` : a.fam ? `<button class="btn small" data-act="fam" data-v="${a.fam}">${c.t('open')}</button>` : `<button class="btn small" data-act="tab" data-v="${a.tab}">${c.t('open')}</button>`}</div>`).join('')}${al.length > 5 ? `<p class="muted" style="margin:4px 0 0">+${al.length - 5}</p>` : ''}</div>` : `<div class="empty">${c.t('allDone')}</div>`)}
      </div>
      <div style="display:grid;gap:16px;align-content:start">
        ${S._teacher ? '' : card(c.t('c_money'), 'money', owers.length ? `<div class="list">${owers.map(x => `<div class="row between"><span><b>${c.esc(x.f.name)}</b> ${c.t('owes')}</span><button class="btn small ${x.o && x.o.late ? '' : ''}" data-act="fam" data-v="${x.f.id}">${c.money(x.b)}</button></div>`).join('')}</div>` : `<p class="ok" style="font-weight:800;margin:0">${c.t('nobodyOwes')}</p>`, 'money', c.t('seeAll'))}
        ${S._teacher ? '' : card(c.t('c_wait'), 'enroll', open ? `<p style="margin:0 0 8px"><b>${open}</b> ${c.t('spots')} · ${wl.length} ${c.t('inLine')}</p>${wl[0] ? `<div class="row between"><span>${c.t('nextUp')}: <b>${c.esc(wl[0].parent)}</b></span><button class="btn small primary" data-act="waitnotify" data-v="${wl[0].id}">${c.t('notify')}</button></div>` : ''}` : `<p class="muted" style="margin:0">${c.t('noSpots')} ${wl.length} ${c.t('inLine')}.</p>`, 'enroll', c.t('seeAll'))}
        ${card(c.t('c_safety'), 'safety', `<p style="margin:0 0 4px">${c.t('lastFire')}: <b class="${fireDays === null || fireDays > 30 ? 'bad' : 'ok'}">${fire ? fmt(c, 'daysAgo', { n: fireDays }) : c.t('never')}</b></p><p style="margin:0 0 10px">${c.t('lastDisaster')}: <b class="${!dis || daysSince(c, dis.date) > 330 ? 'warn' : 'ok'}">${dis ? fmt(c, 'daysAgo', { n: daysSince(c, dis.date) }) : c.t('never')}</b></p>${fireDays === null || fireDays > 30 ? `<p class="bad" style="font-weight:800;margin:0 0 8px">${c.t('due')}</p>` : ''}<button class="btn small" data-act="drilladd">${c.t('regDrill')}</button>`, 'safety', c.t('seeAll'))}
        ${card(c.t('c_journal'), 'journal', `<p style="margin:0"><b>${jDone}</b> ${c.t('of')} ${kids.length} ${c.t('written')}</p><div class="progress" style="margin-top:8px"><span style="width:${kids.length ? jDone / kids.length * 100 : 0}%"></span></div>`, 'journal', c.t('write'))}
      </div>
    </div>`;
  };

  /* ---------- row menu on Today ---------- */
  X.actions.rowmenu = (c, id, btn) => {
    document.querySelectorAll('.menu-pop').forEach(m => m.remove());
    const item = btn.closest('.item');
    item.insertAdjacentHTML('beforeend', `<div class="menu-pop" role="menu"><button role="menuitem" data-act="note" data-v="${id}">${c.t('rowNote')}</button><button role="menuitem" data-act="kid" data-v="${id}">${c.t('rowProfile')}</button></div>`);
    item.querySelector('.menu-pop button').focus();
  };
  X.actions.opensheet = (c) => {
    const main = ['home', 'today', 'kids', window.LFC_ROLE === 'teacher' ? 'meds' : 'money']; const b = X.badges(c);
    const items = X.nav.flatMap(g => g.items).filter(id => !main.includes(id));
    const sh = document.getElementById('sheet');
    sh.innerHTML = `<div class="grab" aria-hidden="true"></div><h2 id="sheet-title" style="font-size:20px;margin:0 0 12px">${c.t('nav_more')}</h2><div class="sheet-grid">${items.map(id => `<button data-act="tab" data-v="${id}">${X.icon(id, 26)}<span>${c.t('nav_' + id)}</span>${b[id] ? `<span class="badge" style="position:absolute;top:8px;right:8px">${b[id]}</span>` : ''}</button>`).join('')}</div>`;
    sh.hidden = false; document.getElementById('sheet-back').hidden = false; sh.querySelector('button').focus();
  };
  X.actions.closesheet = () => X.closeSheet();
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { X.closeSheet(); document.querySelectorAll('.menu-pop').forEach(m => m.remove()); } });

  /* ---------- EMERGENCY ---------- */
  let sos = null;
  function sosRender(c) {
    const S = c.S; const el = document.getElementById('sos');
    const inside = c.activeKids().filter(k => c.isHere(k.id));
    const n = sos.counted.size;
    const secs = Math.floor((Date.now() - sos.start) / 1000);
    el.innerHTML = `<div class="wrap">
      <div class="row between"><h1 id="sos-title">${X.icon('sos', 28)} ${c.t('sosTitle')}</h1><button class="btn" style="background:#fff" data-act="sosclose">${c.t('sosEnd')}</button></div>
      <div class="row" style="gap:28px;margin:14px 0"><div><div class="count">${inside.length}</div><div class="muted">${c.t('sosInside')}</div></div>
        <div><div class="count ${n === inside.length && inside.length ? '' : ''}" style="color:${n === inside.length && inside.length ? '#7FBF6A' : '#fff'}">${n}/${inside.length}</div><div class="muted">${n === inside.length && inside.length ? c.t('allCounted') : c.t('counted')}</div></div>
        <div><div class="count" id="sos-clock">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</div><div class="muted">${c.t('sosElapsed')}</div></div></div>
      <p style="font-weight:800">${c.t('sosRoll')}</p>
      <div class="roll">${inside.map(k => `<button data-act="roll" data-v="${k.id}" aria-pressed="${sos.counted.has(k.id)}"><span class="box">${sos.counted.has(k.id) ? X.checkSvg() : ''}</span>${c.esc(k.first)} ${c.esc(k.last.split(' (')[0])}</button>`).join('')}</div>
      <div class="row" style="margin:18px 0"><button class="btn primary" style="font-size:18px" data-act="sosnotify">${c.t('sosNotify')}</button><button class="btn" style="background:#fff" data-act="sosdrill">${c.t('sosSaveDrill')}</button></div>
      <div class="card"><h3>${c.t('sosStaff')}</h3>${S.staff.filter(s => s.onDuty).map(s => `<div>${c.esc(s.name)}</div>`).join('') || '<div class="muted">0</div>'}</div>
      <div class="card" style="margin-top:12px"><h3>${c.t('sosContacts')}</h3>${inside.map(k => { const f = S.families.find(x => x.id === k.familyId) || {}; return `<div style="padding:8px 0;border-bottom:1px solid #4A4740"><b>${c.esc(k.first)}</b>${k.allergies ? ` · <span style="color:#FFB4A8">${c.esc(k.allergies)}</span>` : ''}<br>${f.phone ? `<a class="tel" href="tel:${c.esc(f.phone)}">${c.esc(f.name)} · ${c.esc(f.phone)}</a>` : ''}${k.emergency.phone ? ` · <a class="tel" href="tel:${c.esc(k.emergency.phone)}">${c.esc(k.emergency.name)} · ${c.esc(k.emergency.phone)}</a>` : ''}</div>`; }).join('')}</div></div>`;
  }
  X.actions.sos = (c) => {
    sos = { start: Date.now(), counted: new Set() };
    const el = document.getElementById('sos'); el.hidden = false; X.inert(true); sosRender(c); el.querySelector('button').focus();
    clearInterval(X._clock); X._clock = setInterval(() => { const n = document.getElementById('sos-clock'); if (!n) return clearInterval(X._clock); const s = Math.floor((Date.now() - sos.start) / 1000); n.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 1000);
  };
  X.actions.sosclose = () => { clearInterval(X._clock); document.getElementById('sos').hidden = true; X.inert(false); };
  X.actions.roll = (c, id) => { sos.counted.has(id) ? sos.counted.delete(id) : sos.counted.add(id); if (navigator.vibrate) navigator.vibrate(20); sosRender(c); };
  X.actions.sosnotify = (c) => {
    const fams = [...new Set(c.activeKids().filter(k => c.isHere(k.id)).map(k => k.familyId))];
    c.$('#dlg-body').innerHTML = `<div class="row between" style="margin-bottom:12px"><h2>${c.t('notifyTitle')}</h2><button class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <div class="list">${['tplEvac', 'tplPickup', 'tplClear'].map((k, i) => `<label class="method" style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:2px solid var(--line);border-radius:14px;padding:12px"><input type="radio" name="tpl" value="${k}" ${i === 0 ? 'checked' : ''} style="margin-top:4px"><span>${c.esc(c.t(k))}</span></label>`).join('')}</div>
      <button class="btn primary" style="margin-top:14px" data-act="sossend" data-v="${fams.join(',')}">${fmt(c, 'sendAll', { n: fams.length })}</button>`;
    document.getElementById('dlg').showModal();
  };
  X.actions.sossend = (c, ids) => {
    const k = (document.querySelector('input[name=tpl]:checked') || {}).value || 'tplEvac';
    const fams = ids ? ids.split(',').filter(Boolean) : [];
    fams.forEach(fid => c.S.messages.push({ id: LFC.uid(), familyId: fid, from: 'staff', at: new Date().toISOString(), text: c.T.es[k], urgent: true }));
    c.persist(); document.getElementById('dlg').close(); c.toast(fmt(c, 'sentAll', { n: fams.length }));
  };
  X.actions.sosdrill = (c) => {
    const mins = Math.round((Date.now() - sos.start) / 6000) / 10;
    X.actions.sosclose(); openDrill(c, { mins, kids: c.activeKids().filter(k => c.isHere(k.id)).length });
  };

  /* ---------- SAFETY (drills) ---------- */
  function openDrill(c, pre) {
    pre = pre || {}; const now = new Date();
    c.$('#dlg-body').innerHTML = `<form id="drillform"><div class="row between" style="margin-bottom:12px"><h2>${c.t('regDrill')}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <div class="fgrid">
      <label class="f">${c.t('drillType')}<select class="in" name="type">${['fire', 'earthquake', 'flood', 'power', 'lockdown', 'other'].map(x => `<option value="${x}">${c.t('d_' + x)}</option>`).join('')}</select></label>
      <label class="f">${c.t('date')}<input class="in" type="date" name="date" value="${c.todayStr()}" required></label>
      <label class="f">${c.t('time')}<input class="in" type="time" name="time" value="${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}"></label>
      <label class="f">${c.t('kidsN')}<input class="in" type="number" min="0" name="kids" value="${pre.kids != null ? pre.kids : c.activeKids().filter(k => c.isHere(k.id)).length}"></label>
      <label class="f">${c.t('minutes')}<input class="in" type="number" min="0" step="0.1" name="mins" value="${pre.mins || ''}"></label>
      <label class="f">${c.t('by')}<input class="in" name="by" value="${c.esc((c.S.staff.find(s => s.onDuty) || c.S.staff[0] || {}).name || '')}"></label></div>
      <label class="f" style="margin:12px 0">${c.t('notesL')}<textarea class="in" name="notes"></textarea></label>
      <button class="btn primary" type="submit">${c.t('save')}</button></form>`;
    const dlg = document.getElementById('dlg'); if (!dlg.open) dlg.showModal();
    document.getElementById('drillform').addEventListener('submit', (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      c.S.drills.push({ id: LFC.uid(), type: f.get('type'), date: f.get('date'), time: f.get('time'), kids: Number(f.get('kids')) || 0, mins: Number(f.get('mins')) || 0, by: f.get('by').trim(), notes: f.get('notes').trim() });
      c.persist(); dlg.close(); c.toast(c.t('saved')); c.render();
    });
  }
  X.actions.drilladd = (c) => openDrill(c);
  X.views.safety = (c) => {
    const S = c.S; const fire = lastDrill(S, true), dis = lastDrill(S, false);
    const from = LFC.iso(LFC.addDays(new Date(), -365));
    const log = S.drills.filter(d => d.date >= from).sort((a, b) => b.date.localeCompare(a.date));
    const last3 = log.slice(0, 3);
    const same = last3.length === 3 && (new Set(last3.map(d => new Date(d.date + 'T12:00:00').getDay())).size === 1 || new Set(last3.map(d => (d.time || '').slice(0, 2))).size === 1);
    const fd = fire ? daysSince(c, fire.date) : null;
    return `<div class="row between"><h2 class="sec" style="margin:4px 0">${c.t('safetyTitle')}</h2><button class="btn sos" data-act="sos">${X.icon('sos', 18)} ${c.t('planBtn')}</button></div>
    <p class="muted">${c.t('safetyTxt')}</p>
    <div class="kpis"><div class="card kpi"><div class="big ${fd === null || fd > 30 ? 'bad' : 'ok'}">${fire ? fd : c.t('never')}</div><div class="lbl">${c.t('lastFire')} (${c.lang === 'es' ? 'días' : 'days'})</div></div>
      <div class="card kpi"><div class="big ${!dis || daysSince(c, dis.date) > 330 ? 'warn' : 'ok'}">${dis ? daysSince(c, dis.date) : c.t('never')}</div><div class="lbl">${c.t('lastDisaster')} (${c.lang === 'es' ? 'días' : 'days'})</div></div></div>
    ${same ? `<div class="alert" style="margin-top:12px">${c.t('varyWarn')}</div>` : ''}
    <div class="row between" style="margin-top:18px"><h3 style="font-size:20px">${c.t('drillsLog')}</h3><div class="row"><button class="btn primary" data-act="drilladd">${c.t('regDrill')}</button><button class="btn noprint" data-act="print">${c.t('print')}</button></div></div>
    <div class="tbl" style="margin-top:10px"><table><thead><tr><th>${c.t('date')}</th><th>${c.t('drillType')}</th><th>${c.t('kidsN')}</th><th>${c.t('minutes')}</th><th>${c.t('by')}</th><th>${c.t('notesL')}</th></tr></thead><tbody>
    ${log.map(d => `<tr><td>${c.fmtDate(d.date)} ${c.esc(d.time || '')}</td><td>${c.t('d_' + d.type)}</td><td>${d.kids}</td><td>${d.mins}</td><td>${c.esc(d.by)}</td><td>${c.esc(d.notes)}</td></tr>`).join('')}</tbody></table></div>`;
  };

  /* ---------- STAFF (hours + forecast) ---------- */
  X.views.staff = (c) => {
    const S = c.S;
    const week = [1, 2, 3, 4, 5].map(d => ({ d, slots: LFC.forecast(S, d) }));
    const notes = [];
    week.forEach(({ d, slots }) => {
      ranges(slots, s => s.kids && !s.ok).forEach(r => notes.push({ bad: true, txt: fmt(c, 'fcShort', { day: c.T[c.lang].days[d], from: r.from, to: r.to }) }));
      S.staff.filter(st => st.role !== 'director' && st.shift && st.shift.days.includes(d)).forEach(st => {
        const r = ranges(slots, s => { const inShift = s.label >= st.shift.in && s.label < st.shift.out; return inShift && s.staff - 1 >= s.need; });
        r.forEach(x => { const hrs = (parseInt(x.to) * 60 + Number(x.to.slice(3)) - parseInt(x.from) * 60 - Number(x.from.slice(3))) / 60; notes.push({ bad: false, st, d, txt: fmt(c, 'fcExtra', { name: st.name, day: c.T[c.lang].days[d], from: x.from, to: x.to, usd: c.money(Math.round(hrs * (st.rate || 0))) }) }); });
      });
    });
    const extras = notes.filter(n => !n.bad);
    const merged = extras.length >= 5 && extras.every(n => n.st === extras[0].st) ? [{ bad: false, txt: fmt(c, 'fcExtra', { name: extras[0].st.name, day: c.lang === 'es' ? 'de lunes a viernes' : 'Monday to Friday', from: extras[0].txt.match(/\d\d:\d\d/g)[0], to: extras[0].txt.match(/\d\d:\d\d/g)[1], usd: c.money(Math.round(extras.reduce((a, n) => a + Number(String(n.txt.match(/\$[\d,]+/) || '$0').replace(/[$,]/g, '')), 0))) }) }] : extras;
    const allNotes = notes.filter(n => n.bad).concat(merged);
    return `<h2 class="sec" style="margin-top:4px">${c.t('staffTitle')}</h2>
    <div class="grid">${S.staff.map(st => {
      const open = st.punches.find(p => !p.out);
      const hrs = LFC.hoursThisWeek(st); const d = c.daysTo(st.cpr || c.todayStr());
      return `<div class="card"><div class="row between"><b>${c.esc(st.name)}</b><span class="pill neutral">${st.role === 'director' ? c.t('roleDirector') : c.t('roleCare')}</span></div>
      <p class="muted" style="margin:6px 0">${c.t('shift')}: ${c.esc(st.shift.in)} ${c.lang === 'es' ? 'a' : 'to'} ${c.esc(st.shift.out)}</p>
      <div class="row" style="gap:18px;margin:6px 0 10px"><div><div class="kpi"><div class="big" style="font-size:28px">${hrs.toFixed(1)}</div></div><div class="muted" style="font-size:13px">${c.t('hoursWeek')}</div></div>${st.rate ? `<div><div class="kpi"><div class="big" style="font-size:28px">${c.money(Math.round(hrs * st.rate))}</div></div><div class="muted" style="font-size:13px">${c.t('estPay')} ($${st.rate}/h)</div></div>` : ''}</div>
      <button class="btn ${open ? '' : 'green'}" style="width:100%" data-act="punch" data-v="${st.id}">${open ? c.t('clockOut') + ' · ' + c.t('onShiftSince') + ' ' + c.fmtTime(open.in) : c.t('clockIn')}</button>
      <p style="margin:12px 0 4px">${c.t('cpr')}: <b class="${d < 0 ? 'bad' : d <= 45 ? 'warn' : 'ok'}">${c.fmtDate(st.cpr)}</b></p>
      <p style="margin:0 0 8px">${c.t('bg')}: <b>${c.fmtDate(st.bg)}</b></p>
      <div style="font-weight:700;font-size:14px">${c.t('training')}: ${st.training} ${c.t('of20')}</div>
      <div class="progress" style="margin:6px 0 10px"><span style="width:${Math.min(100, st.training * 5)}%"></span></div>
      <button class="btn small" data-act="train" data-v="${st.id}">+1 h</button></div>`;
    }).join('')}</div>
    <h2 class="sec">${c.t('fcTitle')}</h2><p class="muted" style="margin-top:0">${c.t('fcTxt')}</p>
    <div class="grid">${week.map(({ d, slots }) => { const maxK = Math.max(1, ...slots.map(s => s.kids)); return `<div class="card"><b>${c.T[c.lang].days[d]}</b><div class="fc" style="height:80px">${slots.map((s, i) => `<div class="bar ${s.kids && !s.ok ? 'short' : s.staff > s.need && s.kids ? 'extra' : ''}" style="height:${Math.max(4, s.kids / maxK * 100)}%;animation-delay:${i * 12}ms" title="${s.label}: ${s.kids} / ${s.staff}"><i style="height:${s.staff ? Math.min(100, s.need / s.staff * 100) : 100}%"></i></div>`).join('')}</div></div>`; }).join('')}</div>
    <div class="legend"><span><i style="background:var(--green)"></i>${c.t('l_ok')}</span><span><i style="background:#F4B6AE"></i>${c.t('l_short')}</span><span><i style="background:var(--amber-bg)"></i>${c.t('l_extra')}</span></div>
    <div class="list" style="margin-top:12px">${allNotes.length ? allNotes.map(n => `<div class="alert ${n.bad ? 'bad' : ''}">${c.esc(n.txt)}</div>`).join('') : `<div class="alert" style="background:var(--green-bg)">${c.t('fcAllOk')}</div>`}</div>
    <h2 class="sec">${c.t('settings')}</h2>
    <div class="card"><div class="row"><label class="f">${c.t('capSet')}<input class="in" type="number" min="1" max="16" id="cap" value="${S.settings.capacity}" style="max-width:120px"></label>
    <a class="btn" href="../" style="text-decoration:none;color:inherit">${c.t('website')}</a>
    <button class="btn" data-act="reset">${c.t('reset')}</button></div></div>`;
  };
  X.actions.punch = (c, id) => {
    const st = c.S.staff.find(x => x.id === id); const open = st.punches.find(p => !p.out);
    if (open) { open.out = new Date().toISOString(); st.onDuty = false; } else { st.punches.push({ in: new Date().toISOString(), out: null }); st.onDuty = true; }
    c.persist(); c.toast(c.t('saved')); c.render();
  };

  /* ---------- MENU ---------- */
  X.views.menu = (c) => {
    const S = c.S; const all = [1, 2, 3, 4, 5].flatMap(d => LFC.menuConflicts(S, d).map(x => Object.assign({ d }, x)));
    return `<h2 class="sec" style="margin-top:4px">${c.t('menuTitle')}</h2><p class="muted">${c.t('menuTxt')}</p>
    <h3 style="margin:14px 0 8px">${c.t('conflicts')}</h3>
    <div class="list">${all.length ? all.map(x => `<div class="alert bad"><div style="flex:1"><b>${c.T[c.lang].days[x.d]} · ${c.T[c.lang].meals[x.meal]}:</b> ${c.esc(half(c, x.item.name))}. ${c.esc(x.kid.first)} (${x.hit.map(a => c.T[c.lang].al[a]).join(', ')})${x.item.alt ? ` → <b>${c.esc(half(c, x.item.alt))}</b>` : ''}</div><button class="btn small" data-act="menuedit" data-v="${x.d}">${c.t('edit')}</button></div>`).join('') : `<div class="alert" style="background:var(--green-bg)">${c.t('noConflicts')}</div>`}</div>
    <div class="week" style="margin-top:16px">${[1, 2, 3, 4, 5].map(d => { const day = S.menu[d]; const cf = LFC.menuConflicts(S, d);
      return `<div class="card"><div class="row between"><b>${c.T[c.lang].days[d]}</b><button class="btn small" data-act="menuedit" data-v="${d}">${c.t('edit')}</button></div>
      ${['breakfast', 'lunch', 'snack'].map(m => `<div class="meal"><div class="muted" style="font-size:13px;font-weight:800">${c.T[c.lang].meals[m]}</div><div>${c.esc(half(c, day[m].name))}</div><div>${(day[m].allergens || []).map(a => `<span class="chip ${cf.some(x => x.meal === m && x.hit.includes(a)) ? 'hit' : ''}">${c.T[c.lang].al[a]}</span>`).join('')}</div></div>`).join('')}</div>`; }).join('')}</div>`;
  };
  X.actions.menuedit = (c, d) => {
    const day = c.S.menu[d];
    const block = (m) => `<fieldset><legend>${c.T[c.lang].meals[m]}</legend><label class="f">${c.t('name')}<input class="in" name="${m}_name" value="${c.esc(day[m].name)}" required></label>
      <div style="margin:10px 0 4px;font-weight:700;font-size:14px">${c.t('allergens')}</div><div class="chips">${LFC.ALLERGENS.map(a => `<label><input type="checkbox" name="${m}_al" value="${a}" ${(day[m].allergens || []).includes(a) ? 'checked' : ''}>${c.T[c.lang].al[a]}</label>`).join('')}</div>
      <label class="f">${c.t('altL')}<input class="in" name="${m}_alt" value="${c.esc(day[m].alt || '')}"></label></fieldset>`;
    c.$('#dlg-body').innerHTML = `<form id="menuform"><div class="row between" style="margin-bottom:12px"><h2>${c.T[c.lang].days[d]}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>${['breakfast', 'lunch', 'snack'].map(block).join('')}<button class="btn primary" type="submit">${c.t('save')}</button></form>`;
    const dlg = document.getElementById('dlg'); dlg.showModal();
    document.getElementById('menuform').addEventListener('submit', (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      ['breakfast', 'lunch', 'snack'].forEach(m => { day[m] = { name: f.get(m + '_name').trim(), allergens: f.getAll(m + '_al'), alt: f.get(m + '_alt').trim() }; });
      c.persist(); dlg.close(); c.toast(c.t('saved')); c.render();
    });
  };

  /* ---------- FARM JOURNAL ---------- */
  const DOMS = ['lang', 'math', 'science', 'social', 'physical', 'arts'];
  X.views.journal = (c) => {
    const S = c.S; const wk = LFC.weekStart(new Date()); const words = (S.words[wk] || []);
    return `<h2 class="sec" style="margin-top:4px">${c.t('jTitle')}</h2><p class="muted">${c.t('jTxt')}</p>
    <div class="card"><div class="row between"><h3 style="margin:0">${c.t('words')}</h3><button class="btn small" data-act="wordsedit">${c.t('wordsEdit')}</button></div>
      <div class="words" style="margin-top:10px">${words.map(w => `<div class="word">${c.esc(w[0])}<span>${c.esc(w[1])}</span></div>`).join('') || '<div class="muted">·</div>'}</div></div>
    <div class="grid" style="margin-top:16px">${c.activeKids().map(k => { const j = S.journal.find(x => x.kidId === k.id && x.week === wk); const n = j ? DOMS.filter(dm => j.domains[dm]).length : 0;
      return `<div class="card"><div class="row"><div class="avatar" style="background:${c.tint[k.group]}">${c.esc(k.first[0])}</div><div><b>${c.esc(k.first)}</b><div class="muted" style="font-size:13px">${n}/6 ${c.t('areasDone')}</div></div></div>
      <div class="progress" style="margin:10px 0"><span style="width:${n / 6 * 100}%"></span></div>
      ${j && j.highlight ? `<p style="margin:0 0 8px;font-size:14px"><b>${c.t('highlight')}:</b> ${c.esc(half(c, j.highlight))}</p>` : ''}
      <button class="btn small ${j ? '' : 'primary'}" data-act="jedit" data-v="${k.id}">${j ? c.t('edit') : c.t('write')}</button></div>`; }).join('')}</div>`;
  };
  X.actions.jedit = (c, kidId) => {
    const S = c.S; const wk = LFC.weekStart(new Date()); const k = S.kids.find(x => x.id === kidId);
    let j = S.journal.find(x => x.kidId === kidId && x.week === wk) || { id: LFC.uid(), kidId, week: wk, domains: {}, highlight: '' };
    c.$('#dlg-body').innerHTML = `<form id="jform"><div class="row between" style="margin-bottom:12px"><h2>${c.esc(k.first)} · ${c.t('jTitle')}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <p class="muted" style="margin-top:0">español / English</p>
      ${DOMS.map(dm => `<label class="f" style="margin-bottom:10px">${c.T[c.lang].dom[dm]}<textarea class="in" name="${dm}" style="min-height:56px">${c.esc(j.domains[dm] || '')}</textarea></label>`).join('')}
      <label class="f" style="margin-bottom:12px">${c.t('highlight')}<input class="in" name="highlight" value="${c.esc(j.highlight || '')}"></label>
      <button class="btn primary" type="submit">${c.t('save')}</button></form>`;
    const dlg = document.getElementById('dlg'); dlg.showModal();
    document.getElementById('jform').addEventListener('submit', (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      DOMS.forEach(dm => { const v = f.get(dm).trim(); if (v) j.domains[dm] = v; else delete j.domains[dm]; });
      j.highlight = f.get('highlight').trim();
      if (!S.journal.includes(j)) S.journal.push(j);
      c.persist(); dlg.close(); c.toast(c.t('saved')); c.render();
    });
  };
  X.actions.wordsedit = (c) => {
    const S = c.S; const wk = LFC.weekStart(new Date()); const w = S.words[wk] || [];
    c.$('#dlg-body').innerHTML = `<form id="wform"><div class="row between" style="margin-bottom:12px"><h2>${c.t('words')}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>
      ${[0, 1, 2, 3, 4].map(i => `<div class="fgrid" style="margin-bottom:8px"><label class="f">Español<input class="in" name="es${i}" value="${c.esc((w[i] || [])[0] || '')}"></label><label class="f">English<input class="in" name="en${i}" value="${c.esc((w[i] || [])[1] || '')}"></label></div>`).join('')}
      <button class="btn primary" type="submit">${c.t('save')}</button></form>`;
    const dlg = document.getElementById('dlg'); dlg.showModal();
    document.getElementById('wform').addEventListener('submit', (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      S.words[wk] = [0, 1, 2, 3, 4].map(i => [f.get('es' + i).trim(), f.get('en' + i).trim()]).filter(p => p[0] || p[1]);
      c.persist(); dlg.close(); c.toast(c.t('saved')); c.render();
    });
  };

  /* ---------- WAITLIST (shown above Enrollment) ---------- */
  X.top.enroll = (c) => {
    const open = openings(c.S); const wl = waitlist(c.S);
    if (!open || !wl.length) return '';
    const next = wl[0];
    return `<div class="card" style="border-color:var(--green);margin-bottom:14px"><h3 style="margin:0 0 4px">${fmt(c, 'waitTitle', { n: open })}</h3><p style="margin:0 0 10px">${c.esc(fmt(c, 'waitTxt', { who: next.parent }))}${next.notifiedAt ? ` <span class="pill ok">${c.t('notified')} ${c.fmtDate(next.notifiedAt)}</span>` : ''}</p>
      <button class="btn primary" data-act="waitnotify" data-v="${next.id}">${c.t('notify')}</button></div>`;
  };
  X.actions.waitnotify = (c, id) => {
    const l = c.S.leads.find(x => x.id === id); if (!l) return;
    const first = l.parent.split(' ')[0];
    const msg = fmt(c, 'waitMsg', { who: first });
    const isMail = /@/.test(l.contact);
    const href = isMail ? `mailto:${encodeURIComponent(l.contact)}?subject=${encodeURIComponent('Little Farm Childcare')}&body=${encodeURIComponent(msg)}` : `sms:${encodeURIComponent(l.contact)}?&body=${encodeURIComponent(msg)}`;
    c.$('#dlg-body').innerHTML = `<div class="row between" style="margin-bottom:12px"><h2>${c.t('msgFor')} ${c.esc(l.parent)}</h2><button class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <div class="card" style="white-space:pre-wrap">${c.esc(msg)}</div>
      <div class="row" style="margin-top:12px"><button class="btn copy-btn" data-act="copytext" data-v="${c.esc(msg)}">${X.icon('copy', 16)}<span>${c.t('copyMsg')}</span></button>
      <a class="btn" style="text-decoration:none;color:inherit" href="${c.esc(href)}">${isMail ? c.t('email') : c.t('sms')}</a>
      <button class="btn primary" data-act="waitdone" data-v="${l.id}">${c.t('markNotified')}</button></div>`;
    const dlg = document.getElementById('dlg'); if (!dlg.open) dlg.showModal();
  };
  X.actions.copytext = (c, v, b) => { (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => X.copied(b, c.t('copied')), () => c.toast(v)); };
  X.actions.waitdone = (c, id) => { const l = c.S.leads.find(x => x.id === id); l.notifiedAt = c.todayStr(); if (l.stage === 'new') l.stage = 'waitlist'; c.persist(); document.getElementById('dlg').close(); c.toast(c.t('saved')); c.render(); };

  /* ---------- BUSINESS ---------- */
  X.views.business = (c) => {
    const S = c.S; const ms = monthsBack(3); const rows = ms.map(k => Object.assign({ k }, bizMonth(S, k)));
    if (!X.bizSel || !ms.includes(X.bizSel)) X.bizSel = new Date().getDate() < 8 ? ms[1] : ms[2];
    const cur = rows.find(r => r.k === X.bizSel); const max = Math.max(1, ...rows.map(r => Math.max(r.income, r.exp)));
    const rate = S.settings.rates.full; const monthlyPer = rate * 52 / 12;
    const be = Math.ceil(cur.exp / monthlyPer * 10) / 10;
    const curExp = S.expenses.filter(e => e.date.slice(0, 7) === cur.k);
    const byCat = Object.keys(c.T[c.lang].cats).map(cat => ({ cat, v: curExp.filter(e => e.cat === cat).reduce((a, e) => a + e.amount, 0) })).filter(x => x.v).sort((a, b) => b.v - a.v);
    const list = S.expenses.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30);
    return `<h2 class="sec" style="margin-top:4px">${c.t('bizTitle')}</h2>
    <div class="month-chips" role="group" aria-label="${c.t('month')}">${ms.map(k => `<button data-act="bizmonth" data-v="${k}" aria-pressed="${k === cur.k}">${new Date(k + '-15T12:00:00').toLocaleDateString(c.lang === 'es' ? 'es-MX' : 'en-US', { month: 'long' })}</button>`).join('')}</div>
    <div class="kpis"><div class="card kpi"><div class="big" data-count="${cur.income}" data-money="1">$0</div><div class="lbl">${c.t('income')} · ${monthLabel(c, cur.k)}</div>${cur.sub ? `<div class="muted" style="font-size:13px">${c.t('subsidyIn')} ${c.money(cur.sub)}</div>` : ''}</div>
      <div class="card kpi"><div class="big" data-count="${cur.exp}" data-money="1">$0</div><div class="lbl">${c.t('expenses')}</div></div>
      <div class="card kpi"><div class="big ${cur.profit < 0 ? 'bad' : 'ok'}" data-count="${cur.profit}" data-money="1">$0</div><div class="lbl">${c.t('profit')}${cur.income ? ' · ' + Math.round(cur.profit / cur.income * 100) + '% ' + c.t('margin') : ''}</div></div></div>
    <div class="dash"><section class="card"><h3>${c.t('income')} / ${c.t('expenses')}</h3>
      <div class="bars">${rows.map((r, i) => `<div><div class="col"><div class="b" title="${c.t('income')} ${c.money(r.income)}" style="height:${r.income / max * 100}%;background:var(--green);animation-delay:${i * 90}ms"></div><div class="b" title="${c.t('expenses')} ${c.money(r.exp)}" style="height:${r.exp / max * 100}%;background:#E9A89C;animation-delay:${i * 90 + 45}ms"></div></div><div class="lbl">${monthLabel(c, r.k)}</div><div class="muted" style="text-align:center;font-size:12px">${c.money(r.profit)}</div></div>`).join('')}</div>
      <div class="legend"><span><i style="background:var(--green)"></i>${c.t('income')}</span><span><i style="background:#E9A89C"></i>${c.t('expenses')}</span></div></section>
      <section class="card"><h3>${c.t('breakeven')}</h3><p style="margin:0">${c.esc(fmt(c, 'beTxt', { n: be, rate: c.money(rate), have: c.activeKids().length }))}</p>
        <h3 style="margin-top:16px">${c.t('byCat')}</h3>${byCat.map(x => `<div style="margin-bottom:8px"><div class="row between"><span>${c.T[c.lang].cats[x.cat]}</span><b>${c.money(x.v)}</b></div><div class="progress"><span style="width:${x.v / Math.max(1, cur.exp) * 100}%;background:#C48A2C"></span></div></div>`).join('')}</section></div>
    <h2 class="sec">${c.t('addExp')}</h2>
    <form id="expform" class="card fgrid"><label class="f">${c.t('date')}<input class="in" type="date" name="date" value="${c.todayStr()}" required></label>
      <label class="f">${c.t('cat')}<select class="in" name="cat">${Object.keys(c.T[c.lang].cats).map(k => `<option value="${k}">${c.T[c.lang].cats[k]}</option>`).join('')}</select></label>
      <label class="f">${c.t('amount')}<input class="in" type="number" step="0.01" min="0.01" name="amount" required></label>
      <label class="f">${c.t('note')}<input class="in" name="note"></label>
      <div style="align-self:end"><button class="btn primary" type="submit">${c.t('addExp')}</button></div></form>
    <div class="row between" style="margin-top:16px"><h3>${c.t('expenses')}</h3><button class="btn small" data-act="csv">${c.t('csv')}</button></div>
    <div class="tbl" style="margin-top:8px"><table><tbody>${list.map(e => `<tr data-exp="${e.id}"><td>${new Date(e.date + 'T12:00:00').toLocaleDateString(c.lang === 'es' ? 'es-MX' : 'en-US', { month: 'short', day: 'numeric' })}</td><td>${c.T[c.lang].cats[e.cat] || e.cat}<div class="muted hide-sm" style="font-size:13px">${c.esc(half(c, e.note))}</div></td><td style="text-align:right;font-weight:800">${c.money(e.amount)}</td><td style="width:48px"><button class="icon-x" data-act="expdel" data-v="${e.id}" aria-label="${c.t('del')} ${c.esc(c.T[c.lang].cats[e.cat] || '')} ${c.money(e.amount)}">×</button></td></tr>`).join('')}</tbody></table></div>`;
  };
  document.addEventListener('submit', (e) => {
    if (e.target.id !== 'expform') return; e.preventDefault();
    const c = X._ctx(); const f = new FormData(e.target); const amt = Math.round(parseFloat(f.get('amount')) * 100) / 100;
    if (!(amt > 0)) return;
    c.S.expenses.push({ id: LFC.uid(), date: f.get('date'), cat: f.get('cat'), amount: amt, note: f.get('note').trim() });
    c.persist(); c.toast(c.t('saved')); c.render();
  });
  X.actions.bizmonth = (c, k) => { X.bizSel = k; c.render(); };
  X.actions.expdel = (c, id, btn) => {
    const row = btn.closest('tr'); const done = () => { c.S.expenses = c.S.expenses.filter(e => e.id !== id); c.persist(); c.render(); };
    if (row && row.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) row.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(40px) scale(.96)' }], { duration: 300, easing: 'ease-in' }).onfinish = done; else done();
  };
  X.actions.csv = (c) => {
    const rows = [['date', 'category', 'amount', 'note']].concat(c.S.expenses.map(e => [e.date, e.cat, e.amount, e.note]))
      .concat([[], ['date', 'family', 'type', 'amount', 'method']]).concat(c.S.ledger.filter(e => e.type === 'payment' || e.type === 'subsidy').map(e => [e.date, (c.S.families.find(f => f.id === e.familyId) || {}).name, e.type, -e.amount, e.method || '']));
    const csv = rows.map(r => r.map(x => { const s = String(x == null ? '' : x); return /^[=+\-@]/.test(s) ? "'" + s : s; }).map(s => '"' + s.replace(/"/g, '""') + '"').join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'little-farm-' + c.todayStr() + '.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
})();
