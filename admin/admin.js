/* Little Farm Childcare admin (demo). Vanilla JS, bilingual ES/EN. */
(function () {
  let S = LFC.load();
  let lang = 'es';
  try { lang = localStorage.getItem('lfc-admin-lang') || ((navigator.language || '').startsWith('en') ? 'en' : 'es'); } catch (e) { }
  const TABS_OK = () => Object.keys(Object.assign({ today: 1, kids: 1, money: 1, enroll: 1, inspect: 1, staff: 1 }, (window.LFCX || {}).views || {}));
  let tab = (location.hash || '').slice(1) || 'home';
  let kidFilter = '';

  const T = {
    es: {
      admin: 'Admin', demo: 'MODO DEMO: datos de ejemplo guardados solo en este navegador. No uses datos reales de niños todavía.',
      kiosk: 'Kiosko de entrada', today: 'Hoy', kids: 'Niños', enroll: 'Inscripciones', inspect: 'Inspección', staff: 'Personal', settings: 'Ajustes',
      hereNow: 'Aquí ahora', capacity: 'de capacidad', onDuty: 'Cuidadores en turno', ratioOk: 'Ratio correcto', ratioBad: 'Falta un cuidador',
      ratioRule: 'Regla de Utah: 1 cuidador por cada 8 niños.', checkedToday: 'Vinieron hoy', alerts: 'Pendientes', noAlerts: 'Todo al día.',
      roster: 'Lista de hoy', notHere: 'No ha llegado', hereSince: 'Aquí desde', leftAt: 'Salió', checkIn: 'Entrada', checkOut: 'Salida',
      staffAction: 'Personal', vacMissing: 'sin registro de vacunas', vacExp: 'vacunas vencen el', agreeMissing: 'falta el contrato de admisión firmado',
      emergMissing: 'falta contacto de emergencia', cprExp: 'CPR vence el', trainLow: 'horas de capacitación este año', newLeads: 'solicitudes nuevas de visita',
      search: 'Buscar niño', addKid: 'Agregar niño', age: 'años', allergies: 'Alergias', none: 'Ninguna', open: 'Abrir',
      profile: 'Perfil del niño', first: 'Nombre', last: 'Apellido', dob: 'Fecha de nacimiento', group: 'Grupo', potty: 'Ya no usa pañal', notes: 'Notas',
      family: 'Familia', pickups: 'Personas autorizadas para recogerlo', name: 'Nombre', rel: 'Parentesco', phone: 'Teléfono', addPickup: 'Agregar persona',
      emergency: 'Contacto de emergencia', address: 'Dirección', outArea: 'Contacto fuera del área (si hay)', medical: 'Permiso para transporte y tratamiento médico de emergencia',
      vaccines: 'Vacunas', vStatus: 'Estado', vOk: 'Al día', vExempt: 'Exención legal', vMissing: 'Falta', vExpires: 'Próxima vacuna / vence', agreement: 'Contrato de admisión firmado el',
      save: 'Guardar', cancel: 'Cancelar', saved: 'Guardado', del: 'Dar de baja', pin: 'PIN del kiosko',
      stages: { new: 'Nuevas', tour: 'Visita agendada', waitlist: 'Lista de espera', enrolled: 'Inscritos', closed: 'Cerradas' },
      requested: 'Pidió el', startDate: 'Quiere empezar', childAge: 'Edad', move: 'Mover a', toKid: 'Crear perfil del niño', created: 'Perfil creado. Completa el contrato y las vacunas.',
      formNote: 'Las solicitudes del formulario del website aparecen aquí.',
      inspTitle: 'Modo inspección', inspText: 'Registro de entradas y salidas de las últimas 6 semanas, como lo pide la licencia. Imprímelo o guárdalo en PDF.',
      print: 'Imprimir / PDF', date: 'Fecha', child: 'Niño', inT: 'Entrada', by: 'Por', outT: 'Salida', checklist: 'Revisión rápida de expedientes',
      chkAgree: 'Contrato de admisión firmado', chkVac: 'Vacunas en archivo (menores de 5)', chkEmerg: 'Contacto de emergencia', chkPick: 'Personas autorizadas', chkMed: 'Permiso médico de emergencia',
      cpr: 'CPR vence', bg: 'Revisión de antecedentes', training: 'Capacitación este año', of20: 'de 20 horas', onShift: 'En turno', addStaff: 'Agregar persona',
      roleDirector: 'Directora', roleCare: 'Cuidadora',
      kTitle: 'Bienvenidos', kText: 'Escribe tu PIN', kWrong: 'PIN incorrecto, intenta otra vez', kWho: 'Toca a tus hijos y confirma', kConfirm: 'Confirmar',
      kDoneIn: 'Entrada registrada', kDoneOut: 'Salida registrada', kExit: 'Salir del kiosko', kDemo: 'PIN de demo: 1234, 2468, 1357, 9999',
      reset: 'Reiniciar datos de demo', resetQ: '¿Borrar todo y volver a los datos de ejemplo?', capSet: 'Capacidad con licencia',
      groups: { lambs: 'Little Lambs', ponies: 'Little Ponies', farmhands: 'Little Farmhands' }, website: 'Ver website',
      money: 'Familias y pagos', owed: 'Por cobrar', collected: 'Cobrado este mes', onAuto: 'Con pago automático', lateFees: 'Multas por recoger tarde',
      genWeek: 'Generar cobro de esta semana', weekDone: 'Cobro de esta semana ya generado', genOk: 'Cobros creados y autopagos cobrados',
      balance: 'Saldo', paidUp: 'Al día', daysLate: 'días de atraso', autopayL: 'Pago automático', noneL: 'Ninguno', manage: 'Ver familia',
      lateList: 'Salidas después de la hora de cierre', minLate: 'min tarde', charge: 'Cobrar', charged: 'Cargo agregado',
      recPay: 'Registrar pago', amount: 'Monto', method: 'Método', cash: 'Efectivo', check: 'Cheque', ach: 'Banco (ACH)', card: 'Tarjeta',
      lateFeeBtn: 'Aplicar multa por pago tarde', history: 'Movimientos', subsidyL: 'Subsidio DWS semanal', parentLink: 'Link privado para papás',
      copy: 'Copiar link', copied: 'Link copiado', pinL: 'PIN', messages: 'Mensajes', reply: 'Responder', send: 'Enviar',
      yearStmt: 'Estado de cuenta anual (impuestos)', stmtTitle: 'Estado de cuenta de cuidado infantil', stmtPaid: 'Total pagado por la familia en', stmtNote: 'Pagos del subsidio del DWS no se incluyen porque no los pagó la familia. Documento informativo: confirme con su preparador de impuestos.',
      rates: 'Tarifas y reglas', rFull: 'Tiempo completo / semana', rPart: 'Medio tiempo / semana', rSchool: 'Edad escolar / semana', rSib: 'Descuento hermanos %', rReg: 'Inscripción', rLate: 'Multa pago tarde', rGrace: 'Días de gracia', rClose: 'Hora de cierre', rPerMin: 'Multa por minuto tarde', rEin: 'EIN del negocio',
      feeNote: 'Comisión Stripe: banco 0.8% (máx. $5), tarjeta 2.9% + 30¢.', exampleRates: 'Precios de ejemplo: cámbialos por los reales.',
      addNote: '+ Nota', noteTitle: 'Agregar al reporte del día', nType: 'Tipo', nMeal: 'Comida', nNap: 'Siesta', nPotty: 'Baño', nMood: 'Ánimo', nNote: 'Nota', nPhoto: 'Foto', nIncident: 'Incidente (lo firma el papá)', nText: 'Qué pasó',
      noticesT: 'Avisos de los papás', nAbsent: 'no viene hoy', nLateArr: 'llega tarde', nPickup: 'lo recoge', code: 'código', unsigned: 'incidente sin firmar del papá', unread: 'mensaje nuevo de',
      kCode: 'Tengo un código de recogida', kCodeT: 'Escribe el código de 6 números', kCodeBad: 'Código no válido para hoy', kCodeOk: 'Salida registrada con código', plan: 'Plan',
      planFull: 'Tiempo completo', planPart: 'Medio tiempo', planSchool: 'Edad escolar', photoOk: 'Permiso para fotos'
    },
    en: {
      admin: 'Admin', demo: 'DEMO MODE: sample data saved only in this browser. Do not use real children\'s data yet.',
      kiosk: 'Check-in kiosk', today: 'Today', kids: 'Children', enroll: 'Enrollment', inspect: 'Inspection', staff: 'Staff', settings: 'Settings',
      hereNow: 'Here now', capacity: 'capacity', onDuty: 'Caregivers on duty', ratioOk: 'Ratio OK', ratioBad: 'Need one more caregiver',
      ratioRule: 'Utah rule: 1 caregiver for every 8 children.', checkedToday: 'Came today', alerts: 'To do', noAlerts: 'All caught up.',
      roster: 'Today\'s roster', notHere: 'Not here yet', hereSince: 'Here since', leftAt: 'Left', checkIn: 'Check in', checkOut: 'Check out',
      staffAction: 'Staff', vacMissing: 'no immunization record', vacExp: 'immunizations due', agreeMissing: 'signed admission agreement missing',
      emergMissing: 'emergency contact missing', cprExp: 'CPR expires', trainLow: 'training hours this year', newLeads: 'new tour requests',
      search: 'Search child', addKid: 'Add child', age: 'yrs', allergies: 'Allergies', none: 'None', open: 'Open',
      profile: 'Child profile', first: 'First name', last: 'Last name', dob: 'Date of birth', group: 'Group', potty: 'Potty trained', notes: 'Notes',
      family: 'Family', pickups: 'People allowed to pick up', name: 'Name', rel: 'Relationship', phone: 'Phone', addPickup: 'Add person',
      emergency: 'Emergency contact', address: 'Address', outArea: 'Out of area contact (if any)', medical: 'Permission for emergency transport and medical treatment',
      vaccines: 'Immunizations', vStatus: 'Status', vOk: 'Up to date', vExempt: 'Legal exemption', vMissing: 'Missing', vExpires: 'Next shot / due', agreement: 'Admission agreement signed on',
      save: 'Save', cancel: 'Cancel', saved: 'Saved', del: 'Unenroll', pin: 'Kiosk PIN',
      stages: { new: 'New', tour: 'Tour booked', waitlist: 'Waitlist', enrolled: 'Enrolled', closed: 'Closed' },
      requested: 'Requested', startDate: 'Wants to start', childAge: 'Age', move: 'Move to', toKid: 'Create child profile', created: 'Profile created. Finish the agreement and immunizations.',
      formNote: 'Requests from the website form show up here.',
      inspTitle: 'Inspection mode', inspText: 'Sign in and sign out log for the last 6 weeks, as the license requires. Print it or save as PDF.',
      print: 'Print / PDF', date: 'Date', child: 'Child', inT: 'In', by: 'By', outT: 'Out', checklist: 'Quick records check',
      chkAgree: 'Signed admission agreement', chkVac: 'Immunizations on file (under 5)', chkEmerg: 'Emergency contact', chkPick: 'Authorized pickups', chkMed: 'Emergency medical permission',
      cpr: 'CPR expires', bg: 'Background check', training: 'Training this year', of20: 'of 20 hours', onShift: 'On duty', addStaff: 'Add person',
      roleDirector: 'Director', roleCare: 'Caregiver',
      kTitle: 'Welcome', kText: 'Enter your PIN', kWrong: 'Wrong PIN, try again', kWho: 'Tap your children and confirm', kConfirm: 'Confirm',
      kDoneIn: 'Checked in', kDoneOut: 'Checked out', kExit: 'Exit kiosk', kDemo: 'Demo PINs: 1234, 2468, 1357, 9999',
      reset: 'Reset demo data', resetQ: 'Erase everything and go back to the sample data?', capSet: 'Licensed capacity',
      groups: { lambs: 'Little Lambs', ponies: 'Little Ponies', farmhands: 'Little Farmhands' }, website: 'View website',
      money: 'Families & billing', owed: 'Owed', collected: 'Collected this month', onAuto: 'On autopay', lateFees: 'Late pickup fees',
      genWeek: 'Bill this week', weekDone: 'This week is already billed', genOk: 'Charges created and autopay collected',
      balance: 'Balance', paidUp: 'Paid up', daysLate: 'days late', autopayL: 'Autopay', noneL: 'None', manage: 'Open family',
      lateList: 'Pickups after closing time', minLate: 'min late', charge: 'Charge', charged: 'Charge added',
      recPay: 'Record payment', amount: 'Amount', method: 'Method', cash: 'Cash', check: 'Check', ach: 'Bank (ACH)', card: 'Card',
      lateFeeBtn: 'Apply late payment fee', history: 'Activity', subsidyL: 'DWS subsidy per week', parentLink: 'Private parent link',
      copy: 'Copy link', copied: 'Link copied', pinL: 'PIN', messages: 'Messages', reply: 'Reply', send: 'Send',
      yearStmt: 'Year-end statement (taxes)', stmtTitle: 'Child care payment statement', stmtPaid: 'Total paid by the family in', stmtNote: 'DWS subsidy payments are not included because the family did not pay them. For information only: confirm with your tax preparer.',
      rates: 'Rates and rules', rFull: 'Full time / week', rPart: 'Part time / week', rSchool: 'School age / week', rSib: 'Sibling discount %', rReg: 'Registration', rLate: 'Late payment fee', rGrace: 'Grace days', rClose: 'Closing time', rPerMin: 'Fee per late minute', rEin: 'Business EIN',
      feeNote: 'Stripe fees: bank 0.8% (max $5), card 2.9% + 30¢.', exampleRates: 'Sample prices: replace with the real ones.',
      addNote: '+ Note', noteTitle: 'Add to daily report', nType: 'Type', nMeal: 'Meal', nNap: 'Nap', nPotty: 'Potty', nMood: 'Mood', nNote: 'Note', nPhoto: 'Photo', nIncident: 'Incident (parent signs)', nText: 'What happened',
      noticesT: 'Notices from parents', nAbsent: 'is out today', nLateArr: 'is coming late', nPickup: 'picked up by', code: 'code', unsigned: 'incident not signed by parent', unread: 'new message from',
      kCode: 'I have a pickup code', kCodeT: 'Enter the 6 digit code', kCodeBad: 'Code not valid for today', kCodeOk: 'Checked out with code', plan: 'Plan',
      planFull: 'Full time', planPart: 'Part time', planSchool: 'School age', photoOk: 'Photo permission'
    }
  };
  if (window.LFCX) { Object.assign(T.es, LFCX.T.es); Object.assign(T.en, LFCX.T.en); }
  const t = (k) => T[lang][k] !== undefined ? T[lang][k] : k;

  /* ---------- helpers ---------- */
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const todayStr = () => LFC.iso(new Date());
  const fmtTime = (s) => s ? new Date(s).toLocaleTimeString(lang === 'es' ? 'es-MX' : 'en-US', { hour: 'numeric', minute: '2-digit' }) : '';
  const fmtDate = (s) => s ? new Date(s + (s.length === 10 ? 'T12:00:00' : '')).toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
  const ageOf = (dob) => { const d = new Date(dob + 'T12:00:00'); const n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
  const daysTo = (s) => Math.round((new Date(s + 'T12:00:00') - new Date(todayStr() + 'T12:00:00')) / 86400000);
  const kidName = (k) => k.first + ' ' + k.last;
  const tint = { lambs: '#E6EEDC', ponies: '#F6D3CB', farmhands: '#DCE5EE' };
  const persist = () => LFC.save(S);
  const money = (n) => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const famName = (id) => (S.families.find(f => f.id === id) || {}).name || '';
  const todayNotices = () => S.notices.filter(n => n.date === todayStr());
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200); }

  const activeKids = () => S.kids.filter(k => k.active);
  const todayRec = (kidId) => S.attendance.filter(a => a.kidId === kidId && a.date === todayStr()).slice(-1)[0];
  const isHere = (kidId) => { const r = todayRec(kidId); return !!(r && r.in && !r.out); };

  function checkIn(kidId, by, extra) {
    const now = new Date(); S.attendance.push(Object.assign({ id: LFC.uid(), kidId, date: todayStr(), in: now.toISOString(), inBy: by, out: null, outBy: null }, extra || {}));
    const k = S.kids.find(x => x.id === kidId); if (k) { const hh = now.toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' }), he = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); LFC.notifyFamily(S, k.familyId, k.first + ' llegó a las ' + hh, k.first + ' arrived at ' + he); }
    persist();
  }
  function checkOut(kidId, by, extra) {
    const r = todayRec(kidId); if (!r || r.out) return; const now = new Date(); r.out = now.toISOString(); r.outBy = by; Object.assign(r, extra || {});
    const k = S.kids.find(x => x.id === kidId); if (k) { const hh = now.toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' }), he = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); const who = String(by || '').replace(/ \(.*\)$/, ''); LFC.notifyFamily(S, k.familyId, k.first + ' salió a las ' + hh + (who ? ' con ' + who : ''), k.first + ' left at ' + he + (who ? ' with ' + who : '')); }
    persist();
  }

  function alerts() {
    const out = [];
    activeKids().forEach(k => {
      const a = ageOf(k.dob);
      if (a < 5) {
        if (k.vaccine.status === 'missing') out.push({ lvl: 'bad', txt: kidName(k) + ': ' + t('vacMissing'), kid: k.id });
        else if (k.vaccine.status === 'ok' && k.vaccine.expires && daysTo(k.vaccine.expires) <= 30) out.push({ lvl: 'warn', txt: kidName(k) + ': ' + t('vacExp') + ' ' + fmtDate(k.vaccine.expires), kid: k.id });
      }
      if (!k.agreementSigned) out.push({ lvl: 'bad', txt: kidName(k) + ': ' + t('agreeMissing'), kid: k.id });
      if (!k.emergency.name || !k.emergency.phone) out.push({ lvl: 'bad', txt: kidName(k) + ': ' + t('emergMissing'), kid: k.id });
    });
    S.staff.forEach(s => {
      if (s.cpr && daysTo(s.cpr) <= 45) out.push({ lvl: daysTo(s.cpr) < 0 ? 'bad' : 'warn', txt: s.name + ': ' + t('cprExp') + ' ' + fmtDate(s.cpr), tab: 'staff' });
      if (s.training < 10) out.push({ lvl: 'warn', txt: s.name + ': ' + s.training + '/20 ' + t('trainLow'), tab: 'staff' });
    });
    S.incidents.filter(i => !i.signedBy).forEach(i => { const k = S.kids.find(x => x.id === i.kidId); if (k) out.push({ lvl: 'warn', txt: kidName(k) + ': ' + t('unsigned'), kid: k.id }); });
    S.families.forEach(f => { const last = S.messages.filter(m => m.familyId === f.id).slice(-1)[0]; if (last && last.from === 'parent' && !last.read) out.push({ lvl: 'warn', txt: t('unread') + ' ' + f.name, fam: f.id }); });
    const n = S.leads.filter(l => l.stage === 'new').length;
    if (n) out.push({ lvl: 'warn', txt: n + ' ' + t('newLeads'), tab: 'enroll' });
    return out;
  }

  /* ---------- chrome ---------- */
  function renderChrome() {
    document.documentElement.lang = lang;
    $('#demo-bar').textContent = t('demo');
    $('#t-admin').textContent = t('admin');
    document.querySelector('.skip').textContent = t('skip'); $('#side').setAttribute('aria-label', t('menuLbl')); $('#bottom').setAttribute('aria-label', t('sectionsLbl'));
    $('#kiosk-open').textContent = t('kiosk');
    $('#sos-btn').innerHTML = LFCX.icon('sos', 18) + '<span>' + esc(t('sosBtn')) + '</span>'; $('#sos-btn').setAttribute('aria-label', t('sosBtn'));
    document.querySelectorAll('[data-act="lang"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === lang)));
    const c = ctx();
    const badges = LFCX.badges(c);
    const cur = (id) => tab === id ? 'aria-current="page"' : '';
    const badge = (id) => badges[id] ? `<span class="badge">${badges[id]}</span>` : '';
    $('#side').innerHTML = LFCX.nav.map(g => `<div class="grp">${esc(t(g.group))}</div>` + g.items.map(id => `<button class="nav-btn" data-act="tab" data-v="${id}" ${cur(id)}>${LFCX.icon(id, 20)}<span>${esc(t('nav_' + id))}</span>${badge(id)}</button>`).join('')).join('');
    const main = ['home', 'today', 'kids', 'money'];
    const moreOn = !main.includes(tab);
    const moreBadge = LFCX.nav.flatMap(g => g.items).filter(id => !main.includes(id)).reduce((a, id) => a + (Number(badges[id]) || 0), 0);
    $('#bottom').innerHTML = main.map(id => `<button data-act="tab" data-v="${id}" ${cur(id)}>${LFCX.icon(id, 24)}<span>${esc(t('nav_' + id))}</span>${badge(id)}</button>`).join('') +
      `<button data-act="opensheet" ${moreOn ? 'aria-current="page"' : ''}>${LFCX.icon('more', 24)}<span>${esc(t('nav_more'))}</span>${moreBadge ? `<span class="badge">${moreBadge}</span>` : ''}</button>`;
  }
  LFCX._ctx = () => ctx();
  function ctx() {
    return { get S() { return S; }, T, t, get lang() { return lang; }, setLang: (l) => { lang = l; }, adminLangSave: () => { adminLang = lang; }, adminLangRestore: () => { if (adminLang) lang = adminLang; }, esc, money, fmtDate, fmtTime, ageOf, daysTo, kidName, todayStr, persist, toast, render, openKid, openFamily, $, isHere, todayRec, checkIn, checkOut, alerts, tint, activeKids, todayNotices, go: (id) => { tab = id; history.replaceState(null, '', '#' + id); render(true); window.scrollTo(0, 0); } };
  }

  /* ---------- views ---------- */
  function viewToday() {
    const kids = activeKids();
    const here = kids.filter(k => isHere(k.id)).length;
    const came = new Set(S.attendance.filter(a => a.date === todayStr()).map(a => a.kidId)).size;
    const duty = S.staff.filter(s => s.onDuty).length;
    const need = Math.max(1, Math.ceil(here / S.settings.ratio));
    const ratioOk = duty >= need || here === 0;
    const al = alerts();
    return `
    <div class="kpis kpis-3">
      <div class="card kpi"><div class="big">${here}<span class="muted" style="font-size:18px"> / ${S.settings.capacity}</span></div><div class="lbl">${t('hereNow')}</div></div>
      <div class="card kpi"><div class="big">${duty}</div><div class="lbl">${t('onDuty')}</div>
        <div style="margin-top:6px"><span class="pill ${ratioOk ? 'ok' : 'bad'}">${ratioOk ? t('ratioOk') : t('ratioBad')}</span></div>
        <div class="muted ratio-rule" style="font-size:13px;margin-top:6px">${t('ratioRule')}</div></div>
      <div class="card kpi"><div class="big">${came}</div><div class="lbl">${t('checkedToday')}</div></div>
    </div>
    ${todayNotices().length ? `<h2 class="sec">${t('noticesT')}</h2><div class="list">${todayNotices().map(n => { const k = S.kids.find(x => x.id === n.kidId); return `<div class="alert" style="background:#DCE5EE"><span aria-hidden="true">✉</span><div style="flex:1"><b>${esc(k ? kidName(k) : '')}</b> ${n.type === 'absent' ? t('nAbsent') : n.type === 'late' ? t('nLateArr') + (n.time ? ' (' + esc(n.time) + ')' : '') : t('nPickup') + ' <b>' + esc(n.who) + '</b> · ' + t('code') + ' ' + esc(n.code)}${n.note ? '<div class="muted">' + esc(n.note) + '</div>' : ''}</div></div>`; }).join('')}</div>` : ''}
    ${LFCX.todayBanner(ctx())}
    <h2 class="sec">${t('roster')}</h2>
    <div class="list roster">${kids.map(k => {
      const r = todayRec(k.id); const h = isHere(k.id); const gone = r && r.out;
      const status = h ? `${t('hereSince')} ${fmtTime(r.in)}` : (gone ? `${t('leftAt')} ${fmtTime(r.out)}` : t('notHere'));
      const absent = todayNotices().find(n => n.kidId === k.id && n.type === 'absent');
      return `<div class="item ${flashKid === k.id ? 'flash' : ''}" data-kid="${k.id}"><div class="who"><div class="avatar" style="background:${tint[k.group]}">${esc(k.first[0])}</div><div style="min-width:0"><b>${esc(kidName(k))}</b><div class="muted" style="font-size:14px">${esc(status)}${absent ? ' · <b>' + t('nAbsent') + '</b>' : ''}${k.allergies ? ' · <b class="bad">' + esc(k.allergies) + '</b>' : ''}</div></div></div>
        <div class="row" style="gap:8px">${h ? `<button class="btn big-act" data-act="out" data-v="${k.id}">${LFCX.icon('out', 20)} ${t('checkOut')}</button>` : `<button class="btn green big-act" data-act="in" data-v="${k.id}" ${gone ? 'disabled' : ''}>${gone ? LFCX.checkSvg() + ' ' + t('leftAt') : LFCX.icon('in', 20) + ' ' + t('checkIn')}</button>`}
        <button class="more-btn" data-act="rowmenu" data-v="${k.id}" aria-label="${t('moreFor')} ${esc(k.first)}" aria-haspopup="true">⋯</button></div></div>`;
    }).join('')}</div>`;
  }

  function viewKids() {
    const q = kidFilter.toLowerCase();
    const list = activeKids().filter(k => !q || kidName(k).toLowerCase().includes(q));
    return `<div class="row between"><h2 class="sec" style="margin:4px 0">${t('kids')} (${activeKids().length})</h2><button class="btn primary" data-act="addkid">${t('addKid')}</button></div>
    <label class="f" style="margin:10px 0 14px">${t('search')}<input class="in" id="kid-q" value="${esc(kidFilter)}" autocomplete="off"></label>
    <div class="grid">${list.map(k => {
      const issues = alerts().filter(a => a.kid === k.id).length;
      return `<div class="card"><div class="row"><div class="avatar" style="background:${tint[k.group]}">${esc(k.first[0])}</div><div><b>${esc(kidName(k))}</b><div class="muted" style="font-size:14px">${esc(T[lang].groups[k.group])} · ${ageOf(k.dob)} ${t('age')}</div></div></div>
      <p style="margin:10px 0 6px;font-size:14px"><b>${t('allergies')}:</b> ${k.allergies ? '<span class="bad"><b>' + esc(k.allergies) + '</b></span>' : t('none')}</p>
      <div class="row between"><span class="pill ${issues ? 'bad' : 'ok'}">${issues ? issues + ' ' + t('alerts').toLowerCase() : '✓'}</span><button class="btn small" data-act="kid" data-v="${k.id}">${t('open')}</button></div></div>`;
    }).join('')}</div>`;
  }

  function viewEnroll() {
    const stages = ['new', 'tour', 'waitlist', 'enrolled', 'closed'];
    return `<h2 class="sec" style="margin-top:4px">${t('enroll')}</h2><p class="muted">${t('formNote')}</p>
    ${stages.map(st => {
      const ls = S.leads.filter(l => l.stage === st);
      return `<h3 style="margin:18px 0 8px">${esc(T[lang].stages[st])} (${ls.length})</h3><div class="stage-col">${ls.length ? ls.map(l => `
        <div class="item"><div style="min-width:0"><b>${esc(l.parent)}</b><div class="muted" style="font-size:14px">${esc(l.contact)} · ${t('childAge')}: ${esc(l.age)} · ${t('potty')}: ${esc(l.potty)}</div>
        <div class="muted" style="font-size:13px">${t('requested')} ${fmtDate(l.created.slice(0, 10))}${l.start ? ' · ' + t('startDate') + ' ' + fmtDate(l.start) : ''}</div>
        <input class="in" style="margin-top:6px;min-height:38px" data-act="leadnote" data-v="${l.id}" value="${esc(l.notes)}" placeholder="${t('notes')}" aria-label="${t('notes')}"></div>
        <div class="row"><label class="f" style="font-size:13px">${t('move')}<select class="in" data-act="stage" data-v="${l.id}">${stages.map(s => `<option value="${s}" ${s === l.stage ? 'selected' : ''}>${esc(T[lang].stages[s])}</option>`).join('')}</select></label>
        ${st === 'enrolled' && !l.kidId ? `<button class="btn small primary" data-act="tokid" data-v="${l.id}">${t('toKid')}</button>` : ''}</div></div>`).join('') : `<div class="empty">·</div>`}</div>`;
    }).join('')}`;
  }

  function viewInspect() {
    const from = LFC.iso(LFC.addDays(new Date(), -42));
    const rows = S.attendance.filter(a => a.date >= from).sort((a, b) => (b.date + (b.in || '')).localeCompare(a.date + (a.in || '')));
    const byId = Object.fromEntries(S.kids.map(k => [k.id, k]));
    const kids = activeKids();
    const chk = (fn) => { const bad = kids.filter(k => !fn(k)); return bad.length ? `<span class="pill bad">${bad.map(k => esc(k.first)).join(', ')}</span>` : '<span class="pill ok">✓</span>'; };
    return `<div class="row between"><div><h2 class="sec" style="margin-top:4px">${t('inspTitle')}</h2><p class="muted" style="margin:0 0 12px">${t('inspText')}</p></div><button class="btn primary noprint" data-act="print">${t('print')}</button></div>
    <div class="card" style="margin-bottom:16px"><h3 style="margin-bottom:8px">${t('checklist')}</h3>
      <table><tbody>
      <tr><td>${t('chkAgree')}</td><td>${chk(k => !!k.agreementSigned)}</td></tr>
      <tr><td>${t('chkVac')}</td><td>${chk(k => ageOf(k.dob) >= 5 || k.vaccine.status !== 'missing')}</td></tr>
      <tr><td>${t('chkEmerg')}</td><td>${chk(k => k.emergency.name && k.emergency.phone)}</td></tr>
      <tr><td>${t('chkPick')}</td><td>${chk(k => k.pickups.length > 0)}</td></tr>
      <tr><td>${t('chkMed')}</td><td>${chk(k => k.medicalPermission)}</td></tr>
      </tbody></table></div>
    <div class="tbl"><table><thead><tr><th>${t('date')}</th><th>${t('child')}</th><th>${t('inT')}</th><th>${t('by')}</th><th>${t('outT')}</th><th>${t('by')}</th></tr></thead><tbody>
    ${rows.map(r => { const k = byId[r.kidId]; return `<tr><td>${fmtDate(r.date)}</td><td>${esc(k ? kidName(k) : '?')}</td><td>${fmtTime(r.in)}</td><td>${esc(r.inBy)}</td><td>${fmtTime(r.out)}</td><td>${esc(r.outBy || '')}</td></tr>`; }).join('')}
    </tbody></table></div>`;
  }

  function viewStaff() {
    return `<div class="row between"><h2 class="sec" style="margin:4px 0">${t('staff')}</h2><button class="btn primary" data-act="addstaff">${t('addStaff')}</button></div>
    <div class="grid" style="margin-top:12px">${S.staff.map(s => {
      const d = daysTo(s.cpr);
      return `<div class="card"><div class="row between"><b>${esc(s.name)}</b><span class="pill neutral">${s.role === 'director' ? t('roleDirector') : t('roleCare')}</span></div>
      <p style="margin:10px 0 4px">${t('cpr')}: <b class="${d < 0 ? 'bad' : d <= 45 ? 'warn' : 'ok'}">${fmtDate(s.cpr)}</b></p>
      <p style="margin:0 0 8px">${t('bg')}: <b>${fmtDate(s.bg)}</b></p>
      <div style="font-weight:700;font-size:14px">${t('training')}: ${s.training} ${t('of20')}</div>
      <div class="progress" style="margin:6px 0 12px"><span style="width:${Math.min(100, s.training * 5)}%"></span></div>
      <div class="row"><label class="row" style="gap:8px;font-weight:700"><input type="checkbox" data-act="duty" data-v="${s.id}" ${s.onDuty ? 'checked' : ''} style="width:22px;height:22px"> ${t('onShift')}</label>
      <button class="btn small" data-act="train" data-v="${s.id}">+1 h</button></div></div>`;
    }).join('')}</div>
    <h2 class="sec">${t('settings')}</h2>
    <div class="card"><div class="row"><label class="f">${t('capSet')}<input class="in" type="number" min="1" max="16" id="cap" value="${S.settings.capacity}" style="max-width:120px"></label>
    <a class="btn" href="../" style="text-decoration:none;color:inherit">${t('website')}</a>
    <button class="btn" data-act="reset">${t('reset')}</button></div></div>`;
  }


  function viewMoney() {
    const fams = S.families.filter(f => LFC.familyKids(S, f.id).length);
    const owed = fams.reduce((a, f) => a + Math.max(0, LFC.balanceOf(S, f.id)), 0);
    const month = todayStr().slice(0, 7);
    const got = S.ledger.filter(e => e.type === 'payment' && e.date.slice(0, 7) === month).reduce((a, e) => a - e.amount, 0);
    const auto = fams.filter(f => f.autopay).length;
    const lateFeesM = S.ledger.filter(e => e.type === 'late_pickup' && e.date.slice(0, 7) === month).reduce((a, e) => a + e.amount, 0);
    const wk = LFC.weekStart(new Date());
    const billed = S.billedWeeks.includes(wk);
    const lp = LFC.latePickups(S);
    const r = S.settings;
    return `
    <div class="row between"><h2 class="sec" style="margin:4px 0">${t('money')}</h2>
      <button class="btn primary ${billed ? '' : 'glow'}" data-act="genweek" ${billed ? 'disabled' : ''}>${billed ? t('weekDone') : t('genWeek')}</button></div>
    <div class="grid" style="margin-top:12px">
      <div class="card kpi"><div class="big ${owed ? 'bad' : 'ok'}">${money(owed)}</div><div class="lbl">${t('owed')}</div></div>
      <div class="card kpi"><div class="big">${money(got)}</div><div class="lbl">${t('collected')}</div></div>
      <div class="card kpi"><div class="big">${auto}/${fams.length}</div><div class="lbl">${t('onAuto')}</div></div>
      <div class="card kpi"><div class="big">${money(lateFeesM)}</div><div class="lbl">${t('lateFees')}</div></div>
    </div>
    ${lp.length ? `<h2 class="sec">${t('lateList')}</h2><div class="list">${lp.map(x => { const k = S.kids.find(y => y.id === x.rec.kidId); return `<div class="item"><div><b>${esc(k ? kidName(k) : '')}</b><div class="muted" style="font-size:14px">${fmtDate(x.rec.date)} · ${fmtTime(x.rec.out)} · ${x.mins} ${t('minLate')}</div></div><button class="btn small primary" data-act="chargelate" data-v="${x.rec.id}">${t('charge')} ${money(x.fee)}</button></div>`; }).join('')}</div>` : ''}
    <h2 class="sec">${t('family')}</h2>
    <div class="list">${fams.map(f => {
      const bal = LFC.balanceOf(S, f.id); const o = LFC.overdue(S, f.id);
      return `<div class="item"><div class="who"><div><b>${esc(f.name)}</b><div class="muted" style="font-size:14px">${LFC.familyKids(S, f.id).map(k => esc(k.first)).join(', ')} · ${t('autopayL')}: ${f.autopay ? t(f.autopay) : t('noneL')}${f.subsidy && f.subsidy.active ? ' · DWS' : ''}</div></div></div>
        <div class="row">${bal > 0 ? `<span class="pill ${o && o.late ? 'bad' : 'warn'}">${t('balance')} ${money(bal)}${o ? ' · ' + o.days + ' ' + t('daysLate') : ''}</span>` : `<span class="pill ok">${t('paidUp')}</span>`}
        <button class="btn small" data-act="fam" data-v="${f.id}">${t('manage')}</button></div></div>`;
    }).join('')}</div>
    <h2 class="sec">${t('rates')}</h2>
    <div class="card"><p class="muted" style="margin:0 0 10px">${t('exampleRates')} ${t('feeNote')}</p>
      <div class="fgrid">
        ${[['rFull', 'rates.full'], ['rPart', 'rates.part'], ['rSchool', 'rates.school'], ['rSib', 'siblingPct'], ['rReg', 'registrationFee'], ['rLate', 'latePayFee'], ['rGrace', 'graceDays'], ['rPerMin', 'latePickupPerMin']].map(([lbl, path]) => { const v = path.split('.').reduce((o, k) => o[k], r); return `<label class="f">${t(lbl)}<input class="in" type="number" min="0" step="1" data-act="setnum" data-v="${path}" value="${v}"></label>`; }).join('')}
        <label class="f">${t('rClose')}<input class="in" type="time" data-act="settxt" data-v="closeTime" value="${esc(r.closeTime)}"></label>
        <label class="f">${t('rEin')}<input class="in" data-act="settxt" data-v="ein" value="${esc(r.ein)}"></label>
      </div></div>`;
  }

  function openFamily(id) {
    const f = S.families.find(x => x.id === id); if (!f) return;
    S.messages.filter(m => m.familyId === id && m.from === 'parent').forEach(m => m.read = true); persist();
    const bal = LFC.balanceOf(S, id); const o = LFC.overdue(S, id);
    const link = new URL('../familia/?f=' + f.token, location.href).href;
    const led = S.ledger.filter(e => e.familyId === id).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 25);
    const msgs = S.messages.filter(m => m.familyId === id);
    const year = new Date().getFullYear();
    $('#dlg-body').innerHTML = `
      <div class="row between" style="margin-bottom:12px"><h2>${esc(f.name)}</h2><button type="button" class="btn small" data-act="close">${t('cancel')}</button></div>
      <div class="grid"><div class="card kpi"><div class="big ${bal > 0 ? 'bad' : 'ok'}">${money(bal)}</div><div class="lbl">${t('balance')}${o ? ' · ' + o.days + ' ' + t('daysLate') : ''}</div>
        ${o && o.late ? `<button class="btn small" style="margin-top:8px" data-act="latefee" data-v="${id}">${t('lateFeeBtn')} (${money(S.settings.latePayFee)})</button>` : ''}</div>
      <div class="card"><b>${t('parentLink')}</b><p style="word-break:break-all;font-size:13px;margin:6px 0" class="muted">${esc(link)}</p><p style="margin:0 0 8px">${t('pinL')}: <b>${esc(f.pin)}</b></p>
        <div class="row"><button class="btn small copy-btn" data-act="copylink" data-v="${esc(link)}">${LFCX.icon('copy', 16)}<span>${t('copy')}</span></button><a class="btn small" style="text-decoration:none;color:inherit" href="${esc(link)}" target="_blank" rel="noopener">${t('open')}</a></div></div></div>
      <fieldset style="margin-top:14px"><legend>${t('recPay')}</legend><div class="fgrid">
        <label class="f">${t('amount')}<input class="in" type="number" min="0" step="0.01" id="pay-amt" value="${bal > 0 ? bal : ''}"></label>
        <label class="f">${t('method')}<select class="in" id="pay-m"><option value="cash">${t('cash')}</option><option value="check">${t('check')}</option><option value="ach">${t('ach')}</option><option value="card">${t('card')}</option></select></label>
        <div style="align-self:end"><button class="btn primary" data-act="recpay" data-v="${id}">${t('recPay')}</button></div></div></fieldset>
      <fieldset><legend>${t('autopayL')} / DWS</legend><div class="fgrid">
        <label class="f">${t('autopayL')}<select class="in" data-act="famauto" data-v="${id}"><option value="">${t('noneL')}</option><option value="ach" ${f.autopay === 'ach' ? 'selected' : ''}>${t('ach')}</option><option value="card" ${f.autopay === 'card' ? 'selected' : ''}>${t('card')}</option></select></label>
        <label class="f">${t('subsidyL')}<input class="in" type="number" min="0" data-act="famsub" data-v="${id}" value="${f.subsidy && f.subsidy.active ? f.subsidy.weekly : 0}"></label></div></fieldset>
      <fieldset><legend>${t('messages')}</legend><div class="list" style="max-height:220px;overflow:auto">${msgs.map(m => `<div style="align-self:${m.from === 'staff' ? 'flex-end' : 'flex-start'};max-width:85%;background:${m.from === 'staff' ? '#E6EEDC' : '#fff'};border:2px solid var(--line);border-radius:14px;padding:8px 12px"><div>${esc(m.text)}</div><div class="muted" style="font-size:12px">${fmtDate(m.at.slice(0, 10))} ${fmtTime(m.at)}</div></div>`).join('') || '<div class="empty">·</div>'}</div>
        <div class="row" style="margin-top:8px"><input class="in" id="msg-t" style="flex:1" aria-label="${t('reply')}" placeholder="${t('reply')}"><button class="btn" data-act="sendmsg" data-v="${id}">${t('send')}</button></div></fieldset>
      <fieldset><legend>${t('history')}</legend><div class="tbl" style="max-height:260px"><table><tbody>${led.map(e => `<tr><td>${fmtDate(e.date)}</td><td>${esc(LFC.descOf(S, e, lang))}${e.method ? ' · ' + t(e.method) : ''}</td><td style="text-align:right;font-weight:800" class="${e.amount < 0 ? 'ok' : ''}">${money(e.amount)}</td></tr>`).join('')}</tbody></table></div></fieldset>
      <div class="row"><button class="btn" data-act="stmt" data-v="${id}">${t('yearStmt')} ${year}</button></div>`;
    if (!$('#dlg').open) $('#dlg').showModal();
  }

  function openStatement(id) {
    const f = S.families.find(x => x.id === id); const year = String(new Date().getFullYear());
    const paid = S.ledger.filter(e => e.familyId === id && e.type === 'payment' && e.date.startsWith(year)).reduce((a, e) => a - e.amount, 0);
    const r = S.settings;
    $('#dlg-body').innerHTML = `<div class="row between noprint" style="margin-bottom:10px"><button class="btn small" data-act="fam" data-v="${id}">←</button><button class="btn small primary" data-act="print">${t('print')}</button></div>
      <div class="card"><h2>${t('stmtTitle')} ${year}</h2>
      <p><b>${esc(r.providerName)}</b><br>${esc(r.providerAddress)}${/X/.test(r.ein || 'X') ? '' : '<br>EIN: ' + esc(r.ein)}</p>
      <p><b>${t('family')}:</b> ${esc(f.name)}<br><b>${t('kids')}:</b> ${LFC.familyKids(S, id).map(k => esc(kidName(k)) + ' (' + fmtDate(k.dob) + ')').join(', ')}</p>
      <p style="font-size:22px">${t('stmtPaid')} ${year}: <b>${money(paid)}</b></p>
      <p class="muted" style="font-size:13px">${t('stmtNote')}</p></div>`;
  }

  function openNote(kidId) {
    const k = S.kids.find(x => x.id === kidId);
    $('#dlg-body').innerHTML = `<form id="noteform"><div class="row between" style="margin-bottom:12px"><h2>${t('noteTitle')}</h2><button type="button" class="btn small" data-act="close">${t('cancel')}</button></div>
      <p><b>${esc(kidName(k))}</b></p>
      <div class="fgrid"><label class="f">${t('nType')}<select class="in" name="type">${['meal', 'nap', 'potty', 'mood', 'note', 'photo', 'incident'].map(x => `<option value="${x}">${t('n' + x[0].toUpperCase() + x.slice(1))}</option>`).join('')}</select></label></div>
      <label class="f" style="margin:12px 0">${t('nText')}<textarea class="in" name="text" required></textarea></label>
      <button class="btn primary" type="submit">${t('save')}</button></form>`;
    $('#dlg').showModal();
    $('#noteform').addEventListener('submit', (e) => {
      e.preventDefault(); const f = new FormData(e.target); const type = f.get('type'); const text = f.get('text').trim(); if (!text) return;
      if (type === 'incident') S.incidents.push({ id: LFC.uid(), kidId, date: todayStr(), text, signedBy: null, signedAt: null });
      else S.reports.push({ id: LFC.uid(), kidId, date: todayStr(), at: new Date().toISOString(), type, text, photo: type === 'photo' && k.photoOk ? 'garden' : null });
      persist(); $('#dlg').close(); toast(t('saved')); render();
    });
  }

  function render(swap) {
    if (!TABS_OK().includes(tab)) tab = 'home';
    renderChrome();
    const core = { today: viewToday, kids: viewKids, money: viewMoney, enroll: viewEnroll, inspect: viewInspect, staff: viewStaff };
    const views = Object.assign({}, core, LFCX.views);
    const view = $('#view');
    const c = ctx();
    view.innerHTML = (LFCX.top[tab] ? LFCX.top[tab](c) : '') + (LFCX.views[tab] ? LFCX.views[tab](c) : views[tab]()) + (LFCX.extra[tab] ? LFCX.extra[tab](c) : '');
    if (swap) { view.classList.remove('swap'); void view.offsetWidth; view.classList.add('swap'); }
    LFCX.after(c, view);
    flashKid = null;
  }
  let flashKid = null;

  /* ---------- child profile dialog ---------- */
  function openKid(id) {
    const isNew = !id;
    const k = isNew ? { id: LFC.uid(), first: '', last: '', dob: '', group: 'ponies', familyId: '', potty: true, allergies: '', notes: '', active: true, medicalPermission: false,
      pickups: [{ name: '', rel: '', phone: '' }], emergency: { name: '', phone: '', address: '' }, outOfArea: { name: '', phone: '' }, vaccine: { status: 'missing', expires: '' }, agreementSigned: null }
      : JSON.parse(JSON.stringify(S.kids.find(x => x.id === id)));
    const fam = S.families.find(f => f.id === k.familyId) || { name: '', phone: '', email: '', pin: String(Math.floor(1000 + Math.random() * 9000)) };
    const pickupRow = (p, i) => LFCX.pickRow(ctx(), p, i);
    $('#dlg-body').innerHTML = `<form id="kidform" method="dialog">
      <div class="row between" style="margin-bottom:12px"><h2>${t('profile')}</h2><button type="button" class="btn small" data-act="close">${t('cancel')}</button></div>
      <fieldset><legend>${t('child')}</legend><div class="fgrid">
        <label class="f">${t('first')}<input class="in" name="first" required value="${esc(k.first)}"></label>
        <label class="f">${t('last')}<input class="in" name="last" required value="${esc(k.last)}"></label>
        <label class="f">${t('dob')}<input class="in" name="dob" type="date" required value="${esc(k.dob)}"></label>
        <label class="f">${t('group')}<select class="in" name="group">${Object.keys(T[lang].groups).map(g => `<option value="${g}" ${g === k.group ? 'selected' : ''}>${T[lang].groups[g]}</option>`).join('')}</select></label>
        <label class="f">${t('allergies')}<input class="in" name="allergies" value="${esc(k.allergies)}"></label>
        <label class="f">${t('plan')}<select class="in" name="plan">${['full', 'part', 'school'].map(pl => `<option value="${pl}" ${pl === (k.plan || 'full') ? 'selected' : ''}>${t('plan' + pl[0].toUpperCase() + pl.slice(1))}</option>`).join('')}</select></label>
        <label class="row" style="gap:8px;font-weight:700;margin-top:20px"><input type="checkbox" name="potty" ${k.potty ? 'checked' : ''} style="width:22px;height:22px"> ${t('potty')}</label>
        <label class="row" style="gap:8px;font-weight:700;margin-top:20px"><input type="checkbox" name="photoOk" ${k.photoOk ? 'checked' : ''} style="width:22px;height:22px"> ${t('photoOk')}</label>
      </div><label class="f" style="margin-top:10px">${t('notes')}<textarea class="in" name="notes">${esc(k.notes)}</textarea></label></fieldset>
      <fieldset><legend>${t('allergies')} / ${t('schedTitle')}</legend>
        <div class="chips">${LFC.ALLERGENS.map(a => `<label><input type="checkbox" name="alg" value="${a}" ${(k.allergens || []).includes(a) ? 'checked' : ''}>${T[lang].al[a]}</label>`).join('')}</div>
        <div style="margin:10px 0 4px;font-weight:700;font-size:14px">${t('schedDays')}</div>
        <div class="chips">${[1, 2, 3, 4, 5].map(d => `<label><input type="checkbox" name="sday" value="${d}" ${(k.schedule ? k.schedule.days : [1, 2, 3, 4, 5]).includes(d) ? 'checked' : ''}>${T[lang].days[d].slice(0, 3)}</label>`).join('')}</div>
        <div class="fgrid"><label class="f">${t('arriveL')}<input class="in" type="time" name="sin" value="${esc(k.schedule ? k.schedule.in : '08:00')}"></label>
        <label class="f">${t('leaveL')}<input class="in" type="time" name="sout" value="${esc(k.schedule ? k.schedule.out : '17:30')}"></label></div></fieldset>
      <fieldset><legend>${t('family')}</legend><div class="fgrid">
        <label class="f">${t('name')}<input class="in" name="fname" value="${esc(fam.name)}"></label>
        <label class="f">${t('phone')}<input class="in" name="fphone" type="tel" value="${esc(fam.phone)}"></label>
        <label class="f">Email<input class="in" name="femail" type="email" value="${esc(fam.email)}"></label>
        <label class="f">${t('pin')}<input class="in" name="fpin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" value="${esc(fam.pin)}"></label>
      </div></fieldset>
      <fieldset><legend>${t('pickups')}</legend><div id="picks" style="display:grid;gap:10px">${k.pickups.map(pickupRow).join('')}</div>
        <button type="button" class="btn small" style="margin-top:10px" data-act="addpick">${t('addPickup')}</button></fieldset>
      <fieldset><legend>${t('emergency')}</legend><div class="fgrid">
        <label class="f">${t('name')}<input class="in" name="ename" value="${esc(k.emergency.name)}"></label>
        <label class="f">${t('phone')}<input class="in" name="ephone" type="tel" value="${esc(k.emergency.phone)}"></label>
        <label class="f">${t('address')}<input class="in" name="eaddr" value="${esc(k.emergency.address)}"></label></div>
        <div class="fgrid" style="margin-top:10px"><label class="f">${t('outArea')}<input class="in" name="oname" value="${esc(k.outOfArea.name)}"></label>
        <label class="f">${t('phone')}<input class="in" name="ophone" type="tel" value="${esc(k.outOfArea.phone)}"></label></div>
        <label class="row" style="gap:8px;font-weight:700;margin-top:12px"><input type="checkbox" name="medical" ${k.medicalPermission ? 'checked' : ''} style="width:22px;height:22px"> ${t('medical')}</label></fieldset>
      <fieldset><legend>${t('vaccines')} / ${t('agreement').split(' ')[0]}</legend><div class="fgrid">
        <label class="f">${t('vStatus')}<select class="in" name="vstatus"><option value="ok" ${k.vaccine.status === 'ok' ? 'selected' : ''}>${t('vOk')}</option><option value="exempt" ${k.vaccine.status === 'exempt' ? 'selected' : ''}>${t('vExempt')}</option><option value="missing" ${k.vaccine.status === 'missing' ? 'selected' : ''}>${t('vMissing')}</option></select></label>
        <label class="f">${t('vExpires')}<input class="in" name="vexp" type="date" value="${esc(k.vaccine.expires)}"></label>
        <label class="f">${t('agreement')}<input class="in" name="agree" type="date" value="${esc(k.agreementSigned || '')}"></label></div></fieldset>
      <div class="row between"><div>${isNew ? '' : `<button type="button" class="btn" data-act="unenroll" data-v="${k.id}">${t('del')}</button>`}</div><button class="btn primary" type="submit">${t('save')}</button></div>
    </form>`;
    const dlg = $('#dlg'); dlg.showModal();
    const form = $('#kidform');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(form);
      k.first = f.get('first').trim(); k.last = f.get('last').trim(); k.dob = f.get('dob'); k.group = f.get('group');
      k.allergies = f.get('allergies').trim(); k.potty = !!f.get('potty'); k.notes = f.get('notes').trim(); k.plan = f.get('plan'); k.photoOk = !!f.get('photoOk'); k.allergens = f.getAll('alg'); k.schedule = { days: f.getAll('sday').map(Number), in: f.get('sin') || '08:00', out: f.get('sout') || '17:30' };
      k.pickups = [...form.querySelectorAll('[data-pick]')].map(r => ({ name: r.querySelector('[name=pn]').value.trim(), rel: r.querySelector('[name=pr]').value.trim(), phone: r.querySelector('[name=pp]').value.trim(), photo: (r.querySelector('[name=pph]') || {}).value || '' })).filter(p => p.name);
      k.emergency = { name: f.get('ename').trim(), phone: f.get('ephone').trim(), address: f.get('eaddr').trim() };
      k.outOfArea = { name: f.get('oname').trim(), phone: f.get('ophone').trim() };
      k.medicalPermission = !!f.get('medical');
      k.vaccine = { status: f.get('vstatus'), expires: f.get('vexp') };
      k.agreementSigned = f.get('agree') || null;
      let famRec = S.families.find(x => x.id === k.familyId);
      if (!famRec) { famRec = { id: LFC.uid(), lang }; S.families.push(famRec); k.familyId = famRec.id; }
      Object.assign(famRec, { name: f.get('fname').trim() || k.last, phone: f.get('fphone').trim(), email: f.get('femail').trim(), pin: (f.get('fpin') || '').replace(/\D/g, '').slice(0, 4) });
      if (!famRec.token) { famRec.token = LFC.token(); famRec.autopay = null; famRec.subsidy = { active: false, weekly: 0 }; }
      const i = S.kids.findIndex(x => x.id === k.id);
      if (i >= 0) S.kids[i] = k; else S.kids.push(k);
      persist(); dlg.close(); toast(t('saved')); render();
    });
  }

  /* ---------- kiosk ---------- */
  let pin = '', kFam = null, kSel = new Set(), adminLang = null, kMode = 'pin';
  function kioskRender(msg) {
    const el = $('#kiosk');
    if (!kFam) {
      el.innerHTML = `<button class="btn exit" data-act="kexit">${t('kExit')}</button>
        <h1>${t('kTitle')}</h1><p style="font-size:20px;margin:0">${msg ? esc(msg) : kMode === 'pin' ? t('kText') : kMode === 'owner' ? t('kOwner') : t('kCodeT')}</p>
        <div class="pin-dots" aria-label="PIN">${(kMode === 'code' ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3]).map(i => `<span class="${i < pin.length ? 'on' : ''}"></span>`).join('')}</div>
        <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(n => n === '' ? '<span></span>' : `<button data-act="key" data-v="${n}" aria-label="${n === '⌫' ? 'Borrar' : n}">${n}</button>`).join('')}</div>
        <button class="btn" style="background:transparent;color:#fff;border-color:#fff" data-act="kmode">${kMode === 'pin' ? t('kCode') : '← ' + t('kBack')}</button>
        <p style="opacity:.8;font-size:14px">${kMode === 'pin' ? t('kDemo') : kMode === 'owner' ? t('kOwnerDemo') : ''}</p>`;
    } else {
      const kids = activeKids().filter(k => k.familyId === kFam.id);
      el.innerHTML = `<button class="btn exit" data-act="kexit">${t('kExit')}</button>
        <h1>${esc(kFam.name)}</h1><p style="font-size:20px;margin:0">${msg ? esc(msg) : t('kWho')}</p>
        <div class="kid-tiles">${kids.map(k => `<button class="kid-tile" data-act="ksel" data-v="${k.id}" aria-pressed="${kSel.has(k.id)}">${esc(k.first)}<div style="font-size:15px;font-weight:700;color:#5E5A50">${isHere(k.id) ? t('checkOut') : t('checkIn')}</div></button>`).join('')}</div>
        <button class="btn" style="background:#fff;color:#2B2A26;border-color:#fff;font-size:20px;padding:14px 34px" data-act="kconfirm" ${kSel.size ? '' : 'disabled'}>${t('kConfirm')}</button>`;
    }
  }
  function kioskReset(msg) { pin = ''; kFam = null; kSel = new Set(); kMode = 'pin'; if (adminLang) lang = adminLang; kioskRender(msg); }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.menu-pop') && !e.target.closest('[data-act="rowmenu"]')) document.querySelectorAll('.menu-pop').forEach(m => m.remove());
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (LFCX.actions[b.dataset.act]) { LFCX.actions[b.dataset.act](ctx(), b.dataset.v, b, e); return; }
    const a = b.dataset.act, v = b.dataset.v;
    if (a === 'tab') { LFCX.closeSheet(); tab = v; history.replaceState(null, '', '#' + v); render(true); $('#view').focus({ preventScroll: true }); window.scrollTo(0, 0); }
    else if (a === 'lang') { lang = v; try { localStorage.setItem('lfc-admin-lang', v); } catch (x) { } render(); if (!$('#kiosk').hidden) kioskRender(); }
    else if (a === 'in') { checkIn(v, t('staffAction')); flashKid = v; render(); toast(t('checkedInT')); }
    else if (a === 'out') { checkOut(v, t('staffAction')); flashKid = v; render(); toast(t('checkedOutT')); }
    else if (a === 'kid') openKid(v);
    else if (a === 'addkid') openKid(null);
    else if (a === 'close') $('#dlg').close();
    else if (a === 'addpick') { const box = $('#picks'); const i = box.children.length; box.insertAdjacentHTML('beforeend', LFCX.pickRow(ctx(), { name: '', rel: '', phone: '' }, i)); }
    else if (a === 'unenroll') { const k = S.kids.find(x => x.id === v); if (k) { k.active = false; persist(); } $('#dlg').close(); render(); }
    else if (a === 'tokid') {
      const l = S.leads.find(x => x.id === v); if (!l) return;
      const parts = l.parent.split(' ');
      const fam = { id: LFC.uid(), name: l.parent, phone: /@/.test(l.contact) ? '' : l.contact, email: /@/.test(l.contact) ? l.contact : '', pin: String(Math.floor(1000 + Math.random() * 9000)), lang };
      S.families.push(fam);
      const k = { id: LFC.uid(), first: '?', last: parts.slice(1).join(' ') || parts[0], dob: LFC.iso(LFC.addDays(new Date(), -365 * 3)), group: 'ponies', familyId: fam.id, potty: /s[ií]|yes/i.test(l.potty), allergies: '', notes: '', active: true, medicalPermission: false,
        pickups: [{ name: l.parent, rel: '', phone: fam.phone }], emergency: { name: '', phone: '', address: '' }, outOfArea: { name: '', phone: '' }, vaccine: { status: 'missing', expires: '' }, agreementSigned: null };
      S.kids.push(k); l.kidId = k.id; persist(); toast(t('created')); tab = 'kids'; render(); openKid(k.id);
    }
    else if (a === 'print') window.print();
    else if (a === 'kmode') { kMode = kMode === 'pin' ? 'code' : 'pin'; pin = ''; kioskRender(); }
    else if (a === 'fam') openFamily(v);
    else if (a === 'note') openNote(v);
    else if (a === 'stmt') openStatement(v);
    else if (a === 'genweek') { LFC.chargeWeek(S, LFC.weekStart(new Date()), { autopay: true }); persist(); toast(t('genOk')); render(); }
    else if (a === 'chargelate') { const x = LFC.latePickups(S).find(y => y.rec.id === v); if (x) { const k = S.kids.find(y => y.id === x.rec.kidId); S.ledger.push({ id: LFC.uid(), familyId: k.familyId, kidId: k.id, date: todayStr(), type: 'late_pickup', amount: x.fee, desc: 'Recogida tarde ' + k.first + ' ' + x.rec.date + ' (' + x.mins + ' min)' }); x.rec.lateCharged = true; persist(); toast(t('charged')); render(); } }
    else if (a === 'latefee') { S.ledger.push({ id: LFC.uid(), familyId: v, date: todayStr(), type: 'late_payment', amount: S.settings.latePayFee, desc: 'Multa por pago tarde' }); persist(); toast(t('charged')); openFamily(v); render(); }
    else if (a === 'recpay') { const amt = Math.round(parseFloat($('#pay-amt').value) * 100) / 100; if (amt > 0) { const m = $('#pay-m').value; S.ledger.push({ id: LFC.uid(), familyId: v, date: todayStr(), type: 'payment', amount: -amt, method: m, desc: 'Pago registrado', fee: LFC.processingFee(amt, m) }); persist(); toast(t('saved')); openFamily(v); render(); } }
    else if (a === 'sendmsg') { const txt = $('#msg-t').value.trim(); if (txt) { S.messages.push({ id: LFC.uid(), familyId: v, from: 'staff', at: new Date().toISOString(), text: txt }); persist(); openFamily(v); } }
    else if (a === 'copylink') { (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => LFCX.copied(b, t('copied')), () => toast(v)); }
    else if (a === 'train') { const s = S.staff.find(x => x.id === v); s.training = Math.min(40, s.training + 1); persist(); render(); }
    else if (a === 'addstaff') { const n = prompt(t('name')); if (n) { S.staff.push({ id: LFC.uid(), name: n.trim(), role: 'caregiver', cpr: '', bg: '', training: 0, onDuty: false }); persist(); render(); } }
    else if (a === 'reset') { if (confirm(t('resetQ'))) { LFC.reset(); S = LFC.load(); render(); } }
    else if (a === 'kiosk') { adminLang = lang; $('#kiosk').hidden = false; LFCX.inert(true); kioskReset(); }
    else if (a === 'kexit') { kMode = 'owner'; pin = ''; kFam = null; kioskRender(); }
    else if (a === 'key') {
      const need = kMode === 'code' ? 6 : 4;
      if (v === '⌫') pin = pin.slice(0, -1); else if (pin.length < need) pin += v;
      if (kMode === 'owner' && pin.length === 4) {
        if (pin === (S.settings.ownerPin || '0000')) { if (adminLang) lang = adminLang; $('#kiosk').hidden = true; LFCX.inert(false); kMode = 'pin'; pin = ''; render(); }
        else { kMode = 'owner'; pin = ''; kioskRender(t('kWrong')); }
        return;
      }
      if (kMode === 'code' && pin.length === 6) {
        const n = todayNotices().find(x => x.type === 'pickup' && x.code === pin && !x.used);
        if (n && isHere(n.kidId)) { checkOut(n.kidId, n.who + ' (' + t('code') + ')'); n.used = true; persist(); const k = S.kids.find(x => x.id === n.kidId); kioskReset(); kioskRender(t('kCodeOk') + ': ' + k.first + ' ✓'); setTimeout(() => kioskReset(), 2500); }
        else kioskReset(t('kCodeBad'));
        return;
      }
      if (kMode === 'pin' && pin.length === 4) {
        const f = S.families.find(x => x.pin === pin);
        if (f) { kFam = f; pin = ''; kSel = new Set(); if (f.lang) { lang = f.lang; } kioskRender(); }
        else { kioskReset(t('kWrong')); }
      } else kioskRender();
    }
    else if (a === 'ksel') { kSel.has(v) ? kSel.delete(v) : kSel.add(v); kioskRender(); }
    else if (a === 'kconfirm') {
      let inN = 0, outN = 0;
      kSel.forEach(id => { const k = S.kids.find(x => x.id === id); const who = (k.pickups[0] && k.pickups[0].name) || kFam.name; if (isHere(id)) { checkOut(id, who + ' (PIN)'); outN++; } else { checkIn(id, who + ' (PIN)'); inN++; } });
      const msg = [inN ? t('kDoneIn') : '', outN ? t('kDoneOut') : ''].filter(Boolean).join(' · ') + ' ✓';
      kioskRender(msg); setTimeout(() => kioskReset(), 2500);
    }
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset && LFCX.changes[el.dataset.act]) { LFCX.changes[el.dataset.act](ctx(), el.dataset.v, el); return; }
    if (el.dataset.act === 'stage') { const l = S.leads.find(x => x.id === el.dataset.v); l.stage = el.value; persist(); render(); }
    else if (el.dataset.act === 'duty') { const s = S.staff.find(x => x.id === el.dataset.v); s.onDuty = el.checked; persist(); render(); }
    else if (el.dataset.act === 'leadnote') { const l = S.leads.find(x => x.id === el.dataset.v); l.notes = el.value; persist(); toast(t('saved')); }
    else if (el.dataset.act === 'setnum') { const path = el.dataset.v.split('.'); let o = S.settings; while (path.length > 1) o = o[path.shift()]; o[path[0]] = Math.max(0, parseFloat(el.value) || 0); persist(); toast(t('saved')); }
    else if (el.dataset.act === 'settxt') { S.settings[el.dataset.v] = el.value; persist(); toast(t('saved')); }
    else if (el.dataset.act === 'famauto') { const f = S.families.find(x => x.id === el.dataset.v); f.autopay = el.value || null; persist(); toast(t('saved')); render(); }
    else if (el.dataset.act === 'famsub') { const f = S.families.find(x => x.id === el.dataset.v); const w = Math.max(0, parseFloat(el.value) || 0); f.subsidy = { active: w > 0, weekly: w }; persist(); toast(t('saved')); render(); }
    else if (el.id === 'cap') { S.settings.capacity = Math.max(1, Math.min(16, parseInt(el.value, 10) || 8)); persist(); render(); }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'kid-q') { kidFilter = e.target.value; const pos = e.target.selectionStart; render(); const q = $('#kid-q'); q.focus(); q.setSelectionRange(pos, pos); }
  });

  document.addEventListener('keydown', (e) => {
    if ($('#kiosk').hidden || kFam) return;
    if (/^[0-9]$/.test(e.key)) { const b = document.querySelector(`#kiosk [data-act="key"][data-v="${e.key}"]`); if (b) b.click(); }
    else if (e.key === 'Backspace') { const b = document.querySelector('#kiosk [data-act="key"][data-v="⌫"]'); if (b) b.click(); }
  });
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h && h !== tab) { tab = h; render(true); } });
  window.addEventListener('storage', (e) => { if (e.key === 'lfc-admin-v1' && !$('#dlg').open && $('#kiosk').hidden) { S = LFC.load(); render(); } });
  render();
})();
