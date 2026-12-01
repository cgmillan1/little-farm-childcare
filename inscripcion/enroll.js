/* Little Farm online enrollment packet (public). Demo: saved in this browser only. Real: sent to Little Farm. */
(function () {
  const CLOUD = !!window.LFC_CLOUD;
  const DEMO = !CLOUD;
  let lang = 'es'; try { lang = localStorage.getItem('lfc-enroll-lang') || ((navigator.language || 'es').slice(0, 2) === 'en' ? 'en' : 'es'); } catch (e) { }
  const T = {
    es: { title: 'Inscripción en línea', sub: 'Llena el paquete completo. Toma unos 10 minutos. Little Farm lo revisa y te contacta.', demo: 'DEMO: lo que escribas se guarda solo en este navegador. No escribas datos reales.',
      s: ['Niño', 'Familia', 'Salud', 'Firma'], next: 'Continuar', back: 'Atrás', send: 'Firmar y enviar', sending: 'Enviando tu solicitud...',
      first: 'Nombre', last: 'Apellidos', dob: 'Fecha de nacimiento', potty: 'Ya va al baño solo (requisito para entrar)', start: '¿Cuándo quieren empezar?', days: 'Días', inT: 'Llega', outT: 'Sale', dn: ['', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie'],
      p1: 'Papá, mamá o tutor', p2: 'Segundo papá, mamá o tutor (opcional)', name: 'Nombre completo', rel: 'Parentesco', phone: 'Teléfono', email: 'Correo', address: 'Dirección de la casa', emerg: 'Contacto de emergencia (otra persona)', out: 'Contacto fuera del área (opcional)', doctor: 'Doctor o clínica (opcional)',
      allergies: 'Alergias (escribe cuáles y qué hacer)', allergens: 'Marca las alergias a comida', al: { peanut: 'Cacahuate', treenut: 'Nueces', dairy: 'Lácteos', egg: 'Huevo', gluten: 'Gluten', soy: 'Soya', fish: 'Pescado', shellfish: 'Mariscos', sesame: 'Ajonjolí' }, conditions: 'Condiciones de salud o necesidades especiales', meds: 'Medicinas que toma (opcional)',
      imm: 'Cartilla de vacunas', immAtt: 'Subo una foto ahora', immBring: 'La llevo en persona', immEx: 'Tengo exención legal', immFile: 'Foto de la cartilla', immNote: 'Utah pide la cartilla de vacunas actual antes de empezar, o la exención.',
      perm: 'Permisos', pPhoto: 'Pueden tomar fotos de mi hijo y compartirlas solo conmigo en mi link privado', pMed: 'En una emergencia, pueden llamar al 911 y llevar a mi hijo a recibir atención médica', pOut: 'Puede jugar afuera y salir a caminar con el personal',
      rules: 'Reglas de Little Farm', fee: 'Cuota de inscripción: {fee}. Se paga cuando Little Farm confirme tu lugar.', feeNone: 'Little Farm te dirá el precio en persona.',
      sign: 'Escribe tu nombre completo para firmar', guard: 'Soy el papá, la mamá o el tutor legal, la información es correcta y acepto las reglas',
      need: 'Revisa los campos marcados.', needPotty: 'Para entrar a Little Farm el niño ya debe ir al baño solo.', big: 'La foto es muy grande. Intenta con otra.',
      closed: 'Por ahora no estamos recibiendo solicitudes en línea.', closedTxt: 'Escríbenos desde la página principal para apartar una visita.', home: 'Ir a la página principal',
      doneT: '¡Solicitud enviada!', doneTxt: 'Little Farm la revisa y te contacta en 2 días hábiles. Guarda este número:', doneDemo: 'En el demo, la solicitud aparece en el admin, en Inscripciones.', err: 'No se pudo enviar. Revisa el internet e intenta otra vez.', rate: 'Ya recibimos varias solicitudes desde esta conexión. Intenta más tarde.', priv: 'Privacidad' },
    en: { title: 'Online enrollment', sub: 'Fill in the full packet. It takes about 10 minutes. Little Farm reviews it and contacts you.', demo: 'DEMO: what you type is saved only in this browser. Do not enter real data.',
      s: ['Child', 'Family', 'Health', 'Sign'], next: 'Continue', back: 'Back', send: 'Sign and send', sending: 'Sending your application...',
      first: 'First name', last: 'Last name', dob: 'Date of birth', potty: 'Is potty trained (required to enroll)', start: 'When do you want to start?', days: 'Days', inT: 'Arrives', outT: 'Leaves', dn: ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      p1: 'Parent or guardian', p2: 'Second parent or guardian (optional)', name: 'Full name', rel: 'Relationship', phone: 'Phone', email: 'Email', address: 'Home address', emerg: 'Emergency contact (another person)', out: 'Out-of-area contact (optional)', doctor: 'Doctor or clinic (optional)',
      allergies: 'Allergies (which ones and what to do)', allergens: 'Check food allergies', al: { peanut: 'Peanut', treenut: 'Tree nuts', dairy: 'Dairy', egg: 'Egg', gluten: 'Gluten', soy: 'Soy', fish: 'Fish', shellfish: 'Shellfish', sesame: 'Sesame' }, conditions: 'Health conditions or special needs', meds: 'Medicines they take (optional)',
      imm: 'Immunization record', immAtt: 'I will upload a photo now', immBring: 'I will bring it in person', immEx: 'I have a legal exemption', immFile: 'Photo of the record', immNote: 'Utah asks for a current immunization record before starting, or the exemption.',
      perm: 'Permissions', pPhoto: 'You may take photos of my child and share them only with me in my private link', pMed: 'In an emergency, you may call 911 and take my child to get medical care', pOut: 'May play outside and go on walks with staff',
      rules: 'Little Farm rules', fee: 'Registration fee: {fee}. It is paid when Little Farm confirms your spot.', feeNone: 'Little Farm will tell you the price in person.',
      sign: 'Type your full name to sign', guard: 'I am the parent or legal guardian, the information is correct and I accept the rules',
      need: 'Check the marked fields.', needPotty: 'To enroll at Little Farm the child must be potty trained.', big: 'The photo is too large. Try another one.',
      closed: 'We are not taking online applications right now.', closedTxt: 'Write to us from the main page to book a visit.', home: 'Go to the main page',
      doneT: 'Application sent!', doneTxt: 'Little Farm reviews it and contacts you within 2 business days. Keep this number:', doneDemo: 'In the demo, the application shows in the admin, under Enrollment.', err: 'Could not send. Check the internet and try again.', rate: 'We already got several applications from this connection. Try later.', priv: 'Privacy' }
  };
  const POL = { es: 'Horario: lunes a viernes de 8 am a 6 pm.\nNiños enfermos (fiebre, vómito o diarrea en las últimas 24 horas) se quedan en casa.\nSolo personas autorizadas en el portal pueden recoger, con identificación con foto la primera vez.\nLa colegiatura se paga cada semana por adelantado. El precio se acuerda en persona antes de empezar.', en: 'Hours: Monday to Friday, 8 am to 6 pm.\nSick children (fever, vomiting or diarrhea in the last 24 hours) stay home.\nOnly people authorized in the portal can pick up, with photo ID the first time.\nTuition is paid weekly in advance. The rate is agreed in person before starting.' };
  const t = (k) => T[lang][k];
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let pub = DEMO ? (JSON.parse(localStorage.getItem('lfc-public') || 'null') || { enrollOpen: true, registrationFee: 75 }) : null;
  let step = 1; const D = { child: { days: [1, 2, 3, 4, 5], in: '08:00', out: '17:00' }, parents: [{}, {}], emergency: {}, outOfArea: {}, doctor: {}, health: { allergens: [] }, permissions: { photo: true, medical: true, outdoor: true }, immNote: 'bring' };
  let doneId = null, busy = false;

  const inp = (path, label, o) => { o = o || {}; const v = get(path); return `<label class="f">${esc(label)}<input class="in" data-p="${path}" value="${esc(v == null ? '' : v)}" type="${o.type || 'text'}"${o.req ? ' required' : ''}${o.ac ? ` autocomplete="${o.ac}"` : ''}${o.max ? ` maxlength="${o.max}"` : ''}${o.im ? ` inputmode="${o.im}"` : ''}></label>`; };
  function get(path) { return path.split('.').reduce((o, k) => o == null ? o : o[k], D); }
  function set(path, v) { const ks = path.split('.'); const last = ks.pop(); const o = ks.reduce((o, k) => (o[k] = o[k] || (/^\d+$/.test(k) ? {} : {})), D); o[last] = v; }

  function stepsBar() { return `<ol class="steps" aria-label="${lang === 'es' ? 'Pasos' : 'Steps'}">${t('s').map((s, i) => `<li class="${i + 1 < step ? 'done' : i + 1 === step ? 'now' : ''}"${i + 1 === step ? ' aria-current="step"' : ''}><span class="dot">${i + 1 < step ? '✓' : i + 1}</span>${esc(s)}</li>`).join('')}</ol>`; }
  function view() {
    if (doneId) return `<div class="done card"><svg width="84" height="84" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="#E6EEDC"/><path d="M15 27l7 7 15-16" fill="none" stroke="#3E6330" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <h1>${t('doneT')}</h1><p>${t('doneTxt')}</p><p style="font-size:22px;font-weight:800">${esc(String(doneId).slice(0, 8).toUpperCase())}</p>${DEMO ? `<p class="muted">${t('doneDemo')}</p>` : ''}<a class="btn" href="../" style="text-decoration:none;color:inherit;display:inline-flex;align-items:center">${t('home')}</a></div>`;
    if (!pub) return `<div class="card" style="height:160px" aria-busy="true"></div>`;
    if (!pub.enrollOpen) return `<div class="card"><h1>${t('closed')}</h1><p>${t('closedTxt')}</p><a class="btn primary" href="../" style="text-decoration:none;display:inline-flex;align-items:center">${t('home')}</a></div>`;
    let body = '';
    if (step === 1) body = `<div class="grid2">${inp('child.first', t('first'), { req: 1, max: 60 })}${inp('child.last', t('last'), { req: 1, max: 60 })}</div>
      <div class="grid2">${inp('child.dob', t('dob'), { type: 'date', req: 1 })}${inp('child.start', t('start'), { type: 'date' })}</div>
      <label class="chk"><input type="checkbox" data-p="child.potty" ${D.child.potty ? 'checked' : ''}>${t('potty')}</label>
      <fieldset><legend>${t('days')}</legend><div class="days">${[1, 2, 3, 4, 5].map(d => `<label><input type="checkbox" data-day="${d}" ${D.child.days.includes(d) ? 'checked' : ''}>${t('dn')[d]}</label>`).join('')}</div>
      <div class="grid2" style="margin-top:8px">${inp('child.in', t('inT'), { type: 'time' })}${inp('child.out', t('outT'), { type: 'time' })}</div></fieldset>`;
    if (step === 2) body = `<fieldset><legend>${t('p1')}</legend>${inp('parents.0.name', t('name'), { req: 1, ac: 'name', max: 80 })}<div class="grid2">${inp('parents.0.rel', t('rel'), { max: 30 })}${inp('parents.0.phone', t('phone'), { req: 1, type: 'tel', ac: 'tel', max: 20 })}</div>${inp('parents.0.email', t('email'), { req: 1, type: 'email', ac: 'email', max: 120 })}</fieldset>
      <fieldset><legend>${t('p2')}</legend>${inp('parents.1.name', t('name'), { max: 80 })}<div class="grid2">${inp('parents.1.rel', t('rel'), { max: 30 })}${inp('parents.1.phone', t('phone'), { type: 'tel', max: 20 })}</div>${inp('parents.1.email', t('email'), { type: 'email', max: 120 })}</fieldset>
      ${inp('address', t('address'), { req: 1, ac: 'street-address', max: 200 })}
      <fieldset><legend>${t('emerg')}</legend><div class="grid2">${inp('emergency.name', t('name'), { req: 1, max: 80 })}${inp('emergency.phone', t('phone'), { req: 1, type: 'tel', max: 20 })}</div></fieldset>
      <fieldset><legend>${t('out')}</legend><div class="grid2">${inp('outOfArea.name', t('name'), { max: 80 })}${inp('outOfArea.phone', t('phone'), { type: 'tel', max: 20 })}</div></fieldset>
      <fieldset><legend>${t('doctor')}</legend><div class="grid2">${inp('doctor.name', t('name'), { max: 80 })}${inp('doctor.phone', t('phone'), { type: 'tel', max: 20 })}</div></fieldset>`;
    if (step === 3) body = `${inp('health.allergies', t('allergies'), { max: 300 })}
      <fieldset><legend>${t('allergens')}</legend><div class="days">${Object.entries(t('al')).map(([k, l]) => `<label><input type="checkbox" data-al="${k}" ${D.health.allergens.includes(k) ? 'checked' : ''}>${esc(l)}</label>`).join('')}</div></fieldset>
      ${inp('health.conditions', t('conditions'), { max: 300 })}${inp('health.meds', t('meds'), { max: 300 })}
      <fieldset><legend>${t('imm')}</legend><p class="muted" style="margin-top:0;font-size:14px">${t('immNote')}</p>
        ${['attach', 'bring', 'exempt'].map(k => `<label class="chk"><input type="radio" name="imm" value="${k}" ${D.immNote === k ? 'checked' : ''}>${t(k === 'attach' ? 'immAtt' : k === 'bring' ? 'immBring' : 'immEx')}</label>`).join('')}
        ${D.immNote === 'attach' ? `<label class="f">${t('immFile')}<input class="in" type="file" accept="image/*" id="immf"></label>${D.immunization ? `<img class="thumb" src="${D.immunization}" alt="${t('imm')}">` : ''}` : ''}</fieldset>`;
    if (step === 4) { const fee = Number(pub.registrationFee) || 0;
      body = `<fieldset><legend>${t('perm')}</legend><label class="chk"><input type="checkbox" data-p="permissions.photo" ${D.permissions.photo ? 'checked' : ''}>${t('pPhoto')}</label><label class="chk"><input type="checkbox" data-p="permissions.medical" ${D.permissions.medical ? 'checked' : ''}>${t('pMed')}</label><label class="chk"><input type="checkbox" data-p="permissions.outdoor" ${D.permissions.outdoor ? 'checked' : ''}>${t('pOut')}</label></fieldset>
      <h2 style="font-size:20px">${t('rules')}</h2><div class="policies" tabindex="0">${esc(lang === 'es' ? (pub.policiesEs || POL.es) : (pub.policiesEn || POL.en))}</div>
      <p style="font-weight:700">${fee ? esc(t('fee').replace('{fee}', '$' + fee)) : t('feeNone')}</p>
      ${inp('signature', t('sign'), { req: 1, ac: 'name', max: 80 })}<label class="chk"><input type="checkbox" data-p="guard" ${D.guard ? 'checked' : ''}>${t('guard')}</label>`; }
    return `<div class="hero"><img src="../little-farm-house.jpg" alt=""><div><h1>${t('title')}</h1><p class="muted" style="margin:4px 0 0">${t('sub')}</p></div></div>${stepsBar()}
      <form id="ef" class="card" novalidate>${body}<p class="err" id="err" role="alert"></p><div class="cta">${step > 1 ? `<button type="button" class="btn" id="back">${t('back')}</button>` : '<span></span>'}<button class="btn primary" id="go">${step === 4 ? t('send') : t('next')}</button></div></form>`;
  }
  function render(swap) {
    document.documentElement.lang = lang; document.title = t('title') + ' · Little Farm Childcare';
    document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
    $('#privacy').textContent = t('priv'); const bar = $('#demo-bar'); bar.hidden = !DEMO; bar.textContent = t('demo');
    const app = $('#app'); app.innerHTML = view(); if (swap) { app.classList.remove('swap'); void app.offsetWidth; app.classList.add('swap'); }
    const f = $('#ef'); if (!f) return;
    f.addEventListener('input', (e) => { const el = e.target; if (el.dataset.p) set(el.dataset.p, el.type === 'checkbox' ? el.checked : el.value.trim()); el.removeAttribute('aria-invalid'); });
    f.addEventListener('change', (e) => { const el = e.target;
      if (el.dataset.p && el.type === 'checkbox') set(el.dataset.p, el.checked);
      if (el.dataset.day) { const d = Number(el.dataset.day); D.child.days = el.checked ? [...new Set(D.child.days.concat(d))].sort() : D.child.days.filter(x => x !== d); }
      if (el.dataset.al) D.health.allergens = el.checked ? [...new Set(D.health.allergens.concat(el.dataset.al))] : D.health.allergens.filter(x => x !== el.dataset.al);
      if (el.name === 'imm') { D.immNote = el.value; if (el.value !== 'attach') D.immunization = null; render(); }
      if (el.id === 'immf' && el.files[0]) photo(el.files[0]); });
    if ($('#back')) $('#back').onclick = () => { step--; render(true); window.scrollTo(0, 0); };
    f.onsubmit = (e) => { e.preventDefault(); next(f); };
  }
  function bad(f, msg) { $('#err').textContent = msg; f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); const x = f.querySelector('[aria-invalid=true]'); if (x) x.focus(); }
  function next(f) {
    let ok = true;
    f.querySelectorAll('input[required]').forEach(el => { const v = el.value.trim(); const good = v && (el.type !== 'email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) && (el.type !== 'tel' || v.replace(/\D/g, '').length >= 7) && (el.dataset.p !== 'signature' || v.length >= 5); if (!good) { el.setAttribute('aria-invalid', 'true'); ok = false; } });
    if (!ok) return bad(f, t('need'));
    if (step === 1 && !D.child.potty) return bad(f, t('needPotty'));
    if (step === 3 && D.immNote === 'attach' && !D.immunization) return bad(f, t('need'));
    if (step === 4 && !D.guard) return bad(f, t('need'));
    if (step < 4) { step++; render(true); window.scrollTo(0, 0); return; }
    submit(f);
  }
  function photo(file) {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => { const s = Math.min(1, 1400 / Math.max(img.width, img.height)); const cv = document.createElement('canvas'); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); let q = 0.8, d = cv.toDataURL('image/jpeg', q); while (d.length > 650000 && q > 0.35) { q -= 0.15; d = cv.toDataURL('image/jpeg', q); }
      URL.revokeObjectURL(url); if (d.length > 700000) { $('#err').textContent = t('big'); return; } D.immunization = d; render(); };
    img.src = url;
  }
  async function submit(f) {
    if (busy) return; busy = true; const b = $('#go'); b.disabled = true; b.setAttribute('aria-busy', 'true'); b.textContent = t('sending');
    const payload = { lang, child: D.child, parents: D.parents.filter(p => p.name), address: D.address, emergency: D.emergency, outOfArea: D.outOfArea, doctor: D.doctor, health: D.health, immNote: D.immNote, immunization: D.immunization || null,
      permissions: D.permissions, signature: D.signature, signedAt: new Date().toISOString(), policiesText: lang === 'es' ? (pub.policiesEs || POL.es) : (pub.policiesEn || POL.en) };
    try {
      if (DEMO) { const a = JSON.parse(localStorage.getItem('lfc-apps') || '[]'); const id = 'demo-' + Math.random().toString(36).slice(2, 10); a.unshift({ id, created_at: new Date().toISOString(), status: 'new', payload }); localStorage.setItem('lfc-apps', JSON.stringify(a)); doneId = id; }
      else { const r = await SB.rpc('submit_application', { p_payload: payload }, false); if (r && r.ok) doneId = r.id; else { busy = false; b.disabled = false; b.removeAttribute('aria-busy'); b.textContent = t('send'); return bad(f, r && r.error === 'rate' ? t('rate') : r && r.error === 'closed' ? t('closed') : t('err')); } }
      render(true); window.scrollTo(0, 0);
    } catch (e) { busy = false; b.disabled = false; b.removeAttribute('aria-busy'); b.textContent = t('send'); bad(f, t('err')); }
  }
  document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { lang = b.dataset.l; try { localStorage.setItem('lfc-enroll-lang', lang); } catch (e) { } render(); });
  render();
  if (CLOUD) SB.select('public_info', 'select=data&id=eq.1').then(r => { pub = (r[0] && r[0].data) || { enrollOpen: false }; render(); }).catch(() => { pub = { enrollOpen: false }; render(); });
})();
