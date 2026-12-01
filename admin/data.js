/* Little Farm Childcare admin: demo data store (browser only, no server). */
(function () {
  const KEY = 'lfc-admin-v1';
  const LEADS_KEY = 'lfc-leads'; // written by the public website form (demo)

  function iso(d) { return d.toISOString().slice(0, 10); }
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function at(dateStr, hh, mm) { return dateStr + 'T' + String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ':00'; }
  function uid() { return Math.random().toString(36).slice(2, 10); }

  function seed() {
    const today = new Date();
    const y = today.getFullYear();
    const families = [
      { id: 'f1', name: 'Familia García (ejemplo)', phone: '801-555-0101', email: 'garcia@example.com', pin: '1234', lang: 'es' },
      { id: 'f2', name: 'Smith Family (example)', phone: '801-555-0102', email: 'smith@example.com', pin: '2468', lang: 'en' },
      { id: 'f3', name: 'Familia López (ejemplo)', phone: '801-555-0103', email: 'lopez@example.com', pin: '1357', lang: 'es' },
      { id: 'f4', name: 'Johnson Family (example)', phone: '801-555-0104', email: 'johnson@example.com', pin: '9999', lang: 'en' }
    ];
    const kid = (o) => Object.assign({
      id: uid(), potty: true, allergies: '', notes: '', active: true, medicalPermission: true,
      pickups: [], emergency: { name: '', phone: '', address: '' }, outOfArea: { name: '', phone: '' },
      vaccine: { status: 'ok', expires: iso(addDays(today, 200)) }, agreementSigned: iso(addDays(today, -90))
    }, o);
    const kids = [
      kid({ id: 'k1', first: 'Sofía', last: 'García (ejemplo)', dob: (y - 3) + '-04-12', group: 'ponies', familyId: 'f1', allergies: 'Cacahuate / Peanuts',
        pickups: [{ name: 'Ana García', rel: 'Mamá', phone: '801-555-0101' }, { name: 'Luis García', rel: 'Papá', phone: '801-555-0111' }, { name: 'Rosa Pérez', rel: 'Abuela', phone: '801-555-0121' }],
        emergency: { name: 'Rosa Pérez', phone: '801-555-0121', address: 'West Jordan, UT' }, outOfArea: { name: 'Carmen Ruiz', phone: '702-555-0131' } }),
      kid({ id: 'k2', first: 'Mateo', last: 'García (ejemplo)', dob: (y - 2) + '-09-02', group: 'lambs', familyId: 'f1',
        pickups: [{ name: 'Ana García', rel: 'Mamá', phone: '801-555-0101' }], emergency: { name: 'Rosa Pérez', phone: '801-555-0121', address: 'West Jordan, UT' },
        vaccine: { status: 'ok', expires: iso(addDays(today, 18)) } }),
      kid({ id: 'k3', first: 'Olivia', last: 'Smith (example)', dob: (y - 4) + '-01-20', group: 'ponies', familyId: 'f2',
        pickups: [{ name: 'Emily Smith', rel: 'Mom', phone: '801-555-0102' }], emergency: { name: 'Jake Smith', phone: '801-555-0112', address: 'South Jordan, UT' } }),
      kid({ id: 'k4', first: 'Noah', last: 'Smith (example)', dob: (y - 7) + '-06-30', group: 'farmhands', familyId: 'f2',
        pickups: [{ name: 'Emily Smith', rel: 'Mom', phone: '801-555-0102' }], emergency: { name: 'Jake Smith', phone: '801-555-0112', address: 'South Jordan, UT' } }),
      kid({ id: 'k5', first: 'Valentina', last: 'López (ejemplo)', dob: (y - 3) + '-11-08', group: 'lambs', familyId: 'f3', allergies: 'Lácteos / Dairy',
        pickups: [{ name: 'María López', rel: 'Mamá', phone: '801-555-0103' }], emergency: { name: '', phone: '', address: '' },
        vaccine: { status: 'missing', expires: '' }, agreementSigned: null }),
      kid({ id: 'k6', first: 'Liam', last: 'Johnson (example)', dob: (y - 5) + '-02-14', group: 'ponies', familyId: 'f4',
        pickups: [{ name: 'Sarah Johnson', rel: 'Mom', phone: '801-555-0104' }], emergency: { name: 'Tom Johnson', phone: '801-555-0114', address: 'Riverton, UT' } })
    ];
    const staff = [
      { id: 's1', name: 'Directora (ejemplo)', role: 'director', cpr: iso(addDays(today, 300)), bg: iso(addDays(today, -200)), training: 14, onDuty: true },
      { id: 's2', name: 'Asistente (ejemplo)', role: 'caregiver', cpr: iso(addDays(today, 21)), bg: iso(addDays(today, -60)), training: 6, onDuty: false }
    ];
    // 6 weeks of past attendance on weekdays
    const attendance = [];
    for (let i = 42; i >= 1; i--) {
      const d = addDays(today, -i); const wd = d.getDay();
      if (wd === 0 || wd === 6) continue;
      const ds = iso(d);
      kids.forEach((k, j) => {
        if ((i + j) % 9 === 0) return; // some absences
        const fam = families.find(f => f.id === k.familyId);
        const p = k.pickups[0] ? k.pickups[0].name : fam.name;
        const school = k.group === 'farmhands';
        attendance.push({ id: uid(), kidId: k.id, date: ds,
          in: at(ds, school ? 15 : 8, school ? 20 : (j * 7) % 40), inBy: p + ' (PIN)',
          out: at(ds, 17, 5 + (j * 11) % 50), outBy: p + ' (PIN)' });
      });
    }
    const leads = [
      { id: uid(), parent: 'Daniela Torres (ejemplo)', contact: '801-555-0199', age: '3 a 5 años', potty: 'Sí', start: iso(addDays(today, 30)), stage: 'new', created: new Date().toISOString(), notes: '' },
      { id: uid(), parent: 'Megan Clark (example)', contact: 'megan@example.com', age: '5 to 12 years', potty: 'Yes', start: iso(addDays(today, 14)), stage: 'tour', created: addDays(today, -3).toISOString(), notes: 'Tour jueves 10am' }
    ];
    return { v: 1, settings: { capacity: 8, ratio: 8 }, families, kids, staff, attendance, leads };
  }

  /* ---------- billing and family features (added in v2 of the demo) ---------- */
  function weekStart(d) { const x = new Date(d); const wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return iso(x); }
  function token() { const c = 'abcdefghjkmnpqrstuvwxyz23456789'; const a = new Uint32Array(26); crypto.getRandomValues(a); let t = ''; for (let i = 0; i < 26; i++) t += c[a[i] % c.length]; return t; }

  function moneyDefaults() {
    return { rates: { full: 250, part: 160, school: 120 }, siblingPct: 10, registrationFee: 75,
      latePayFee: 15, graceDays: 3, closeTime: '18:00', latePickupGrace: 5, latePickupPerMin: 1,
      passCardFee: true, providerName: 'Little Farm Childcare', providerAddress: '7164 W Hikers Pass Dr, West Jordan, UT 84081', ein: 'XX-XXXXXXX', payLink: '' };
  }
  function kioskDefaults() {
    return { qr: true, pinLen: 4, health: true, notify: true, requireId: true, askPickup: true, lockTries: 5, lockSecs: 60,
      questions: [
        { id: 'q1', es: '¿Tuvo fiebre en las últimas 24 horas?', en: 'Fever in the last 24 hours?', flag: true },
        { id: 'q2', es: '¿Tomó medicina hoy?', en: 'Any medicine today?', flag: true },
        { id: 'q3', es: '¿Vómito o diarrea en las últimas 24 horas?', en: 'Vomiting or diarrhea in the last 24 hours?', flag: true },
        { id: 'q4', es: '¿Durmió mal anoche?', en: 'Slept poorly last night?', flag: false }
      ] };
  }
  // A real center starts empty (no sample children, money or notes).
  function blank() {
    const M = () => ({ name: '', allergens: [], alt: '' });
    const menu = {}; [1, 2, 3, 4, 5].forEach(d => { menu[d] = { breakfast: M(), lunch: M(), snack: M() }; });
    const settings = Object.assign(moneyDefaults(), { capacity: 8, ratio: 8, ownerPin: '', kiosk: kioskDefaults() });
    return migrate({ v: 1, billing: true, v3: true, v4: true, v5: true, settings, families: [], kids: [], staff: [], attendance: [], leads: [],
      ledger: [], billedWeeks: [], reports: [], messages: [], notices: [], incidents: [], drills: [], menu, words: {}, journal: [], expenses: [], notifs: [] });
  }
  // fields added after v5 (medicines, calendar, learning portfolio, agreements)
  function migrate(s) {
    ['meds', 'medLog', 'events', 'progress', 'agreements'].forEach(k => { if (!Array.isArray(s[k])) s[k] = []; });
    s.settings = s.settings || {}; if (s.settings.payLink === undefined) s.settings.payLink = '';
    return s;
  }

  function upgrade(s) {
    if (s.billing) return s;
    const today = new Date();
    s.settings = Object.assign(moneyDefaults(), s.settings);
    const plan = { k1: 'full', k2: 'full', k3: 'full', k4: 'school', k5: 'part', k6: 'full' };
    s.kids.forEach(k => { if (!k.plan) k.plan = plan[k.id] || (k.group === 'farmhands' ? 'school' : 'full'); if (k.photoOk === undefined) k.photoOk = k.id !== 'k6'; });
    const auto = { f1: 'ach', f2: 'card', f3: null, f4: 'ach' };
    const demoTok = { f1: 'demo-garcia-7Hk2pQ9x', f2: 'demo-smith-4Rm8vT2c', f3: 'demo-lopez-9Wn3bY6d', f4: 'demo-johnson-2Js5gL8f' };
    s.families.forEach(f => {
      if (!f.token) f.token = demoTok[f.id] || token();
      if (f.autopay === undefined) f.autopay = auto[f.id] !== undefined ? auto[f.id] : null;
      if (!f.subsidy) f.subsidy = f.id === 'f3' ? { active: true, weekly: 110 } : { active: false, weekly: 0 };
    });
    s.ledger = []; s.billedWeeks = []; s.reports = []; s.messages = []; s.notices = []; s.incidents = [];
    // four past weeks of tuition, most paid, López behind
    for (let w = 4; w >= 1; w--) {
      const wk = weekStart(addDays(today, -7 * w));
      chargeWeek(s, wk, { autopay: false });
      s.families.forEach(f => {
        const due = balanceOf(s, f.id, wk);
        if (due <= 0) return;
        if (f.id === 'f3' && w <= 2) return; // unpaid for the last two weeks
        s.ledger.push({ id: uid(), familyId: f.id, date: iso(addDays(new Date(wk + 'T12:00:00'), f.autopay ? 0 : 2)), type: 'payment', amount: -due, method: f.autopay || 'cash', desc: f.autopay ? 'Autopay' : 'Pago en persona' });
      });
    }
    s.families.forEach(f => s.ledger.push({ id: uid(), familyId: f.id, date: iso(addDays(today, -40)), type: 'registration', amount: s.settings.registrationFee, desc: 'Inscripción' },
      { id: uid(), familyId: f.id, date: iso(addDays(today, -40)), type: 'payment', amount: -s.settings.registrationFee, method: 'card', desc: 'Inscripción' }));
    // one late pickup last week for the Johnson family, not charged yet
    const lp = s.attendance.filter(a => a.kidId === 'k6' && a.date < weekStart(today)).slice(-1)[0];
    if (lp) lp.out = lp.date + 'T18:14:00';
    // daily notes for today and yesterday
    const ds = iso(today), y = iso(addDays(today, -1));
    const note = (kidId, date, hh, type, text, photo) => s.reports.push({ id: uid(), kidId, date, at: date + 'T' + hh + ':00', type, text, photo: photo || null });
    [ds, y].forEach(d => {
      note('k1', d, '08:40', 'meal', 'Desayunó todo: avena y fruta / Ate all her breakfast: oatmeal and fruit');
      note('k1', d, '10:45', 'photo', 'Plantando semillas en el huerto / Planting seeds in the garden', 'garden');
      note('k1', d, '12:35', 'nap', 'Durmió 1 h 30 min / Slept 1 h 30 min');
      note('k2', d, '09:10', 'potty', 'Fue al baño solito / Used the potty on his own');
      note('k2', d, '11:50', 'meal', 'Comió la mitad del almuerzo / Ate half of lunch');
      note('k3', d, '10:15', 'note', 'Contó hasta 20 en inglés y español / Counted to 20 in English and Spanish');
      note('k5', d, '11:00', 'mood', 'Muy contenta con los animales / Very happy with the animals', 'animals');
    });
    s.messages.push({ id: uid(), familyId: 'f1', from: 'staff', at: addDays(today, -1).toISOString(), text: 'Sofía necesita ropa extra mañana. / Sofía needs extra clothes tomorrow.' },
      { id: uid(), familyId: 'f1', from: 'parent', at: addDays(today, -1).toISOString(), text: '¡Gracias! La mando mañana.' });
    s.incidents.push({ id: uid(), kidId: 'k2', date: iso(addDays(today, -2)), text: 'Se cayó en el patio y se raspó la rodilla. Se limpió y se puso curita. / Fell in the yard and scraped his knee. Cleaned and bandaged.', signedBy: null, signedAt: null });
    s.billing = true;
    return s;
  }

  // ledger lines are shown in the reader's language (stored text may be Spanish)
  function descOf(s, e, lang) {
    const en = lang === 'en'; const k = e.kidId ? s.kids.find(x => x.id === e.kidId) : null;
    const disc = (String(e.desc || '').match(/-\$[\d.]+/) || [])[0];
    const mins = (String(e.desc || '').match(/\((\d+) min\)/) || [])[1];
    const day = (String(e.desc || '').match(/\d{4}-\d{2}-\d{2}/) || [])[0];
    switch (e.type) {
      case 'tuition': return (en ? 'Tuition ' : 'Colegiatura ') + (k ? k.first : '') + (disc ? (en ? ' (sibling discount ' : ' (desc. hermanos ') + disc + ')' : '');
      case 'subsidy': return en ? 'DWS subsidy (paid directly)' : 'Subsidio DWS (pago directo)';
      case 'registration': return en ? 'Registration' : 'Inscripción';
      case 'late_pickup': return (en ? 'Late pickup ' : 'Recogida tarde ') + (k ? k.first : '') + (day ? ' ' + day : '') + (mins ? ' (' + mins + ' min)' : '');
      case 'late_payment': return en ? 'Late payment fee' : 'Multa por pago tarde';
      case 'payment': {
        const d = String(e.desc || '');
        if (/Autopay/.test(d)) return 'Autopay';
        if (/Inscrip/.test(d)) return en ? 'Registration payment' : 'Pago de inscripción';
        if (/l[ií]nea|Online/i.test(d)) return en ? 'Online payment' : 'Pago en línea';
        if (/persona/.test(d)) return en ? 'In-person payment' : 'Pago en persona';
        return en ? 'Payment recorded' : 'Pago registrado';
      }
      default: return e.desc || '';
    }
  }
  function familyKids(s, famId) { return s.kids.filter(k => k.active && k.familyId === famId); }
  function balanceOf(s, famId, upToDate) { return s.ledger.filter(e => e.familyId === famId && (!upToDate || e.date <= addDays(new Date(upToDate + 'T12:00:00'), 6).toISOString().slice(0, 10))).reduce((a, e) => a + e.amount, 0); }
  function weekCharges(s, famId) {
    const kids = familyKids(s, famId).slice().sort((a, b) => s.settings.rates[b.plan] - s.settings.rates[a.plan]);
    return kids.map((k, i) => { const base = s.settings.rates[k.plan] || 0; const disc = i > 0 ? Math.round(base * s.settings.siblingPct) / 100 : 0; return { kid: k, base, disc, total: base - disc }; });
  }
  function chargeWeek(s, wk, opt) {
    opt = opt || {};
    if (s.billedWeeks.includes(wk)) return 0;
    let n = 0;
    s.families.forEach(f => {
      const lines = weekCharges(s, f.id); if (!lines.length) return;
      lines.forEach(l => {
        s.ledger.push({ id: uid(), familyId: f.id, kidId: l.kid.id, date: wk, type: 'tuition', amount: l.total, desc: 'Colegiatura ' + l.kid.first + (l.disc ? ' (desc. hermanos -$' + l.disc + ')' : ''), week: wk });
        n++;
      });
      if (f.subsidy && f.subsidy.active && f.subsidy.weekly) s.ledger.push({ id: uid(), familyId: f.id, date: wk, type: 'subsidy', amount: -f.subsidy.weekly, desc: 'Subsidio DWS (pago directo)', week: wk });
      if (opt.autopay && f.autopay) {
        const due = balanceOf(s, f.id);
        if (due > 0) s.ledger.push({ id: uid(), familyId: f.id, date: iso(new Date()), type: 'payment', amount: -due, method: f.autopay, desc: 'Autopay', fee: processingFee(due, f.autopay) });
      }
    });
    s.billedWeeks.push(wk);
    return n;
  }
  function processingFee(amount, method) {
    if (method === 'ach') return Math.min(5, Math.round(amount * 0.8) / 100);
    if (method === 'card') return Math.round((amount * 0.029 + 0.30) * 100) / 100;
    return 0;
  }
  function latePickups(s) {
    const [h, m] = s.settings.closeTime.split(':').map(Number);
    return s.attendance.filter(a => a.out && !a.lateCharged).map(a => {
      const o = new Date(a.out); const close = new Date(a.date + 'T' + s.settings.closeTime + ':00');
      const mins = Math.round((o - close) / 60000);
      return { rec: a, mins, fee: mins > s.settings.latePickupGrace ? mins * s.settings.latePickupPerMin : 0 };
    }).filter(x => x.fee > 0);
  }
  function overdue(s, famId) {
    const bal = balanceOf(s, famId); if (bal <= 0) return null;
    // oldest charge that is still not covered
    const charges = s.ledger.filter(e => e.familyId === famId && e.amount > 0).sort((a, b) => a.date.localeCompare(b.date));
    let paid = -s.ledger.filter(e => e.familyId === famId && e.amount < 0).reduce((a, e) => a + e.amount, 0);
    for (const c of charges) { if (paid >= c.amount) { paid -= c.amount; continue; }
      const days = Math.round((new Date(iso(new Date()) + 'T12:00:00') - new Date(c.date + 'T12:00:00')) / 86400000);
      return { since: c.date, days, late: days > s.settings.graceDays }; }
    return null;
  }


  /* ---------- v3: safety, schedules, menu, journal, waitlist, business ---------- */
  const ALLERGENS = ['peanut', 'treenut', 'dairy', 'egg', 'gluten', 'soy', 'fish', 'shellfish', 'sesame'];
  function upgrade3(s) {
    if (s.v3) return s;
    const today = new Date();
    const sched = { k1: ['08:00', '17:30'], k2: ['08:00', '17:30'], k3: ['08:30', '17:00'], k4: ['15:15', '18:00'], k5: ['08:15', '13:00'], k6: ['07:45', '18:00'] };
    const days = { k5: [1, 3, 5] };
    const allerg = { k1: ['peanut'], k5: ['dairy'] };
    s.kids.forEach(k => {
      if (!k.schedule) { const x = sched[k.id] || ['08:00', '17:00']; k.schedule = { days: days[k.id] || [1, 2, 3, 4, 5], in: x[0], out: x[1] }; }
      if (!k.allergens) k.allergens = allerg[k.id] || [];
    });
    s.staff.forEach(st => {
      if (!st.shift) st.shift = st.role === 'director' ? { days: [1, 2, 3, 4, 5], in: '07:45', out: '18:15' } : { days: [1, 2, 3, 4, 5], in: '11:00', out: '15:00' };
      if (!st.punches) st.punches = [];
      if (!st.rate) st.rate = st.role === 'director' ? 0 : 15;
    });
    // punches for the assistant this week and last
    for (let i = 10; i >= 1; i--) { const d = addDays(today, -i); const wd = d.getDay(); if (wd === 0 || wd === 6) continue; const ds = iso(d);
      s.staff.filter(x => x.role !== 'director').forEach(x => x.punches.push({ in: ds + 'T11:02:00', out: ds + 'T15:05:00' })); }
    s.drills = [
      { id: uid(), type: 'fire', date: iso(addDays(today, -38)), time: '10:20', kids: 6, mins: 2.5, by: 'Directora (ejemplo)', notes: 'Salida por la puerta del basement. Todo bien.' },
      { id: uid(), type: 'earthquake', date: iso(addDays(today, -150)), time: '14:10', kids: 5, mins: 3, by: 'Directora (ejemplo)', notes: 'Agacharse, cubrirse y sujetarse. Luego evacuación.' }
    ];
    const M = (name, al, alt) => ({ name, allergens: al || [], alt: alt || '' });
    s.menu = {
      1: { breakfast: M('Avena con plátano / Oatmeal with banana', ['gluten']), lunch: M('Pollo, arroz y brócoli / Chicken, rice and broccoli'), snack: M('Manzana y queso / Apple and cheese', ['dairy'], 'Manzana y galletas de arroz / Apple and rice cakes') },
      2: { breakfast: M('Huevos revueltos y pan / Scrambled eggs and toast', ['egg', 'gluten']), lunch: M('Macarrones con queso / Mac and cheese', ['dairy', 'gluten']), snack: M('Zanahorias y hummus / Carrots and hummus', ['sesame']) },
      3: { breakfast: M('Yogur con fruta / Yogurt with fruit', ['dairy']), lunch: M('Tacos de frijol / Bean tacos'), snack: M('Galletas con crema de cacahuate / Crackers with peanut butter', ['peanut', 'gluten']) },
      4: { breakfast: M('Hotcakes / Pancakes', ['egg', 'dairy', 'gluten']), lunch: M('Sopa de verduras y pan / Veggie soup and bread', ['gluten']), snack: M('Uvas cortadas / Cut grapes') },
      5: { breakfast: M('Cereal con leche / Cereal with milk', ['dairy', 'gluten']), lunch: M('Pescado al horno y papas / Baked fish and potatoes', ['fish']), snack: M('Pera y galletas de arroz / Pear and rice cakes') }
    };
    const wk = weekStart(today);
    s.words = {}; s.words[wk] = [['vaca', 'cow'], ['huevo', 'egg'], ['semilla', 'seed'], ['granero', 'barn'], ['lluvia', 'rain']];
    s.journal = [
      { id: uid(), kidId: 'k1', week: wk, domains: { lang: 'Reconoce la S de su nombre / Recognizes the S in her name', math: 'Contó 10 huevos en la canasta / Counted 10 eggs in the basket', science: 'Regó las semillas y dijo que necesitan sol / Watered the seeds and said they need sun', social: 'Ayudó a Mateo a ponerse la chamarra / Helped Mateo put on his jacket' }, highlight: 'Su primera palabra en inglés en voz alta: "barn" / Her first English word out loud: "barn"' },
      { id: uid(), kidId: 'k3', week: wk, domains: { math: 'Hace patrones de colores ABAB / Makes ABAB color patterns', arts: 'Pintó la vaca de la granja / Painted the farm cow', physical: 'Brinca en un pie 5 veces / Hops on one foot 5 times' }, highlight: '' }
    ];
    const month = (n) => iso(new Date(today.getFullYear(), today.getMonth() - n, n === 0 ? 1 : 3));
    s.expenses = [];
    [1, 0].forEach(n => {
      s.expenses.push({ id: uid(), date: month(n), cat: 'rent', amount: 4000, note: 'Renta del basement / Basement rent' });
      if (n === 0) return; // this month: only rent so far, nothing dated in the future
      s.expenses.push(
        { id: uid(), date: month(n), cat: 'food', amount: 410 + n * 15, note: 'Costco y Walmart' },
        { id: uid(), date: month(n), cat: 'supplies', amount: 85 + n * 10, note: 'Material de arte / Art supplies' },
        { id: uid(), date: month(n), cat: 'insurance', amount: 65, note: 'Seguro de responsabilidad / Liability insurance' },
        { id: uid(), date: month(n), cat: 'payroll', amount: 1040, note: 'Asistente (ejemplo) / Assistant (example)' });
    });
    s.settings.capacity = s.settings.capacity || 8;
    s.v3 = true;
    return s;
  }
  // expected kids per half hour for a weekday (1..5), and caregivers scheduled
  function forecast(s, wd) {
    const slots = [];
    const toM = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
    for (let m = 7 * 60 + 30; m < 18 * 60 + 30; m += 30) {
      const kids = s.kids.filter(k => k.active && k.schedule && k.schedule.days.includes(wd) && toM(k.schedule.in) <= m && toM(k.schedule.out) > m).length;
      const staff = s.staff.filter(x => x.shift && x.shift.days.includes(wd) && toM(x.shift.in) <= m && toM(x.shift.out) > m).length;
      const need = kids ? Math.ceil(kids / (s.settings.ratio || 8)) : 0;
      slots.push({ m, label: String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'), kids, staff, need, ok: staff >= need });
    }
    return slots;
  }
  function menuConflicts(s, wd) {
    const day = s.menu && s.menu[wd]; if (!day) return [];
    const out = [];
    s.kids.filter(k => k.active && k.allergens && k.allergens.length && k.schedule && k.schedule.days.includes(wd)).forEach(k => {
      ['breakfast', 'lunch', 'snack'].forEach(meal => { const it = day[meal]; const hit = (it.allergens || []).filter(a => k.allergens.includes(a)); if (hit.length) out.push({ kid: k, meal, item: it, hit }); });
    });
    return out;
  }
  function hoursThisWeek(st) {
    const wk = weekStart(new Date());
    return st.punches.filter(p => p.in.slice(0, 10) >= wk).reduce((a, p) => a + ((p.out ? new Date(p.out) : new Date()) - new Date(p.in)) / 3600000, 0);
  }


  /* ---------- v4: kiosk settings, QR, health check, parent notifications ---------- */
  function upgrade4(s) {
    if (s.v4) return s;
    s.settings.ownerPin = s.settings.ownerPin || '0000';
    s.settings.kiosk = Object.assign(kioskDefaults(), s.settings.kiosk || {});
    const kt = { f1: 'k-garcia-Q7m2Lx9p', f2: 'k-smith-B4t8Wc2r', f3: 'k-lopez-N9d3Hy6v', f4: 'k-johnson-T2f5Jq8s' };
    s.families.forEach(f => { if (!f.kioskToken) f.kioskToken = kt[f.id] || token(); if (f.notify === undefined) f.notify = true; });
    s.notifs = s.notifs || [];
    s.v4 = true;
    return s;
  }
  function notifyFamily(s, famId, es, en) {
    const f = s.families.find(x => x.id === famId);
    if (!f || !s.settings.kiosk || !s.settings.kiosk.notify || f.notify === false) return;
    s.notifs.push({ id: uid(), familyId: famId, at: new Date().toISOString(), es, en, read: false });
    if (s.notifs.length > 400) s.notifs = s.notifs.slice(-300);
  }


  /* ---------- v5: pickup people managed by parents ---------- */
  // Each family keeps its own list. A person can pick up only the kids the parent chose, until the end date.
  // kid.pickups is derived from this list (do not edit it directly).
  function peopleActive(p, today) { return p.active !== false && !p.suspended && (!p.expires || p.expires >= today); }
  function syncPickups(s) {
    const today = iso(new Date());
    s.kids.forEach(k => {
      const f = s.families.find(x => x.id === k.familyId);
      k.pickups = (f && f.people ? f.people : []).filter(p => p.kids.includes(k.id) && peopleActive(p, today))
        .map(p => ({ pid: p.id, name: p.name, rel: p.rel, phone: p.phone, photo: p.photo || '', verified: !!p.verified }));
    });
  }
  function upgrade5(s) {
    if (s.v5) { syncPickups(s); return s; }
    const today = new Date();
    s.families.forEach(f => {
      f.people = f.people || [];
      s.kids.filter(k => k.familyId === f.id).forEach(k => (k.pickups || []).forEach(p => {
        if (!p.name) return;
        let pr = f.people.find(x => x.name === p.name);
        if (!pr) { pr = { id: uid(), name: p.name, rel: p.rel || '', phone: p.phone || '', photo: p.photo || '', kids: [], addedBy: f.name, addedRole: 'parent', addedAt: addDays(today, -40).toISOString(), consent: f.name, expires: null, verified: true, verifiedAt: addDays(today, -38).toISOString(), verifiedBy: 'Directora (ejemplo)', active: true, history: [] };
          pr.history.push({ at: pr.addedAt, es: 'Agregada por ' + f.name, en: 'Added by ' + f.name }, { at: pr.verifiedAt, es: 'Identificación revisada por ' + pr.verifiedBy, en: 'ID checked by ' + pr.verifiedBy }); f.people.push(pr); }
        if (!pr.kids.includes(k.id)) pr.kids.push(k.id);
      }));
    });
    // a person a parent added yesterday, not yet verified (to show the flow)
    const g = s.families.find(f => f.id === 'f1');
    if (g) g.people.push({ id: uid(), name: 'Carlos Ruiz (ejemplo)', rel: 'Tío / Uncle', phone: '801-555-0177', photo: '', kids: ['k1', 'k2'], addedBy: 'Ana García', addedRole: 'parent', addedAt: addDays(today, -1).toISOString(), consent: 'Ana García', expires: iso(addDays(today, 30)), verified: false, active: true,
      history: [{ at: addDays(today, -1).toISOString(), es: 'Agregada por Ana García (hasta ' + iso(addDays(today, 30)) + ')', en: 'Added by Ana García (until ' + iso(addDays(today, 30)) + ')' }] });
    s.v5 = true; syncPickups(s); return s;
  }

  /* ---------- v6 demo: medicines, calendar, learning portfolio ---------- */
  function upgrade6(s) {
    migrate(s);
    if (s.v6) return s;
    const today = new Date(); const ds = iso(today);
    const at2 = (d, hm) => d + 'T' + hm + ':00';
    s.meds.push({ id: 'm1', kidId: 'k2', name: 'Amoxicilina (ejemplo)', reason: 'Infección de oído / Ear infection', dose: '5 ml', route: 'oral', times: ['12:00'], start: iso(addDays(today, -2)), end: iso(addDays(today, 5)),
      instructions: 'Con comida. Agitar antes de usar. / With food. Shake well.', signedBy: 'Ana García', signedAt: addDays(today, -2).toISOString(), source: 'parent', status: 'active', checkedBy: 'Directora (ejemplo)', checkedAt: addDays(today, -2).toISOString() });
    s.meds.push({ id: 'm2', kidId: 'k1', name: 'Crema para rozaduras (ejemplo)', reason: 'Piel irritada / Skin rash', dose: 'Capa delgada / Thin layer', route: 'topical', times: ['11:00', '15:00'], start: ds, end: iso(addDays(today, 3)),
      instructions: '', signedBy: 'Ana García', signedAt: new Date().toISOString(), source: 'parent', status: 'pending' });
    s.medLog.push({ id: uid(), medId: 'm1', kidId: 'k2', at: at2(iso(addDays(today, -1)), '12:05'), dose: '5 ml', by: 'Directora (ejemplo)', note: '' },
      { id: uid(), medId: 'm1', kidId: 'k2', at: at2(iso(addDays(today, -2)), '12:10'), dose: '5 ml', by: 'Directora (ejemplo)', note: '' });
    const next = (n) => iso(addDays(today, n));
    s.events.push({ id: uid(), date: next(3), end: '', time: '10:00', type: 'event', es: 'Día de fotos', en: 'Picture day', notes: 'Ropa bonita / Nice clothes', remind: 1, reminded: false },
      { id: uid(), date: next(10), end: next(11), time: '', type: 'closed', es: 'Cerrado por días festivos', en: 'Closed for the holidays', notes: '', remind: 3, reminded: false },
      { id: uid(), date: next(6), end: '', time: '17:30', type: 'meeting', es: 'Juntas con papás', en: 'Parent conferences', notes: '15 min por familia / 15 min per family', remind: 2, reminded: false });
    const P = (kidId, mid, level, n) => s.progress.push({ id: uid(), kidId, mid, level, date: iso(addDays(today, -n)), note: '', by: 'Directora (ejemplo)' });
    P('k1', 'lang2', 1, 60); P('k1', 'lang2', 2, 20); P('k1', 'math1', 2, 30); P('k1', 'math1', 3, 5); P('k1', 'soc1', 2, 12); P('k1', 'phy1', 3, 8); P('k1', 'sci1', 2, 4);
    P('k3', 'math2', 3, 6); P('k3', 'lang3', 2, 15); P('k3', 'art1', 3, 3);
    s.v6 = true;
    return s;
  }

  function load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
    if (!s || s.v !== 1) { s = seed(); }
    const fresh = !s.billing || !s.v3 || !s.v4 || !s.v5 || !s.v6;
    upgrade(s);
    upgrade3(s);
    upgrade4(s);
    upgrade5(s);
    upgrade6(s);
    if (fresh) save(s);
    // pull requests sent from the public website form on this device
    try {
      const incoming = JSON.parse(localStorage.getItem(LEADS_KEY) || '[]');
      if (incoming.length) {
        incoming.forEach(l => { if (!s.leads.some(x => x.id === l.id)) s.leads.unshift(Object.assign({ stage: 'new', notes: '' }, l)); });
        localStorage.setItem(LEADS_KEY, '[]');
      }
    } catch (e) { /* storage blocked: demo still works in memory */ }
    return s;
  }

  function save(s) { if (s.v5) syncPickups(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) { } }

  window.LFC = { load, save, reset, blank, migrate, KEY, uid, iso, addDays, weekStart, familyKids, balanceOf, weekCharges, chargeWeek, processingFee, latePickups, overdue, token, descOf, notifyFamily, syncPickups, peopleActive, ALLERGENS, forecast, menuConflicts, hoursThisWeek };
})();
