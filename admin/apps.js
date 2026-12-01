/* Little Farm: online enrollment applications (owner). Demo keeps them in this browser; real mode reads
   the applications table (owner only) and the public settings shown on the enrollment page. */
(function () {
  const X = window.LFCX;
  Object.assign(X.T.es, {
    ap_title: 'Solicitudes de inscripción en línea', ap_txt: 'Las familias llenan el paquete completo en la página de inscripción: datos del niño, contactos, salud, vacunas, permisos y firma.', ap_none: 'No hay solicitudes nuevas.',
    ap_open: 'Abrir solicitud', ap_accept: 'Aceptar e inscribir', ap_decline: 'No aceptar', ap_archive: 'Archivar', ap_st: { new: 'Nueva', review: 'En revisión', accepted: 'Inscrita', declined: 'No aceptada', archived: 'Archivada' },
    ap_child: 'Niño', ap_parents: 'Papás o tutores', ap_emerg: 'Emergencia', ap_out: 'Contacto fuera del área', ap_doctor: 'Doctor', ap_health: 'Salud', ap_imm: 'Vacunas', ap_imBring: 'Lo trae en persona', ap_imExempt: 'Tiene exención', ap_imAtt: 'Adjunto', ap_perm: 'Permisos', ap_sign: 'Firma',
    ap_photo: 'Fotos', ap_medical: 'Atención médica de emergencia', ap_outdoor: 'Juego afuera y paseos a pie', yes: 'Sí', no: 'No', ap_start: 'Quiere empezar', ap_days: 'Días',
    ap_plan: 'Plan de colegiatura', ap_doneT: 'Familia inscrita', ap_doneTxt: 'Comparte este link y el PIN con la familia por mensaje privado. Con eso ven su portal.', ap_link: 'Link privado', ap_pin: 'PIN', ap_copy: 'Copiar link y PIN', ap_feeCharged: 'Se cargó la inscripción de {fee}.',
    ap_set: 'Ajustes de la página de inscripción', ap_setOpen: 'Recibir solicitudes en línea', ap_fee: 'Cuota de inscripción (USD)', ap_payLink: 'Link de pago (Stripe Payment Link, opcional)', ap_payLinkTxt: 'Si lo pones, la familia ve un botón para pagar la inscripción y la colegiatura. Créalo en tu cuenta de Stripe.',
    ap_policies: 'Reglas que la familia acepta (español)', ap_policiesEn: 'Reglas que la familia acepta (inglés)', ap_saveSet: 'Guardar ajustes', ap_pageLink: 'Página de inscripción', ap_ownerOnly: 'Solo el dueño ve las solicitudes.', ap_load: 'No se pudieron cargar las solicitudes.',
    ap_declineQ: '¿No aceptar esta solicitud?', ap_famName: 'Familia {last}'
  });
  Object.assign(X.T.en, {
    ap_title: 'Online enrollment applications', ap_txt: 'Families fill in the full packet on the enrollment page: child details, contacts, health, immunizations, permissions and signature.', ap_none: 'No new applications.',
    ap_open: 'Open application', ap_accept: 'Accept and enroll', ap_decline: 'Decline', ap_archive: 'Archive', ap_st: { new: 'New', review: 'In review', accepted: 'Enrolled', declined: 'Declined', archived: 'Archived' },
    ap_child: 'Child', ap_parents: 'Parents or guardians', ap_emerg: 'Emergency', ap_out: 'Out-of-area contact', ap_doctor: 'Doctor', ap_health: 'Health', ap_imm: 'Immunizations', ap_imBring: 'Will bring in person', ap_imExempt: 'Has an exemption', ap_imAtt: 'Attached', ap_perm: 'Permissions', ap_sign: 'Signature',
    ap_photo: 'Photos', ap_medical: 'Emergency medical care', ap_outdoor: 'Outdoor play and walks', yes: 'Yes', no: 'No', ap_start: 'Wants to start', ap_days: 'Days',
    ap_plan: 'Tuition plan', ap_doneT: 'Family enrolled', ap_doneTxt: 'Share this link and the PIN with the family in a private message. That opens their portal.', ap_link: 'Private link', ap_pin: 'PIN', ap_copy: 'Copy link and PIN', ap_feeCharged: 'Registration of {fee} was charged.',
    ap_set: 'Enrollment page settings', ap_setOpen: 'Accept online applications', ap_fee: 'Registration fee (USD)', ap_payLink: 'Payment link (Stripe Payment Link, optional)', ap_payLinkTxt: 'If set, families see a button to pay registration and tuition. Create it in your Stripe account.',
    ap_policies: 'Rules the family accepts (Spanish)', ap_policiesEn: 'Rules the family accepts (English)', ap_saveSet: 'Save settings', ap_pageLink: 'Enrollment page', ap_ownerOnly: 'Only the owner sees applications.', ap_load: 'Could not load applications.',
    ap_declineQ: 'Decline this application?', ap_famName: '{last} Family'
  });
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => o[k] == null ? '' : o[k]);
  const CLOUD = !!window.LFC_CLOUD;
  const DEMO_KEY = 'lfc-apps', PUB_KEY = 'lfc-public';
  let apps = null, pub = null, loading = false, err = false;

  X.defaultPolicies = {
    es: 'Horario: lunes a viernes de 8 am a 6 pm. Recogida tarde: se cobra por minuto después de las 6 pm.\nNiños enfermos (fiebre, vómito o diarrea en las últimas 24 horas) se quedan en casa.\nSolo personas autorizadas en el portal pueden recoger, con identificación con foto la primera vez.\nLa colegiatura se paga cada semana por adelantado. El precio se acuerda en persona antes de empezar.\nAvisamos con 2 semanas si cambia el precio; pedimos 2 semanas de aviso para darse de baja.',
    en: 'Hours: Monday to Friday, 8 am to 6 pm. Late pickup: charged per minute after 6 pm.\nSick children (fever, vomiting or diarrhea in the last 24 hours) stay home.\nOnly people authorized in the portal can pick up, with photo ID the first time.\nTuition is paid weekly in advance. The rate is agreed in person before starting.\nWe give 2 weeks notice of any price change; we ask 2 weeks notice to withdraw.'
  };
  async function load(c) {
    if (loading) return; loading = true; err = false;
    try {
      if (CLOUD) {
        apps = await SB.select('applications', 'select=*&order=created_at.desc&limit=100');
        const p = await SB.select('public_info', 'select=data&id=eq.1'); pub = (p[0] && p[0].data) || {};
      } else {
        apps = JSON.parse(localStorage.getItem(DEMO_KEY) || '[]'); pub = JSON.parse(localStorage.getItem(PUB_KEY) || 'null') || { enrollOpen: true };
      }
    } catch (e) { err = true; apps = apps || []; pub = pub || {}; }
    loading = false; c.render();
  }
  async function setStatus(id, status, note) {
    if (CLOUD) await SB.rpc('set_application', { p_id: id, p_status: status, p_note: note || '' });
    else { const a = apps.find(x => x.id === id); if (a) a.status = status; localStorage.setItem(DEMO_KEY, JSON.stringify(apps)); }
    const a = apps.find(x => x.id === id); if (a) a.status = status;
  }
  const owner = () => window.LFC_ROLE !== 'teacher';

  X.top.enroll = ((base) => (c) => {
    const prev = base ? base(c) : '';
    if (!owner()) return `<p class="muted">${c.t('ap_ownerOnly')}</p>` + prev;
    if (apps === null) { load(c); return `<div class="card skel" style="height:120px;margin-bottom:14px" aria-busy="true"></div>` + prev; }
    const list = apps.filter(a => ['new', 'review'].includes(a.status));
    const pageUrl = new URL('../inscripcion/' + (CLOUD ? '' : '?demo'), location.href).href;
    return `<section class="card" style="margin-bottom:16px"><div class="row between"><h2 style="margin:0">${c.t('ap_title')}</h2><div class="row" style="gap:8px"><a class="btn small" style="text-decoration:none;color:inherit" href="${c.esc(pageUrl)}" target="_blank" rel="noopener">${c.t('ap_pageLink')}</a><button class="btn small" data-act="apset">${c.t('ap_set')}</button></div></div>
      <p class="muted">${c.t('ap_txt')}</p>${err ? `<p class="bad">${c.t('ap_load')}</p>` : ''}
      <div class="list">${list.map(a => { const p = a.payload || {}; const ch = p.child || {};
        return `<div class="item"><div style="flex:1;min-width:0"><b>${c.esc((ch.first || '') + ' ' + (ch.last || ''))}</b> <span class="muted">${ch.dob ? c.esc(c.ageOf(ch.dob)) + (c.lang === 'es' ? ' años' : ' yrs') : ''}</span>
          <div class="muted" style="font-size:14px">${c.esc(((p.parents || [])[0] || {}).name || '')} · ${c.fmtDate(String(a.created_at).slice(0, 10))}${ch.start ? ' · ' + c.t('ap_start') + ' ' + c.fmtDate(ch.start) : ''}</div></div>
          <span class="pill ${a.status === 'new' ? 'warn' : 'neutral'}">${c.esc(c.t('ap_st')[a.status])}</span><button class="btn small primary" data-act="apopen" data-v="${a.id}">${c.t('ap_open')}</button></div>`; }).join('') || `<div class="empty">${c.t('ap_none')}</div>`}</div></section>` + prev;
  })(X.top.enroll);
  X.badges = ((b) => (c) => { const r = b(c); if (apps && owner()) r.enroll = (Number(r.enroll) || 0) + apps.filter(a => a.status === 'new').length; return r; })(X.badges);

  const row = (c, k, v) => `<dt>${c.esc(k)}</dt><dd>${c.esc(v || '-')}</dd>`;
  X.actions.apopen = async (c, id) => {
    const a = apps.find(x => x.id === id); if (!a) return; const p = a.payload || {}; const ch = p.child || {}; const yn = (v) => v ? c.t('yes') : c.t('no');
    if (a.status === 'new') { try { await setStatus(id, 'review'); } catch (e) { } }
    const days = (ch.days || []).map(d => c.t('days')[d]).join(', ');
    c.$('#dlg-body').innerHTML = `<div class="row between" style="margin-bottom:12px"><h2>${c.esc((ch.first || '') + ' ' + (ch.last || ''))}</h2><button class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <dl class="pu-dl ap-dl">${row(c, c.t('ap_child'), [ch.dob, ch.potty ? 'potty ✓' : ''].filter(Boolean).join(' · '))}${row(c, c.t('ap_start'), ch.start)}${row(c, c.t('ap_days'), days + (ch.in ? ' · ' + ch.in + '-' + ch.out : ''))}
        ${(p.parents || []).map((x, i) => row(c, c.t('ap_parents') + ' ' + (i + 1), [x.name, x.rel, x.phone, x.email].filter(Boolean).join(' · '))).join('')}
        ${row(c, c.t('address'), p.address)}${row(c, c.t('ap_emerg'), [p.emergency && p.emergency.name, p.emergency && p.emergency.phone].filter(Boolean).join(' · '))}${row(c, c.t('ap_out'), [p.outOfArea && p.outOfArea.name, p.outOfArea && p.outOfArea.phone].filter(Boolean).join(' · '))}
        ${row(c, c.t('ap_doctor'), [p.doctor && p.doctor.name, p.doctor && p.doctor.phone].filter(Boolean).join(' · '))}
        ${row(c, c.t('ap_health'), [p.health && p.health.allergies, (p.health && p.health.allergens || []).map(x => c.t('al')[x] || x).join(', '), p.health && p.health.conditions, p.health && p.health.meds].filter(Boolean).join(' · '))}
        ${row(c, c.t('ap_imm'), p.immNote === 'bring' ? c.t('ap_imBring') : p.immNote === 'exempt' ? c.t('ap_imExempt') : p.immunization ? c.t('ap_imAtt') : '-')}
        ${row(c, c.t('ap_perm'), c.t('ap_photo') + ': ' + yn(p.permissions && p.permissions.photo) + ' · ' + c.t('ap_medical') + ': ' + yn(p.permissions && p.permissions.medical) + ' · ' + c.t('ap_outdoor') + ': ' + yn(p.permissions && p.permissions.outdoor))}
        ${row(c, c.t('ap_sign'), (p.signature || '') + ' · ' + String(p.signedAt || '').slice(0, 10))}</dl>
      ${p.immunization && /^data:image\/(png|jpeg|webp);base64,/.test(p.immunization) ? `<img src="${c.esc(p.immunization)}" alt="${c.t('ap_imm')}" style="max-width:100%;border-radius:12px;border:2px solid var(--line);margin:8px 0">` : ''}
      <form id="apf" class="row" style="gap:10px;align-items:flex-end;margin-top:12px"><label class="f" style="margin:0">${c.t('ap_plan')}<select class="in" name="plan"><option value="full">full</option><option value="part">part</option><option value="school">school</option></select></label>
        <button class="btn primary" name="go" value="accept">${c.t('ap_accept')}</button><button class="btn" name="go" value="decline" type="submit">${c.t('ap_decline')}</button><button class="btn" name="go" value="archived" type="submit">${c.t('ap_archive')}</button></form>`;
    const d = document.getElementById('dlg'); d.showModal();
    document.getElementById('apf').addEventListener('submit', async (e) => {
      e.preventDefault(); const go = e.submitter && e.submitter.value;
      if (go === 'decline') { if (!confirm(c.t('ap_declineQ'))) return; await setStatus(id, 'declined'); d.close(); c.render(); return; }
      if (go === 'archived') { await setStatus(id, 'archived'); d.close(); c.render(); return; }
      const res = enroll(c, p, new FormData(e.target).get('plan'));
      await setStatus(id, 'accepted');
      c.persist(); c.render(); done(c, res);
    });
  };
  function enroll(c, p, plan) {
    const S = c.S; const ch = p.child || {}; const pa = (p.parents || [])[0] || {};
    const last = String(ch.last || '').trim() || String(pa.name || '').trim().split(/\s+/).slice(-1)[0] || 'Nueva';
    const len = (S.settings.kiosk && S.settings.kiosk.pinLen) || 4; const a = new Uint32Array(1); crypto.getRandomValues(a);
    let pin = String(a[0] % Math.pow(10, len)).padStart(len, '0'); while (S.families.some(f => f.pin === pin)) { crypto.getRandomValues(a); pin = String(a[0] % Math.pow(10, len)).padStart(len, '0'); }
    const fam = { id: 'f' + LFC.uid(), name: fmt(c.t('ap_famName'), { last }), phone: String(pa.phone || ''), email: String(pa.email || ''), pin, lang: p.lang === 'en' ? 'en' : 'es', token: LFC.token(), kioskToken: LFC.token(), notify: true, autopay: null, subsidy: { active: false, weekly: 0 }, people: [] };
    (p.parents || []).forEach(x => { if (!x.name) return; fam.people.push({ id: LFC.uid(), name: String(x.name), rel: String(x.rel || ''), phone: String(x.phone || ''), photo: '', kids: [], addedBy: String(p.signature || x.name), addedRole: 'parent', addedAt: new Date().toISOString(), consent: String(p.signature || ''), expires: null, verified: false, active: true, history: [{ at: new Date().toISOString(), es: 'Agregada en la inscripción', en: 'Added at enrollment' }] }); });
    const h = p.health || {}; const per = p.permissions || {};
    const kid = { id: 'k' + LFC.uid(), first: String(ch.first || ''), last: String(ch.last || ''), dob: String(ch.dob || ''), group: c.ageOf(ch.dob || '2020-01-01') >= 5 ? 'farmhands' : c.ageOf(ch.dob || '2020-01-01') >= 3 ? 'ponies' : 'lambs', familyId: fam.id,
      potty: !!ch.potty, allergies: String(h.allergies || ''), allergens: (h.allergens || []).filter(x => LFC.ALLERGENS.includes(x)), notes: [h.conditions, h.meds, h.notes].filter(Boolean).join(' · '), active: true, medicalPermission: !!per.medical, photoOk: !!per.photo,
      pickups: [], emergency: { name: String((p.emergency || {}).name || ''), phone: String((p.emergency || {}).phone || ''), address: String(p.address || '') }, outOfArea: { name: String((p.outOfArea || {}).name || ''), phone: String((p.outOfArea || {}).phone || '') },
      vaccine: { status: p.immunization ? 'ok' : p.immNote === 'exempt' ? 'exempt' : 'missing', expires: '' }, agreementSigned: String(p.signedAt || '').slice(0, 10) || c.todayStr(), plan: plan || 'full',
      schedule: { days: (ch.days && ch.days.length ? ch.days : [1, 2, 3, 4, 5]).map(Number), in: ch.in || '08:00', out: ch.out || '17:00' }, doctor: p.doctor || null, startDate: ch.start || '' };
    fam.people.forEach(x => { x.kids = [kid.id]; });
    S.families.push(fam); S.kids.push(kid);
    S.agreements.push({ id: LFC.uid(), familyId: fam.id, kind: 'enrollment', title: 'Inscripción / Enrollment', text: String(p.policiesText || ''), signedBy: String(p.signature || ''), signedAt: p.signedAt || new Date().toISOString() });
    let fee = 0;
    if (window.LFC_ROLE !== 'teacher' && Number(S.settings.registrationFee) > 0) { fee = Number(S.settings.registrationFee); S.ledger.push({ id: LFC.uid(), familyId: fam.id, date: c.todayStr(), type: 'registration', amount: fee, desc: 'Inscripción' }); }
    return { fam, fee };
  }
  function done(c, { fam, fee }) {
    const link = new URL('../familia/?f=' + fam.token, location.href).href;
    const msg = `${link}\nPIN: ${fam.pin}`;
    c.$('#dlg-body').innerHTML = `<div style="text-align:center">${X.checkSvg ? X.checkSvg() : ''}<h2>${c.t('ap_doneT')}</h2><p>${c.t('ap_doneTxt')}</p>
      <p><b>${c.t('ap_link')}</b><br><span style="word-break:break-all">${c.esc(link)}</span></p><p><b>${c.t('ap_pin')}</b> <span style="font-size:24px;letter-spacing:4px">${c.esc(fam.pin)}</span></p>
      ${fee ? `<p class="muted">${c.esc(fmt(c.t('ap_feeCharged'), { fee: c.money(fee) }))}</p>` : ''}
      <div class="row" style="gap:8px;justify-content:center"><button class="btn primary copy-btn" data-act="copylink" data-v="${c.esc(msg)}">${c.t('ap_copy')}</button><button class="btn" data-act="close">OK</button></div></div>`;
    const d = document.getElementById('dlg'); if (!d.open) d.showModal();
  }
  X.actions.apset = (c) => {
    const p = pub || {}; const S = c.S;
    c.$('#dlg-body').innerHTML = `<form id="aps"><div class="row between" style="margin-bottom:12px"><h2>${c.t('ap_set')}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <label class="row" style="gap:10px;font-weight:800;min-height:44px"><input type="checkbox" name="open" ${p.enrollOpen ? 'checked' : ''} style="width:24px;height:24px">${c.t('ap_setOpen')}</label>
      <label class="f">${c.t('ap_fee')}<input class="in" type="number" min="0" step="1" name="fee" value="${c.esc(S.settings.registrationFee || 0)}"></label>
      <label class="f">${c.t('ap_payLink')}<input class="in" type="url" name="pay" placeholder="https://buy.stripe.com/..." value="${c.esc(S.settings.payLink || '')}"></label><p class="muted" style="margin-top:-6px;font-size:14px">${c.t('ap_payLinkTxt')}</p>
      <label class="f">${c.t('ap_policies')}<textarea class="in" name="pes" rows="6">${c.esc(p.policiesEs || X.defaultPolicies.es)}</textarea></label>
      <label class="f">${c.t('ap_policiesEn')}<textarea class="in" name="pen" rows="6">${c.esc(p.policiesEn || X.defaultPolicies.en)}</textarea></label>
      <button class="btn primary" style="margin-top:12px">${c.t('ap_saveSet')}</button></form>`;
    const d = document.getElementById('dlg'); d.showModal();
    document.getElementById('aps').addEventListener('submit', async (e) => {
      e.preventDefault(); const fd = new FormData(e.target);
      const pay = String(fd.get('pay') || '').trim(); if (pay && !/^https:\/\/(buy\.stripe\.com|checkout\.stripe\.com|donate\.stripe\.com)\//.test(pay)) { c.toast('https://buy.stripe.com/...'); return; }
      S.settings.registrationFee = Math.max(0, Number(fd.get('fee')) || 0); S.settings.payLink = pay;
      pub = { enrollOpen: !!fd.get('open'), registrationFee: S.settings.registrationFee, payLink: pay, policiesEs: String(fd.get('pes')).slice(0, 6000), policiesEn: String(fd.get('pen')).slice(0, 6000) };
      try { if (CLOUD) await SB.rpc('set_public_info', { p_data: pub }); else localStorage.setItem(PUB_KEY, JSON.stringify(pub)); } catch (x) { c.toast(x.message); return; }
      c.persist(); d.close(); c.toast(c.t('saved')); c.render();
    });
  };
})();
