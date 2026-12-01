/* Little Farm Childcare admin (demo). Vanilla JS, bilingual ES/EN. */
(function () {
  let S = LFC.load();
  let lang = 'es';
  try { lang = localStorage.getItem('lfc-admin-lang') || ((navigator.language || '').startsWith('en') ? 'en' : 'es'); } catch (e) { }
  let tab = 'today';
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
      groups: { lambs: 'Little Lambs', ponies: 'Little Ponies', farmhands: 'Little Farmhands' }, website: 'Ver website'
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
      groups: { lambs: 'Little Lambs', ponies: 'Little Ponies', farmhands: 'Little Farmhands' }, website: 'View website'
    }
  };
  const t = (k) => T[lang][k];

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
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200); }

  const activeKids = () => S.kids.filter(k => k.active);
  const todayRec = (kidId) => S.attendance.filter(a => a.kidId === kidId && a.date === todayStr()).slice(-1)[0];
  const isHere = (kidId) => { const r = todayRec(kidId); return !!(r && r.in && !r.out); };

  function checkIn(kidId, by) { S.attendance.push({ id: LFC.uid(), kidId, date: todayStr(), in: new Date().toISOString(), inBy: by, out: null, outBy: null }); persist(); }
  function checkOut(kidId, by) { const r = todayRec(kidId); if (r && !r.out) { r.out = new Date().toISOString(); r.outBy = by; persist(); } }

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
    const n = S.leads.filter(l => l.stage === 'new').length;
    if (n) out.push({ lvl: 'warn', txt: n + ' ' + t('newLeads'), tab: 'enroll' });
    return out;
  }

  /* ---------- chrome ---------- */
  function renderChrome() {
    document.documentElement.lang = lang;
    $('#demo-bar').textContent = t('demo');
    $('#t-admin').textContent = t('admin');
    $('#kiosk-open').textContent = t('kiosk');
    document.querySelectorAll('[data-act="lang"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === lang)));
    const newLeads = S.leads.filter(l => l.stage === 'new').length;
    const tabs = [['today', t('today')], ['kids', t('kids')], ['enroll', t('enroll'), newLeads], ['inspect', t('inspect')], ['staff', t('staff')]];
    $('#tabs').innerHTML = tabs.map(([id, label, b]) => `<button data-act="tab" data-v="${id}" ${tab === id ? 'aria-current="page"' : ''}>${esc(label)}${b ? ` <span class="badge">${b}</span>` : ''}</button>`).join('');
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
    <div class="grid">
      <div class="card kpi"><div class="big">${here}<span class="muted" style="font-size:20px"> / ${S.settings.capacity}</span></div><div class="lbl">${t('hereNow')} · ${S.settings.capacity} ${t('capacity')}</div></div>
      <div class="card kpi"><div class="big">${duty}</div><div class="lbl">${t('onDuty')}</div>
        <div style="margin-top:8px"><span class="pill ${ratioOk ? 'ok' : 'bad'}">${ratioOk ? t('ratioOk') : t('ratioBad')}</span></div>
        <div class="muted" style="font-size:13px;margin-top:6px">${t('ratioRule')}</div></div>
      <div class="card kpi"><div class="big">${came}</div><div class="lbl">${t('checkedToday')}</div></div>
    </div>
    <h2 class="sec">${t('alerts')}</h2>
    <div class="list">${al.length ? al.map(a => `<div class="alert ${a.lvl === 'bad' ? 'bad' : ''}"><span aria-hidden="true">${a.lvl === 'bad' ? '●' : '▲'}</span><div style="flex:1">${esc(a.txt)}</div>${a.kid ? `<button class="btn small" data-act="kid" data-v="${a.kid}">${t('open')}</button>` : `<button class="btn small" data-act="tab" data-v="${a.tab}">${t('open')}</button>`}</div>`).join('') : `<div class="empty">${t('noAlerts')}</div>`}</div>
    <h2 class="sec">${t('roster')}</h2>
    <div class="list">${kids.map(k => {
      const r = todayRec(k.id); const h = isHere(k.id);
      const status = h ? `<span class="pill ok">${t('hereSince')} ${fmtTime(r.in)}</span>` : (r && r.out ? `<span class="pill neutral">${t('leftAt')} ${fmtTime(r.out)}</span>` : `<span class="pill neutral">${t('notHere')}</span>`);
      return `<div class="item"><div class="who"><div class="avatar" style="background:${tint[k.group]}">${esc(k.first[0])}</div><div><b>${esc(kidName(k))}</b><div class="muted" style="font-size:14px">${esc(T[lang].groups[k.group])} · ${ageOf(k.dob)} ${t('age')}${k.allergies ? ' · <b class="bad">' + esc(k.allergies) + '</b>' : ''}</div></div></div>
        <div class="row">${status}${h ? `<button class="btn small" data-act="out" data-v="${k.id}">${t('checkOut')}</button>` : `<button class="btn small green" data-act="in" data-v="${k.id}">${t('checkIn')}</button>`}</div></div>`;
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

  function render() {
    renderChrome();
    const v = { today: viewToday, kids: viewKids, enroll: viewEnroll, inspect: viewInspect, staff: viewStaff }[tab];
    $('#view').innerHTML = v();
  }

  /* ---------- child profile dialog ---------- */
  function openKid(id) {
    const isNew = !id;
    const k = isNew ? { id: LFC.uid(), first: '', last: '', dob: '', group: 'ponies', familyId: '', potty: true, allergies: '', notes: '', active: true, medicalPermission: false,
      pickups: [{ name: '', rel: '', phone: '' }], emergency: { name: '', phone: '', address: '' }, outOfArea: { name: '', phone: '' }, vaccine: { status: 'missing', expires: '' }, agreementSigned: null }
      : JSON.parse(JSON.stringify(S.kids.find(x => x.id === id)));
    const fam = S.families.find(f => f.id === k.familyId) || { name: '', phone: '', email: '', pin: String(Math.floor(1000 + Math.random() * 9000)) };
    const pickupRow = (p, i) => `<div class="fgrid" data-pick="${i}"><label class="f">${t('name')}<input class="in" name="pn" value="${esc(p.name)}"></label><label class="f">${t('rel')}<input class="in" name="pr" value="${esc(p.rel)}"></label><label class="f">${t('phone')}<input class="in" name="pp" type="tel" value="${esc(p.phone)}"></label></div>`;
    $('#dlg-body').innerHTML = `<form id="kidform" method="dialog">
      <div class="row between" style="margin-bottom:12px"><h2>${t('profile')}</h2><button type="button" class="btn small" data-act="close">${t('cancel')}</button></div>
      <fieldset><legend>${t('child')}</legend><div class="fgrid">
        <label class="f">${t('first')}<input class="in" name="first" required value="${esc(k.first)}"></label>
        <label class="f">${t('last')}<input class="in" name="last" required value="${esc(k.last)}"></label>
        <label class="f">${t('dob')}<input class="in" name="dob" type="date" required value="${esc(k.dob)}"></label>
        <label class="f">${t('group')}<select class="in" name="group">${Object.keys(T[lang].groups).map(g => `<option value="${g}" ${g === k.group ? 'selected' : ''}>${T[lang].groups[g]}</option>`).join('')}</select></label>
        <label class="f">${t('allergies')}<input class="in" name="allergies" value="${esc(k.allergies)}"></label>
        <label class="row" style="gap:8px;font-weight:700;margin-top:20px"><input type="checkbox" name="potty" ${k.potty ? 'checked' : ''} style="width:22px;height:22px"> ${t('potty')}</label>
      </div><label class="f" style="margin-top:10px">${t('notes')}<textarea class="in" name="notes">${esc(k.notes)}</textarea></label></fieldset>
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
      k.allergies = f.get('allergies').trim(); k.potty = !!f.get('potty'); k.notes = f.get('notes').trim();
      k.pickups = [...form.querySelectorAll('[data-pick]')].map(r => ({ name: r.querySelector('[name=pn]').value.trim(), rel: r.querySelector('[name=pr]').value.trim(), phone: r.querySelector('[name=pp]').value.trim() })).filter(p => p.name);
      k.emergency = { name: f.get('ename').trim(), phone: f.get('ephone').trim(), address: f.get('eaddr').trim() };
      k.outOfArea = { name: f.get('oname').trim(), phone: f.get('ophone').trim() };
      k.medicalPermission = !!f.get('medical');
      k.vaccine = { status: f.get('vstatus'), expires: f.get('vexp') };
      k.agreementSigned = f.get('agree') || null;
      let famRec = S.families.find(x => x.id === k.familyId);
      if (!famRec) { famRec = { id: LFC.uid(), lang }; S.families.push(famRec); k.familyId = famRec.id; }
      Object.assign(famRec, { name: f.get('fname').trim() || k.last, phone: f.get('fphone').trim(), email: f.get('femail').trim(), pin: (f.get('fpin') || '').replace(/\D/g, '').slice(0, 4) });
      const i = S.kids.findIndex(x => x.id === k.id);
      if (i >= 0) S.kids[i] = k; else S.kids.push(k);
      persist(); dlg.close(); toast(t('saved')); render();
    });
  }

  /* ---------- kiosk ---------- */
  let pin = '', kFam = null, kSel = new Set(), adminLang = null;
  function kioskRender(msg) {
    const el = $('#kiosk');
    if (!kFam) {
      el.innerHTML = `<button class="btn exit" data-act="kexit">${t('kExit')}</button>
        <h1>${t('kTitle')}</h1><p style="font-size:20px;margin:0">${msg ? esc(msg) : t('kText')}</p>
        <div class="pin-dots" aria-label="PIN">${[0, 1, 2, 3].map(i => `<span class="${i < pin.length ? 'on' : ''}"></span>`).join('')}</div>
        <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(n => n === '' ? '<span></span>' : `<button data-act="key" data-v="${n}" aria-label="${n === '⌫' ? 'Borrar' : n}">${n}</button>`).join('')}</div>
        <p style="opacity:.8;font-size:14px">${t('kDemo')}</p>`;
    } else {
      const kids = activeKids().filter(k => k.familyId === kFam.id);
      el.innerHTML = `<button class="btn exit" data-act="kexit">${t('kExit')}</button>
        <h1>${esc(kFam.name)}</h1><p style="font-size:20px;margin:0">${msg ? esc(msg) : t('kWho')}</p>
        <div class="kid-tiles">${kids.map(k => `<button class="kid-tile" data-act="ksel" data-v="${k.id}" aria-pressed="${kSel.has(k.id)}">${esc(k.first)}<div style="font-size:15px;font-weight:700;color:#5E5A50">${isHere(k.id) ? t('checkOut') : t('checkIn')}</div></button>`).join('')}</div>
        <button class="btn" style="background:#fff;color:#2B2A26;border-color:#fff;font-size:20px;padding:14px 34px" data-act="kconfirm" ${kSel.size ? '' : 'disabled'}>${t('kConfirm')}</button>`;
    }
  }
  function kioskReset(msg) { pin = ''; kFam = null; kSel = new Set(); if (adminLang) lang = adminLang; kioskRender(msg); }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act, v = b.dataset.v;
    if (a === 'tab') { tab = v; render(); $('#view').focus(); window.scrollTo(0, 0); }
    else if (a === 'lang') { lang = v; try { localStorage.setItem('lfc-admin-lang', v); } catch (x) { } render(); if (!$('#kiosk').hidden) kioskRender(); }
    else if (a === 'in') { checkIn(v, t('staffAction')); render(); }
    else if (a === 'out') { checkOut(v, t('staffAction')); render(); }
    else if (a === 'kid') openKid(v);
    else if (a === 'addkid') openKid(null);
    else if (a === 'close') $('#dlg').close();
    else if (a === 'addpick') { const box = $('#picks'); const i = box.children.length; box.insertAdjacentHTML('beforeend', `<div class="fgrid" data-pick="${i}"><label class="f">${t('name')}<input class="in" name="pn"></label><label class="f">${t('rel')}<input class="in" name="pr"></label><label class="f">${t('phone')}<input class="in" name="pp" type="tel"></label></div>`); }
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
    else if (a === 'train') { const s = S.staff.find(x => x.id === v); s.training = Math.min(40, s.training + 1); persist(); render(); }
    else if (a === 'addstaff') { const n = prompt(t('name')); if (n) { S.staff.push({ id: LFC.uid(), name: n.trim(), role: 'caregiver', cpr: '', bg: '', training: 0, onDuty: false }); persist(); render(); } }
    else if (a === 'reset') { if (confirm(t('resetQ'))) { LFC.reset(); S = LFC.load(); render(); } }
    else if (a === 'kiosk') { adminLang = lang; $('#kiosk').hidden = false; kioskReset(); }
    else if (a === 'kexit') { if (adminLang) lang = adminLang; $('#kiosk').hidden = true; render(); }
    else if (a === 'key') {
      if (v === '⌫') pin = pin.slice(0, -1); else if (pin.length < 4) pin += v;
      if (pin.length === 4) {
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
    if (el.dataset.act === 'stage') { const l = S.leads.find(x => x.id === el.dataset.v); l.stage = el.value; persist(); render(); }
    else if (el.dataset.act === 'duty') { const s = S.staff.find(x => x.id === el.dataset.v); s.onDuty = el.checked; persist(); render(); }
    else if (el.dataset.act === 'leadnote') { const l = S.leads.find(x => x.id === el.dataset.v); l.notes = el.value; persist(); toast(t('saved')); }
    else if (el.id === 'cap') { S.settings.capacity = Math.max(1, Math.min(16, parseInt(el.value, 10) || 8)); persist(); render(); }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'kid-q') { kidFilter = e.target.value; const pos = e.target.selectionStart; render(); const q = $('#kid-q'); q.focus(); q.setSelectionRange(pos, pos); }
  });

  render();
})();
