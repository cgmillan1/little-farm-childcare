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
  function token() { let t = ''; const c = 'abcdefghjkmnpqrstuvwxyz23456789'; for (let i = 0; i < 22; i++) t += c[Math.floor(Math.random() * c.length)]; return t; }

  function upgrade(s) {
    if (s.billing) return s;
    const today = new Date();
    s.settings = Object.assign({
      rates: { full: 250, part: 160, school: 120 }, siblingPct: 10, registrationFee: 75,
      latePayFee: 15, graceDays: 3, closeTime: '18:00', latePickupGrace: 5, latePickupPerMin: 1,
      passCardFee: true, providerName: 'Little Farm Childcare', providerAddress: '7164 W Hikers Pass Dr, West Jordan, UT 84081', ein: 'XX-XXXXXXX'
    }, s.settings);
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

  function load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
    if (!s || s.v !== 1) { s = seed(); }
    const fresh = !s.billing;
    upgrade(s);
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

  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) { } }

  window.LFC = { load, save, reset, uid, iso, addDays, weekStart, familyKids, balanceOf, weekCharges, chargeWeek, processingFee, latePickups, overdue, token };
})();
