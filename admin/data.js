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

  function load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
    if (!s || s.v !== 1) { s = seed(); }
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

  window.LFC = { load, save, reset, uid, iso, addDays };
})();
