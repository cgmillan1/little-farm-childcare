/* Little Farm Childcare parent portal (demo). One private link per family + family PIN. */
(function () {
  let S = LFC.load();
  const tok = new URLSearchParams(location.search).get('f') || '';
  let fam = S.families.find(f => f.token && f.token === tok);
  const reload = () => { S = LFC.load(); fam = S.families.find(f => f.token && f.token === tok); };
  let lang = (fam && fam.lang) || 'es';
  try { lang = localStorage.getItem('lfc-parent-lang') || lang; } catch (e) { }
  let tab = 'today';
  let day = LFC.iso(new Date());
  let unlocked = false;
  try { unlocked = sessionStorage.getItem('lfc-unlock') === tok; } catch (e) { }

  const T = {
    es: {
      demo: 'DEMO: datos de ejemplo. Ningún pago es real.', payLinkTxt: 'Se abre la página segura de pago de Little Farm. Little Farm registra tu pago en uno o dos días hábiles.', payInPerson: 'Puedes pagar en persona en Little Farm.', bad: 'Este link no es válido o ya no está activo. Pide uno nuevo a Little Farm.',
      pinT: 'Escribe el PIN de tu familia', pinGo: 'Entrar', pinBad: 'PIN incorrecto', pinLock: 'Demasiados intentos. Espera un minuto.', pinHint: 'Demo: PIN de ejemplo 1234, 2468, 1357 o 9999', secLbl: 'Secciones', welcome: 'Tu link privado de familia',
      today: 'Hoy', pay: 'Pagos', notice: 'Avisos', msgs: 'Mensajes', sign: 'Firmas',
      here: 'En Little Farm desde', left: 'Salió a las', notYet: 'Todavía no llega', arrived: 'Llegó', leftT: 'Salió', none: 'Aún no hay notas de este día.',
      prev: 'Día anterior', next: 'Día siguiente', samplePhoto: 'Foto de ejemplo', noPhoto: 'Sin permiso de fotos: no se comparten fotos de este niño.',
      types: { meal: 'Comida', nap: 'Siesta', potty: 'Baño', mood: 'Ánimo', note: 'Nota', photo: 'Foto' },
      balance: 'Saldo actual', paidUp: 'Estás al día. ¡Gracias!', payNow: 'Pagar ahora', methodT: 'Cómo quieres pagar',
      ach: 'Cuenta de banco (ACH)', achNote: 'Sin comisión para ti', card: 'Tarjeta', cardNote: 'comisión de la tarjeta', total: 'Total', confirm: 'Confirmar pago',
      paid: 'Pago recibido (demo, no se cobró dinero real)', autopay: 'Pago automático cada semana', autoOn: 'Activado con', autoOff: 'Desactivado', autoSet: 'Guardado',
      history: 'Movimientos', stmt: 'Estado de cuenta anual para impuestos', print: 'Imprimir / PDF', stmtPaid: 'Total pagado en',
      stmtNote: 'Incluye solo lo que pagó tu familia. Pagos del subsidio del DWS no se incluyen. Documento informativo: confirma con tu preparador de impuestos.',
      weekRate: 'Colegiatura semanal', subsidy: 'Subsidio DWS (paga directo a Little Farm)',
      nTitle: 'Avisar a Little Farm', kid: 'Niño', type: 'Aviso', absent: 'No va hoy', late: 'Llega tarde', pickup: 'Lo recoge otra persona', time: 'Hora aproximada', who: 'Nombre de quien lo recoge', note: 'Nota (opcional)', send: 'Enviar aviso',
      codeT: 'Código de recogida', codeTxt: 'Dale este código a la persona. Lo escribe en la tablet de la entrada y solo sirve hoy, una vez. Debe traer identificación con foto.',
      sent: 'Aviso enviado', todayNotices: 'Avisos de hoy', write: 'Escribe un mensaje', sendMsg: 'Enviar',
      peopleTab: 'Recogen', pTitle: 'Quién puede recoger', pTxt: 'Solo estas personas pueden recoger a tus hijos. La primera vez que alguien nuevo recoja, Little Farm le pedirá una identificación con foto.', pAdd: 'Agregar persona',
      st1: 'Datos', st2: 'Foto', st3: 'Niños', st4: 'Firma', pName: 'Nombre completo', pRel: 'Parentesco', pPhone: 'Teléfono', rels: ['Mamá', 'Papá', 'Abuela', 'Abuelo', 'Tía', 'Tío', 'Niñera', 'Amiga o amigo', 'Otro'],
      pPhotoT: 'Una foto de su cara', pPhotoTxt: 'Ayuda al personal a reconocerla. Toma la foto de frente y con buena luz.', pPhotoBtn: 'Tomar o subir foto', pPhotoChange: 'Cambiar foto', pPhotoSkip: 'Sin foto, el personal solo podrá comparar con su identificación.',
      pKidsT: '¿A quién puede recoger?', pDur: '¿Por cuánto tiempo?', dAlways: 'Siempre, hasta que yo la quite', dToday: 'Solo hoy', dUntil: 'Hasta una fecha',
      pSignT: 'Revisa y firma', pAuth: 'Autorizo a {name} a recoger a {kids} en Little Farm Childcare {dur}. Entiendo que deberá mostrar una identificación con foto en su primera recogida.', durAlways: 'hasta que yo lo cancele', durToday: 'solo hoy', durUntil: 'hasta el {d}',
      pSignName: 'Escribe tu nombre completo para firmar', pAgree: 'Confirmo que soy el papá, la mamá o el tutor legal', pSave: 'Firmar y guardar', pNext: 'Continuar', pBack: 'Atrás', pCancel: 'Cancelar',
      pDoneT: '¡Listo! {name} ya está autorizada', pDoneTxt: 'Little Farm ya la ve en su lista. En su primera recogida le pedirán una identificación con foto.', pAnother: 'Agregar otra persona', pDoneBtn: 'Listo',
      sVer: 'Verificada por Little Farm', sNew: 'Se verifica en su primera recogida', sSusp: 'Suspendida por Little Farm', sExp: 'Venció', sUntil: 'Hasta el', sToday: 'Solo hoy', pEdit: 'Cambiar', pRemove: 'Quitar', pRemoveQ: '¿Quitar a {name}? Ya no podrá recoger a tus hijos.', pRemoveYes: 'Sí, quitar', pRemoved: 'Quitada',
      pEditT: 'Cambiar permiso de {name}', pSaveEdit: 'Guardar cambios', pErrName: 'Escribe nombre completo y teléfono.', pErrKids: 'Elige al menos un niño.', pErrDate: 'Elige la fecha.', pErrSign: 'Escribe tu nombre completo y confirma.', pHist: 'Historial', pYou: 'Tú',
      newT: 'Nuevo', myQr: 'Tu QR de entrada', myQrTxt: 'Muéstralo a la cámara de la tablet de la entrada para registrar entrada y salida. No lo compartas: funciona como tu PIN.', pickT: 'Personas autorizadas para recoger', pickTxt: 'Para agregar o quitar a alguien, habla con Little Farm.', journal: 'Diario', menu: 'Menú', jWeek: 'Lo que aprendió esta semana', words: 'Palabras de la semana para practicar en casa', noJournal: 'La maestra todavía no escribe el diario de esta semana.', highlight: 'Momento de la semana', allergyHit: 'Atención: contiene {al}. A tu hijo le damos: {alt}', allergyNoAlt: 'Atención: contiene {al}. Le daremos otra opción.', urgent: 'Urgente',
      dom: { lang: 'Lenguaje', math: 'Matemáticas', science: 'Ciencia y naturaleza', social: 'Social y emocional', physical: 'Salud física', arts: 'Arte y creatividad' }, meals: { breakfast: 'Desayuno', lunch: 'Almuerzo', snack: 'Merienda' }, days: ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'], al: { peanut: 'cacahuate', treenut: 'nueces', dairy: 'lácteos', egg: 'huevo', gluten: 'gluten', soy: 'soya', fish: 'pescado', shellfish: 'mariscos', sesame: 'ajonjolí' },
      signT: 'Reportes para firmar', signTxt: 'Escribe tu nombre completo para firmar que recibiste este reporte.', fullName: 'Nombre completo', signBtn: 'Firmar', signed: 'Firmado por', nothing: 'No hay nada pendiente.', lock: 'Salir'
    },
    en: {
      demo: 'DEMO: sample data. No payment is real.', payLinkTxt: 'This opens Little Farm\'s secure payment page. Little Farm records your payment within one or two business days.', payInPerson: 'You can pay in person at Little Farm.', bad: 'This link is not valid or no longer active. Ask Little Farm for a new one.',
      pinT: 'Enter your family PIN', pinGo: 'Enter', pinBad: 'Wrong PIN', pinLock: 'Too many tries. Wait a minute.', pinHint: 'Demo: sample PINs 1234, 2468, 1357 or 9999', secLbl: 'Sections', welcome: 'Your private family link',
      today: 'Today', pay: 'Payments', notice: 'Notices', msgs: 'Messages', sign: 'Sign',
      here: 'At Little Farm since', left: 'Left at', notYet: 'Not here yet', arrived: 'Arrived', leftT: 'Left', none: 'No notes for this day yet.',
      prev: 'Previous day', next: 'Next day', samplePhoto: 'Sample photo', noPhoto: 'No photo permission: no photos are shared for this child.',
      types: { meal: 'Meal', nap: 'Nap', potty: 'Potty', mood: 'Mood', note: 'Note', photo: 'Photo' },
      balance: 'Current balance', paidUp: 'You are all paid up. Thank you!', payNow: 'Pay now', methodT: 'How do you want to pay',
      ach: 'Bank account (ACH)', achNote: 'No fee for you', card: 'Card', cardNote: 'card fee', total: 'Total', confirm: 'Confirm payment',
      paid: 'Payment received (demo, no real money moved)', autopay: 'Weekly autopay', autoOn: 'On with', autoOff: 'Off', autoSet: 'Saved',
      history: 'Activity', stmt: 'Year-end statement for taxes', print: 'Print / PDF', stmtPaid: 'Total paid in',
      stmtNote: 'Includes only what your family paid. DWS subsidy payments are not included. For information only: confirm with your tax preparer.',
      weekRate: 'Weekly tuition', subsidy: 'DWS subsidy (paid directly to Little Farm)',
      nTitle: 'Let Little Farm know', kid: 'Child', type: 'Notice', absent: 'Not coming today', late: 'Coming late', pickup: 'Someone else picks up', time: 'About what time', who: 'Name of the person picking up', note: 'Note (optional)', send: 'Send notice',
      codeT: 'Pickup code', codeTxt: 'Give this code to the person. They type it on the tablet at the door. It works today only, once. They must bring a photo ID.',
      sent: 'Notice sent', todayNotices: 'Today\'s notices', write: 'Write a message', sendMsg: 'Send',
      peopleTab: 'Pickup', pTitle: 'Who can pick up', pTxt: 'Only these people can pick up your children. The first time someone new picks up, Little Farm will ask for a photo ID.', pAdd: 'Add a person',
      st1: 'Details', st2: 'Photo', st3: 'Children', st4: 'Sign', pName: 'Full name', pRel: 'Relationship', pPhone: 'Phone', rels: ['Mom', 'Dad', 'Grandma', 'Grandpa', 'Aunt', 'Uncle', 'Nanny', 'Friend', 'Other'],
      pPhotoT: 'A photo of their face', pPhotoTxt: 'It helps the staff recognize them. Take it from the front with good light.', pPhotoBtn: 'Take or upload photo', pPhotoChange: 'Change photo', pPhotoSkip: 'Without a photo, staff can only compare with their ID.',
      pKidsT: 'Who can they pick up?', pDur: 'For how long?', dAlways: 'Always, until I remove them', dToday: 'Today only', dUntil: 'Until a date',
      pSignT: 'Review and sign', pAuth: 'I authorize {name} to pick up {kids} at Little Farm Childcare {dur}. I understand they must show a photo ID on their first pickup.', durAlways: 'until I cancel it', durToday: 'today only', durUntil: 'until {d}',
      pSignName: 'Type your full name to sign', pAgree: 'I confirm I am the parent or legal guardian', pSave: 'Sign and save', pNext: 'Continue', pBack: 'Back', pCancel: 'Cancel',
      pDoneT: 'Done! {name} is now authorized', pDoneTxt: 'Little Farm already sees them in its list. On their first pickup they will be asked for a photo ID.', pAnother: 'Add another person', pDoneBtn: 'Done',
      sVer: 'Verified by Little Farm', sNew: 'Verified on first pickup', sSusp: 'Suspended by Little Farm', sExp: 'Expired', sUntil: 'Until', sToday: 'Today only', pEdit: 'Change', pRemove: 'Remove', pRemoveQ: 'Remove {name}? They will no longer be able to pick up your children.', pRemoveYes: 'Yes, remove', pRemoved: 'Removed',
      pEditT: 'Change permission for {name}', pSaveEdit: 'Save changes', pErrName: 'Write a full name and phone.', pErrKids: 'Choose at least one child.', pErrDate: 'Choose the date.', pErrSign: 'Type your full name and confirm.', pHist: 'History', pYou: 'You',
      newT: 'New', myQr: 'Your check-in QR', myQrTxt: 'Show it to the camera on the tablet at the door to check in and out. Do not share it: it works like your PIN.', pickT: 'People allowed to pick up', pickTxt: 'To add or remove someone, talk to Little Farm.', journal: 'Journal', menu: 'Menu', jWeek: 'What they learned this week', words: 'Words of the week to practice at home', noJournal: 'The teacher has not written this week\'s journal yet.', highlight: 'Moment of the week', allergyHit: 'Heads up: contains {al}. Your child gets: {alt}', allergyNoAlt: 'Heads up: contains {al}. We will give another option.', urgent: 'Urgent',
      dom: { lang: 'Language', math: 'Math', science: 'Science and nature', social: 'Social and emotional', physical: 'Physical health', arts: 'Creative arts' }, meals: { breakfast: 'Breakfast', lunch: 'Lunch', snack: 'Snack' }, days: ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], al: { peanut: 'peanut', treenut: 'tree nuts', dairy: 'dairy', egg: 'egg', gluten: 'gluten', soy: 'soy', fish: 'fish', shellfish: 'shellfish', sesame: 'sesame' },
      signT: 'Reports to sign', signTxt: 'Type your full name to sign that you received this report.', fullName: 'Full name', signBtn: 'Sign', signed: 'Signed by', nothing: 'Nothing pending.', lock: 'Sign out'
    }
  };
  const t = (k) => T[lang][k];
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const money = (n) => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const fmtTime = (s) => s ? new Date(s).toLocaleTimeString(lang === 'es' ? 'es-MX' : 'en-US', { hour: 'numeric', minute: '2-digit' }) : '';
  const fmtDate = (s) => new Date(s + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  const persist = () => LFC.save(S);
  const kids = () => fam ? LFC.familyKids(S, fam.id) : [];
  // bilingual notes are written "español / English": show the reader's half
  const half = (txt) => { const p = String(txt).split(' / '); return p.length === 2 ? (lang === 'es' ? p[0] : p[1]) : txt; };
  const pctx = () => ({ get S() { return S; }, get fam() { return fam; }, get lang() { return lang; }, t, esc, money, fmtTime, fmtDate, persist, render, toast, kids, half, $ });
  function toast(m) { const el = $('#toast'); el.textContent = m; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2400); }

  const icons = {
    meal: ['#FBE3B0', '<path d="M6 3v8a3 3 0 0 0 6 0V3M9 3v18M17 3c-2 2-2 6 0 8v10" fill="none" stroke="#2B2A26" stroke-width="2" stroke-linecap="round"/>'],
    nap: ['#DCE5EE', '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z" fill="none" stroke="#2B2A26" stroke-width="2" stroke-linejoin="round"/>'],
    potty: ['#E6EEDC', '<path d="M7 3h10v6H7zM5 9h14l-2 7H7zM9 16l-1 5h8l-1-5" fill="none" stroke="#2B2A26" stroke-width="2" stroke-linejoin="round"/>'],
    mood: ['#F6D3CB', '<circle cx="12" cy="12" r="9" fill="none" stroke="#2B2A26" stroke-width="2"/><path d="M8 14c1.5 2 6.5 2 8 0M9 9h.01M15 9h.01" fill="none" stroke="#2B2A26" stroke-width="2.4" stroke-linecap="round"/>'],
    note: ['#EDE4D3', '<path d="M5 4h14v12l-4 4H5zM15 20v-4h4M8 9h8M8 13h5" fill="none" stroke="#2B2A26" stroke-width="2" stroke-linejoin="round"/>'],
    photo: ['#E6EEDC', '<rect x="3" y="6" width="18" height="13" rx="2" fill="none" stroke="#2B2A26" stroke-width="2"/><circle cx="12" cy="12.5" r="3.5" fill="none" stroke="#2B2A26" stroke-width="2"/><path d="M8 6l2-2h4l2 2" fill="none" stroke="#2B2A26" stroke-width="2"/>'],
    in: ['#E6EEDC', '<path d="M4 12h12M12 6l6 6-6 6" fill="none" stroke="#3E6330" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'],
    out: ['#EDE4D3', '<path d="M20 12H8M12 6l-6 6 6 6" fill="none" stroke="#2B2A26" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>']
  };
  const ico = (k) => `<span class="ico" style="background:${icons[k][0]}" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24">${icons[k][1]}</svg></span>`;
  // illustrated placeholder instead of a real child photo (demo only)
  const scene = (kind) => kind === 'animals'
    ? `<svg class="photo" viewBox="0 0 420 220" role="img" aria-label="${t('samplePhoto')}"><rect width="420" height="220" fill="#DCE5EE"/><rect y="150" width="420" height="70" fill="#9DB58A"/><ellipse cx="150" cy="150" rx="60" ry="32" fill="#fff"/><circle cx="205" cy="132" r="20" fill="#fff"/><rect x="110" y="170" width="10" height="26" fill="#2B2A26"/><rect x="180" y="170" width="10" height="26" fill="#2B2A26"/><circle cx="300" cy="160" r="16" fill="#F2B33D"/><path d="M314 158l12 4-12 4z" fill="#A8382B"/><text x="16" y="30" font-family="Nunito" font-weight="800" font-size="16" fill="#2B2A26">${t('samplePhoto')}</text></svg>`
    : `<svg class="photo" viewBox="0 0 420 220" role="img" aria-label="${t('samplePhoto')}"><rect width="420" height="220" fill="#FBE3B0"/><rect y="140" width="420" height="80" fill="#8A5A3A"/><path d="M80 140v-40M80 110c-20-6-24-20-24-20 18 0 24 14 24 20zM80 104c18-8 26-22 26-22-20 0-26 16-26 22z" stroke="#3E6330" stroke-width="4" fill="#4F7A3A"/><path d="M200 140v-50M200 104c-22-6-26-22-26-22 20 0 26 16 26 22zM200 96c20-8 28-24 28-24-22 0-28 18-28 24z" stroke="#3E6330" stroke-width="4" fill="#4F7A3A"/><path d="M320 140v-30M320 116c-14-4-16-14-16-14 12 0 16 10 16 14z" stroke="#3E6330" stroke-width="4" fill="#4F7A3A"/><text x="16" y="30" font-family="Nunito" font-weight="800" font-size="16" fill="#2B2A26">${t('samplePhoto')}</text></svg>`;

  /* ---------- PIN gate (demo: checked in the browser; the real version checks on the server) ---------- */
  const LK = 'lfc-pin-' + tok.slice(-6);
  let tries = 0, lockedUntil = 0;
  try { const v = JSON.parse(localStorage.getItem(LK) || '{}'); tries = v.tries || 0; lockedUntil = v.until || 0; } catch (e) { }
  const saveTries = () => { try { localStorage.setItem(LK, JSON.stringify({ tries, until: lockedUntil })); } catch (e) { } };
  function viewPin(msg) {
    return `<div class="pinbox card"><h1 style="font-size:28px">${t('welcome')}</h1><p>${msg ? `<b class="bad">${esc(msg)}</b>` : t('pinT')}</p>
      <form id="pinform"><label class="f" style="text-align:left">PIN<input class="in" id="pin" inputmode="numeric" autocomplete="one-time-code" maxlength="4" pattern="[0-9]{4}" required style="font-size:28px;text-align:center;letter-spacing:10px"></label>
      <button class="btn primary" style="width:100%;margin-top:12px" type="submit">${t('pinGo')}</button></form>
      <p class="muted" style="font-size:13px">${t('pinHint')}</p></div>`;
  }

  /* ---------- views ---------- */
  function viewToday() {
    const isToday = day === LFC.iso(new Date());
    const fresh = (S.notifs || []).filter(n => n.familyId === fam.id && !n.read).slice(-5).reverse();
    if (fresh.length) { fresh.forEach(n => n.read = true); persist(); }
    return `${fresh.length ? `<div class="list" style="margin-bottom:12px">${fresh.map(n => `<div class="alert" style="background:#E6EEDC"><span class="pill ok">${t('newT')}</span><div style="flex:1">${esc(lang === 'es' ? n.es : n.en)}</div><span class="muted" style="font-size:13px">${fmtTime(n.at)}</span></div>`).join('')}</div>` : ''}<div class="row between" style="margin:4px 0 12px"><button class="btn small" data-act="day" data-v="-1">← ${t('prev')}</button><b style="text-transform:capitalize">${fmtDate(day)}</b><button class="btn small" data-act="day" data-v="1" ${isToday ? 'disabled' : ''}>${t('next')} →</button></div>
    ${kids().map(k => {
      const rec = S.attendance.filter(a => a.kidId === k.id && a.date === day).slice(-1)[0];
      const items = [];
      if (rec && rec.in) items.push({ at: rec.in, kind: 'in', text: t('arrived') });
      S.reports.filter(r => r.kidId === k.id && r.date === day).forEach(r => items.push({ at: r.at, kind: r.type, text: half(r.text), photo: r.photo }));
      if (rec && rec.out) items.push({ at: rec.out, kind: 'out', text: t('leftT') + (rec.outBy ? ' · ' + rec.outBy.replace(/ \((PIN|código|code)\)$/, '') : '') });
      items.sort((a, b) => a.at.localeCompare(b.at));
      const status = rec && rec.in && !rec.out ? `<span class="pill ok">${t('here')} ${fmtTime(rec.in)}</span>` : rec && rec.out ? `<span class="pill neutral">${t('left')} ${fmtTime(rec.out)}</span>` : `<span class="pill neutral">${t('notYet')}</span>`;
      return `<section class="card" style="margin-bottom:16px"><div class="row between"><h2 style="font-size:24px">${esc(k.first)}</h2>${status}</div>
        ${k.photoOk ? '' : `<p class="muted" style="font-size:13px">${t('noPhoto')}</p>`}
        ${items.length ? `<ul class="tl" style="margin-top:12px">${items.map(i => `<li><span class="tm">${fmtTime(i.at)}</span>${ico(icons[i.kind] ? i.kind : 'note')}<div style="flex:1;min-width:0"><b>${esc(T[lang].types[i.kind] || '')}</b> ${esc(i.text)}${i.photo && k.photoOk && !window.LFC_CLOUD ? scene(i.photo) : ''}</div></li>`).join('')}</ul>` : `<div class="empty" style="margin-top:12px">${t('none')}</div>`}</section>`;
    }).join('')}`;
  }

  let payMethod = 'ach';
  function viewPay() {
    const bal = LFC.balanceOf(S, fam.id);
    const fee = payMethod === 'card' && S.settings.passCardFee ? LFC.processingFee(bal, 'card') : 0;
    const led = S.ledger.filter(e => e.familyId === fam.id).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 20);
    const lines = LFC.weekCharges(S, fam.id);
    const year = String(new Date().getFullYear());
    return `<div class="card kpi"><div class="lbl">${t('balance')}</div><div class="big ${bal > 0 ? 'bad' : 'ok'}" style="margin:6px 0">${money(Math.max(0, bal))}</div>
      ${bal > 0 && window.LFC_CLOUD ? (S.settings.payLink ? `<a class="btn primary" style="text-decoration:none;display:inline-flex;align-items:center" href="${esc(S.settings.payLink)}" target="_blank" rel="noopener">${t('payNow')}</a><p class="muted" style="font-size:14px">${t('payLinkTxt')}</p>` : `<p>${t('payInPerson')}</p>`) :
      bal > 0 ? `<div class="paybox" role="radiogroup" aria-label="${t('methodT')}"><b>${t('methodT')}</b>
        <label class="method"><span><input type="radio" name="pm" value="ach" ${payMethod === 'ach' ? 'checked' : ''} data-act="pm"> ${t('ach')}</span><span class="muted">${t('achNote')}</span></label>
        <label class="method"><span><input type="radio" name="pm" value="card" ${payMethod === 'card' ? 'checked' : ''} data-act="pm"> ${t('card')}</span><span class="muted">${S.settings.passCardFee ? '+' + money(LFC.processingFee(bal, 'card')) + ' ' + t('cardNote') : ''}</span></label>
        <button class="btn primary" data-act="paynow">${t('confirm')} · ${t('total')} ${money(bal + fee)}</button></div>` : `<p class="ok" style="font-weight:800">${t('paidUp')}</p>`}</div>
    <div class="card" style="margin-top:14px"><b>${t('weekRate')}</b>
      ${lines.map(l => `<div class="row between" style="margin-top:6px"><span>${esc(l.kid.first)}</span><span>${money(l.total)}</span></div>`).join('')}
      ${fam.subsidy && fam.subsidy.active ? `<div class="row between" style="margin-top:6px"><span>${t('subsidy')}</span><span class="ok">-${money(fam.subsidy.weekly)}</span></div>` : ''}
      ${window.LFC_CLOUD ? '' : `<label class="f" style="margin-top:14px">${t('autopay')}<select class="in" data-act="auto"><option value="">${t('autoOff')}</option><option value="ach" ${fam.autopay === 'ach' ? 'selected' : ''}>${t('autoOn')} ${t('ach')}</option><option value="card" ${fam.autopay === 'card' ? 'selected' : ''}>${t('autoOn')} ${t('card')}</option></select></label>`}</div>
    <h2 class="sec">${t('history')}</h2>
    <div class="tbl"><table><tbody>${led.map(e => `<tr><td>${new Date(e.date + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { month: 'short', day: 'numeric' })}</td><td>${esc(LFC.descOf(S, e, lang))}</td><td style="text-align:right;font-weight:800" class="${e.amount < 0 ? 'ok' : ''}">${money(e.amount)}</td></tr>`).join('')}</tbody></table></div>
    <div class="row" style="margin-top:14px"><button class="btn" data-act="stmt">${t('stmt')} ${year}</button></div>
    <div id="stmt"></div>`;
  }

  let lastCode = null;
  function viewNotice() {
    const todayN = S.notices.filter(n => n.familyId === fam.id && n.date === LFC.iso(new Date()));
    const people = []; kids().forEach(k => (k.pickups || []).forEach(p => { if (!people.some(x => x.name === p.name)) people.push(p); }));
    const qrOn = S.settings.kiosk && S.settings.kiosk.qr && fam.kioskToken && window.LFCQR;
    const extra = `${qrOn ? `<div class="card" style="margin-top:14px;text-align:center"><h2 style="font-size:22px">${t('myQr')}</h2><div style="display:inline-block;margin:8px 0">${window.LFCQR.svg('LFC:' + fam.kioskToken, 220)}</div><p class="muted" style="margin:0">${t('myQrTxt')}</p></div>` : ''}`;
    return `<div class="card"><h2 style="font-size:24px;margin-bottom:10px">${t('nTitle')}</h2>
      <form id="nform" class="fgrid">
        <label class="f">${t('kid')}<select class="in" name="kid">${kids().map(k => `<option value="${k.id}">${esc(k.first)}</option>`).join('')}</select></label>
        <label class="f">${t('type')}<select class="in" name="type" id="ntype"><option value="absent">${t('absent')}</option><option value="late">${t('late')}</option><option value="pickup">${t('pickup')}</option></select></label>
        <label class="f" id="f-time" hidden>${t('time')}<input class="in" type="time" name="time"></label>
        <label class="f" id="f-who" hidden>${t('who')}<input class="in" name="who" autocomplete="off"></label>
        <label class="f">${t('note')}<input class="in" name="note"></label>
        <div style="align-self:end"><button class="btn primary" type="submit">${t('send')}</button></div>
      </form></div>
    ${lastCode ? `<div class="card" style="margin-top:14px;text-align:center"><b>${t('codeT')}</b><div class="big-code">${esc(lastCode)}</div><p class="muted">${t('codeTxt')}</p></div>` : ''}
    ${extra}
    ${todayN.length ? `<h2 class="sec">${t('todayNotices')}</h2><div class="list">${todayN.map(n => { const k = S.kids.find(x => x.id === n.kidId); return `<div class="item"><span><b>${esc(k ? k.first : '')}</b>: ${n.type === 'absent' ? t('absent') : n.type === 'late' ? t('late') + (n.time ? ' ' + esc(n.time) : '') : t('pickup') + ': ' + esc(n.who) + ' · ' + esc(n.code)}</span></div>`; }).join('')}</div>` : ''}`;
  }

  function viewMsgs() {
    const msgs = S.messages.filter(m => m.familyId === fam.id);
    return `<div class="list">${msgs.map(m => `<div style="align-self:${m.from === 'parent' ? 'flex-end' : 'flex-start'};max-width:85%;background:${m.from === 'parent' ? '#E6EEDC' : '#fff'};border:2px solid var(--line);border-radius:14px;padding:10px 14px">${m.urgent ? `<span class="pill bad">${t('urgent')}</span>` : ''}<div>${esc(m.from === 'staff' ? half(m.text) : m.text)}</div><div class="muted" style="font-size:12px">${m.from === 'staff' ? 'Little Farm · ' : ''}${fmtTime(m.at)}</div></div>`).join('') || `<div class="empty">${t('nothing')}</div>`}</div>
      <form id="mform" class="row" style="margin-top:12px"><input class="in" name="m" style="flex:1" aria-label="${t('write')}" placeholder="${t('write')}" required><button class="btn primary" type="submit">${t('sendMsg')}</button></form>`;
  }

  function viewJournal() {
    const wk = LFC.weekStart(new Date()); const words = (S.words && S.words[wk]) || [];
    return `${words.length ? `<div class="card" style="margin-bottom:16px"><b>${t('words')}</b><div class="words" style="margin-top:10px">${words.map(w => `<div class="word">${esc(lang === 'es' ? w[0] : w[1])}<span>${esc(lang === 'es' ? w[1] : w[0])}</span></div>`).join('')}</div></div>` : ''}
    ${kids().map(k => { const j = (S.journal || []).find(x => x.kidId === k.id && x.week === wk);
      return `<section class="card" style="margin-bottom:16px"><h2 style="font-size:24px">${esc(k.first)}</h2><p class="muted" style="margin:2px 0 8px">${t('jWeek')}</p>
      ${j ? Object.keys(T[lang].dom).filter(d => j.domains[d]).map(d => `<div class="dom"><b>${T[lang].dom[d]}</b><div>${esc(half(j.domains[d]))}</div></div>`).join('') + (j.highlight ? `<div class="alert" style="background:#FBE3B0;margin-top:8px"><div><b>${t('highlight')}:</b> ${esc(half(j.highlight))}</div></div>` : '') : `<div class="empty">${t('noJournal')}</div>`}</section>`; }).join('')}`;
  }
  function viewMenu() {
    const mine = kids();
    return `${[1, 2, 3, 4, 5].map(d => { const day = S.menu && S.menu[d]; if (!day) return '';
      return `<section class="card" style="margin-bottom:12px"><b>${T[lang].days[d]}</b>${['breakfast', 'lunch', 'snack'].map(m => { const it = day[m];
        const hits = mine.map(k => ({ k, h: (it.allergens || []).filter(a => (k.allergens || []).includes(a)) })).filter(x => x.h.length && x.k.schedule && x.k.schedule.days.includes(d));
        return `<div class="dom"><div class="muted" style="font-size:13px;font-weight:800">${T[lang].meals[m]}</div><div>${esc(half(it.name))}</div>${hits.map(x => `<div class="alert bad" style="margin-top:6px"><div><b>${esc(x.k.first)}:</b> ${esc((it.alt ? t('allergyHit') : t('allergyNoAlt')).replace('{al}', x.h.map(a => T[lang].al[a]).join(', ')).replace('{alt}', half(it.alt)))}</div></div>`).join('')}</div>`; }).join('')}</section>`; }).join('')}`;
  }


  /* ---------- pickup people (parent managed) ---------- */
  let P = null; // add/edit flow state
  const f2 = (k, m) => String(t(k)).replace(/\{(\w+)\}/g, (_, x) => m[x] !== undefined ? m[x] : '');
  const pface = (p, n) => p.photo ? `<img src="${esc(p.photo)}" alt="" width="${n}" height="${n}" style="width:${n}px;height:${n}px;border-radius:50%;object-fit:cover;flex:0 0 ${n}px">` : `<span aria-hidden="true" style="width:${n}px;height:${n}px;flex:0 0 ${n}px;border-radius:50%;background:#FBE3B0;display:grid;place-items:center;font-family:Fredoka,sans-serif;font-weight:700;font-size:${Math.round(n / 2.6)}px">${esc((p.name || '?').charAt(0).toUpperCase())}</span>`;
  const today = () => LFC.iso(new Date());
  const kidList = (ids) => kids().filter(k => ids.includes(k.id)).map(k => k.first).join(lang === 'es' ? ' y ' : ' and ');
  const nice = (iso, l) => new Date(iso + 'T12:00:00').toLocaleDateString((l || lang) === 'es' ? 'es-MX' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  const durText = (d) => d.dur === 'today' ? t('durToday') : d.dur === 'until' ? f2('durUntil', { d: nice(d.until) }) : t('durAlways');
  function pStatus(p) { if (p.suspended) return ['bad', t('sSusp')]; if (p.expires && p.expires < today()) return ['neutral', t('sExp')]; return p.verified ? ['ok', t('sVer')] : ['warn', t('sNew')]; }
  function viewPeople() {
    if (P) return viewFlow();
    const list = (fam.people || []).filter(p => p.active !== false && p.kids.some(id => kids().some(k => k.id === id)));
    return `<div class="card" style="margin-bottom:14px"><h2 style="font-size:24px">${t('pTitle')}</h2><p class="muted" style="margin:6px 0 12px">${t('pTxt')}</p><button class="btn primary" data-act="padd">+ ${t('pAdd')}</button></div>
    <div class="list">${list.map(p => { const st = pStatus(p);
      return `<article class="card p-card" data-pid="${p.id}"><div class="row" style="gap:12px;align-items:center">${pface(p, 56)}<div style="flex:1;min-width:0"><b style="font-size:18px">${esc(p.name)}</b><div class="muted">${esc(p.rel || '')}${p.phone ? ' · ' + esc(p.phone) : ''}</div></div></div>
        <div style="margin:10px 0 6px"><span class="pill ${st[0]}">${st[1]}</span>${p.expires && p.expires >= today() ? ` <span class="pill neutral">${p.expires === today() ? t('sToday') : t('sUntil') + ' ' + new Date(p.expires + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { month: 'short', day: 'numeric' })}</span>` : ''}</div>
        <p style="margin:0 0 10px">${esc(kidList(p.kids))}</p>
        <div class="p-actions row" style="gap:8px"><button class="btn small" data-act="pedit" data-v="${p.id}">${t('pEdit')}</button><button class="btn small" data-act="premove" data-v="${p.id}">${t('pRemove')}</button></div></article>`; }).join('')}</div>`;
  }
  function stepsBar(n) {
    const labels = [t('st1'), t('st2'), t('st3'), t('st4')];
    return `<ol class="steps" aria-label="${n}/4">${labels.map((l, i) => `<li class="${i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''}" ${i + 1 === n ? 'aria-current="step"' : ''}><span class="dot">${i + 1 < n ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : i + 1}</span><span class="lbl">${l}</span></li>`).join('')}</ol>`;
  }
  function viewFlow() {
    const d = P.data; let body = '';
    if (P.step === 'done') return `<div class="card" style="text-align:center;padding:30px 18px"><div class="done-check"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#3E6330" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h2 style="font-size:24px;margin:14px 0 6px">${esc(f2('pDoneT', { name: d.name }))}</h2><p class="muted">${t('pDoneTxt')}</p>
      <div class="row" style="justify-content:center;margin-top:16px"><button class="btn" data-act="padd">${t('pAnother')}</button><button class="btn primary" data-act="pclose">${t('pDoneBtn')}</button></div></div>`;
    if (P.edit) {
      body = kidsStep(d) ;
      return `<form id="pform" class="card"><h2 style="font-size:22px;margin-bottom:10px">${esc(f2('pEditT', { name: d.name }))}</h2>${body}<p class="p-err bad" role="alert"></p>
        <div class="sticky-cta"><button type="button" class="btn" data-act="pclose">${t('pCancel')}</button><button class="btn primary" type="submit">${t('pSaveEdit')}</button></div></form>`;
    }
    if (P.step === 1) body = `<label class="f">${t('pName')}<input class="in" name="name" value="${esc(d.name)}" autocomplete="off" required></label>
      <label class="f">${t('pRel')}<select class="in" name="rel">${T[lang].rels.map(r => `<option ${r === d.rel ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select></label>
      <label class="f">${t('pPhone')}<input class="in" name="phone" type="tel" inputmode="tel" autocomplete="off" value="${esc(d.phone)}" required></label>`;
    if (P.step === 2) body = `<h3 style="margin:0">${t('pPhotoT')}</h3><p class="muted" style="margin:4px 0 12px">${t('pPhotoTxt')}</p>
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px">${pface(d, 140)}<label class="btn">${d.photo ? t('pPhotoChange') : t('pPhotoBtn')}<input type="file" accept="image/*" capture="user" id="pphoto" style="position:absolute;width:1px;height:1px;opacity:0"></label>${d.photo ? '' : `<p class="muted" style="font-size:14px;margin:0;text-align:center">${t('pPhotoSkip')}</p>`}</div>`;
    if (P.step === 3) body = kidsStep(d);
    if (P.step === 4) body = `<div class="row" style="gap:12px;align-items:center;margin-bottom:10px">${pface(d, 64)}<div><b style="font-size:18px">${esc(d.name)}</b><div class="muted">${esc(d.rel)} · ${esc(d.phone)}</div></div></div>
      <p class="auth">${esc(f2('pAuth', { name: d.name, kids: kidList(d.kids), dur: durText(d) }))}</p>
      <label class="f">${t('pSignName')}<input class="in sig" name="sign" value="${esc(P.sign || '')}" autocomplete="name" required></label>
      <label class="row" style="gap:10px;font-weight:700;margin-top:10px;min-height:44px"><input type="checkbox" name="agree" ${P.agree ? 'checked' : ''} style="width:24px;height:24px">${t('pAgree')}</label>`;
    return `<form id="pform" class="card">${stepsBar(P.step)}<div class="p-body">${body}</div><p class="p-err bad" role="alert"></p>
      <div class="sticky-cta"><button type="button" class="btn" data-act="${P.step === 1 ? 'pclose' : 'pback'}">${P.step === 1 ? t('pCancel') : '← ' + t('pBack')}</button><button class="btn primary" type="submit">${P.step === 4 ? t('pSave') : t('pNext')}</button></div></form>`;
  }
  function kidsStep(d) {
    return `<fieldset style="border:0;padding:0;margin:0 0 12px"><legend style="font-weight:800;padding:0;margin-bottom:8px">${t('pKidsT')}</legend><div class="chips">${kids().map(k => `<label><input type="checkbox" name="kids" value="${k.id}" ${d.kids.includes(k.id) ? 'checked' : ''}>${esc(k.first)}</label>`).join('')}</div></fieldset>
      <fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:800;padding:0;margin-bottom:8px">${t('pDur')}</legend><div class="radios">${[['always', 'dAlways'], ['today', 'dToday'], ['until', 'dUntil']].map(([v, l]) => `<label class="method"><span><input type="radio" name="dur" value="${v}" ${d.dur === v ? 'checked' : ''}> ${t(l)}</span></label>`).join('')}</div>
      <input class="in" type="date" name="until" min="${today()}" value="${esc(d.until || '')}" ${d.dur === 'until' ? '' : 'hidden'} aria-label="${t('dUntil')}" style="margin-top:8px"></fieldset>`;
  }
  function readForm(form) {
    const fd = new FormData(form); const d = P.data;
    if (fd.has('name')) { d.name = fd.get('name').trim(); d.rel = fd.get('rel'); d.phone = fd.get('phone').trim(); }
    if (form.querySelector('[name=kids]')) { d.kids = fd.getAll('kids'); d.dur = fd.get('dur') || 'always'; d.until = fd.get('until') || ''; }
    if (fd.has('sign')) { P.sign = fd.get('sign').trim(); P.agree = !!fd.get('agree'); }
  }
  function validate() {
    const d = P.data;
    if (P.step === 1 && (d.name.split(/\s+/).filter(Boolean).length < 2 || d.phone.replace(/\D/g, '').length < 7)) return t('pErrName');
    if ((P.step === 3 || P.edit) && !d.kids.length) return t('pErrKids');
    if ((P.step === 3 || P.edit) && d.dur === 'until' && !d.until) return t('pErrDate');
    if (P.step === 4 && (P.sign.length < 5 || !P.agree)) return t('pErrSign');
    return '';
  }
  const expiresOf = (d) => d.dur === 'today' ? today() : d.dur === 'until' ? d.until : null;
  function bindPeople() {
    const form = document.getElementById('pform'); if (!form) return;
    form.addEventListener('change', (e) => { if (e.target.name === 'dur') { const u = form.querySelector('[name=until]'); u.hidden = e.target.value !== 'until'; if (!u.hidden) u.focus(); } });
    const ph = document.getElementById('pphoto');
    if (ph) ph.addEventListener('change', () => { const file = ph.files && ph.files[0]; if (!file || !/^image\//.test(file.type) || file.size > 15e6) return; const img = new Image(); const url = URL.createObjectURL(file);
      img.onload = () => { const n = 200; const cv = document.createElement('canvas'); cv.width = n; cv.height = n; const m = Math.min(img.width, img.height); cv.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, n, n); P.data.photo = cv.toDataURL('image/jpeg', 0.82); URL.revokeObjectURL(url); render(); }; img.src = url; });
    form.addEventListener('submit', (e) => {
      e.preventDefault(); readForm(form); const err = validate(); const box = form.querySelector('.p-err');
      if (err) { box.textContent = err; form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); return; }
      const d = P.data; const now = new Date().toISOString(); const me = P.sign || fam.name;
      if (P.edit) { const p = fam.people.find(x => x.id === P.edit); p.kids = d.kids; p.expires = expiresOf(d); p.history = p.history || []; p.history.push({ at: now, es: 'Permiso cambiado por la familia: ' + kidList(d.kids) + ', ' + T.es[d.dur === 'today' ? 'durToday' : d.dur === 'until' ? 'durUntil' : 'durAlways'].replace('{d}', d.until ? nice(d.until, 'es') : ''), en: 'Permission changed by the family: ' + kidList(d.kids) + ', ' + T.en[d.dur === 'today' ? 'durToday' : d.dur === 'until' ? 'durUntil' : 'durAlways'].replace('{d}', d.until ? nice(d.until, 'en') : '') }); persist(); P = null; toast(t('autoSet')); render(); return; }
      if (P.step < 4) { P.step++; render(); return; }
      fam.people = fam.people || [];
      fam.people.push({ id: LFC.uid(), name: d.name, rel: d.rel, phone: d.phone, photo: d.photo || '', kids: d.kids, addedBy: me, addedRole: 'parent', addedAt: now, consent: me, consentText: f2('pAuth', { name: d.name, kids: kidList(d.kids), dur: durText(d) }), expires: expiresOf(d), verified: false, active: true,
        history: [{ at: now, es: 'Agregada por ' + me + ' (firma electrónica)', en: 'Added by ' + me + ' (electronic signature)' }] });
      persist(); P.step = 'done'; render();
    });
  }
  function startAdd() { P = { step: 1, data: { name: '', rel: T[lang].rels[2], phone: '', photo: '', kids: kids().map(k => k.id), dur: 'always', until: '' }, sign: '', agree: false }; }

  function viewSign() {
    const ids = kids().map(k => k.id);
    const inc = S.incidents.filter(i => ids.includes(i.kidId)).slice().reverse();
    return `<h2 class="sec" style="margin-top:4px">${t('signT')}</h2>${inc.length ? inc.map(i => { const k = S.kids.find(x => x.id === i.kidId);
      return `<div class="card" style="margin-bottom:12px"><b>${esc(k.first)}</b> · <span class="muted">${new Date(i.date + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US')}</span><p>${esc(half(i.text))}</p>
      ${i.signedBy ? `<span class="pill ok">${t('signed')} ${esc(i.signedBy)}</span>` : `<form class="signform row" data-v="${i.id}"><p class="muted" style="width:100%;margin:0">${t('signTxt')}</p><input class="in" name="n" style="flex:1" aria-label="${t('fullName')}" placeholder="${t('fullName')}" required minlength="3"><button class="btn primary" type="submit">${t('signBtn')}</button></form>`}</div>`; }).join('') : `<div class="empty">${t('nothing')}</div>`}`;
  }

  function render() {
    document.documentElement.lang = lang;
    $('#demo-bar').textContent = t('demo');
    document.querySelectorAll('[data-act="lang"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === lang)));
    const view = $('#view');
    if (!fam) { $('#fam-name').textContent = ''; $('#tabs').hidden = true; view.innerHTML = `<div class="pinbox card"><p>${t('bad')}</p></div>`; return; }
    $('#fam-name').textContent = unlocked ? fam.name : '';
    $('#tabs').setAttribute('aria-label', t('secLbl'));
    if (!unlocked) { $('#tabs').hidden = true; view.innerHTML = viewPin(); bindPin(); return; }
    const unsigned = S.incidents.filter(i => kids().some(k => k.id === i.kidId) && !i.signedBy).length;
    const bal = LFC.balanceOf(S, fam.id);
    const urgentN = S.messages.filter(m => m.familyId === fam.id && m.urgent && !m.seen).length;
    const unreadN = (S.notifs || []).filter(n => n.familyId === fam.id && !n.read).length;
    const tabs = [['today', t('today'), unreadN], ['journal', t('journal')], ['menu', t('menu')], ['pay', t('pay'), bal > 0 ? '$' : 0], ['notice', t('notice')], ['people', t('peopleTab'), (fam.people || []).some(p => p.active !== false && !p.verified && !p.suspended) ? '!' : 0], ['msgs', t('msgs'), urgentN], ['sign', t('sign'), unsigned]];
    if (window.LFCP) LFCP.tabs(pctx(), tabs);
    $('#tabs').hidden = false;
    $('#tabs').innerHTML = tabs.map(([id, l, b]) => `<button data-act="tab" data-v="${id}" ${tab === id ? 'aria-current="page"' : ''}>${esc(l)}${b ? ` <span class="badge">${b}</span>` : ''}</button>`).join('') + `<button data-act="lock">${t('lock')}</button>`;
    const core = { today: viewToday, journal: viewJournal, menu: viewMenu, pay: viewPay, notice: viewNotice, people: viewPeople, msgs: viewMsgs, sign: viewSign };
    view.innerHTML = (window.LFCP && LFCP.top[tab] ? LFCP.top[tab](pctx()) : '') + (core[tab] ? core[tab]() : window.LFCP && LFCP.views[tab] ? LFCP.views[tab](pctx()) : viewToday()) + (window.LFCP && LFCP.extra[tab] ? LFCP.extra[tab](pctx()) : '');
    if (tab === 'people') bindPeople();
    if (tab === 'msgs') { let ch = false; S.messages.forEach(m => { if (m.familyId === fam.id && m.urgent && !m.seen) { m.seen = true; ch = true; } }); if (ch) persist(); }
    if (render.swap) { view.classList.remove('swap'); void view.offsetWidth; view.classList.add('swap'); render.swap = false; }
    bind();
    if (window.LFCP) LFCP.after(pctx(), tab);
  }

  function bindPin() {
    $('#pinform').addEventListener('submit', (e) => {
      e.preventDefault();
      if (Date.now() < lockedUntil) { $('#view').innerHTML = viewPin(t('pinLock')); bindPin(); return; }
      if ($('#pin').value === fam.pin) { tries = 0; lockedUntil = 0; saveTries(); unlocked = true; try { sessionStorage.setItem('lfc-unlock', tok); } catch (x) { } render(); }
      else { tries++; if (tries >= 5) { lockedUntil = Date.now() + 60000; tries = 0; } saveTries(); $('#view').innerHTML = viewPin(Date.now() < lockedUntil ? t('pinLock') : t('pinBad')); bindPin(); }
    });
  }

  function bind() {
    const nf = $('#nform');
    if (nf) {
      const sync = () => { const v = $('#ntype').value; $('#f-time').hidden = v !== 'late'; $('#f-who').hidden = v !== 'pickup'; $('#f-who input').required = v === 'pickup'; };
      $('#ntype').addEventListener('change', sync); sync();
      nf.addEventListener('submit', (e) => {
        e.preventDefault(); const f = new FormData(nf); const type = f.get('type');
        const n = { id: LFC.uid(), familyId: fam.id, kidId: f.get('kid'), date: LFC.iso(new Date()), type, time: f.get('time') || '', who: (f.get('who') || '').trim(), note: (f.get('note') || '').trim(), created: new Date().toISOString() };
        if (type === 'pickup') { const a = new Uint32Array(1); crypto.getRandomValues(a); n.code = String(100000 + (a[0] % 900000)); lastCode = n.code; } else lastCode = null;
        S.notices.push(n); persist(); toast(t('sent')); render();
      });
    }
    const mf = $('#mform');
    if (mf) mf.addEventListener('submit', (e) => { e.preventDefault(); const txt = new FormData(mf).get('m').trim(); if (!txt) return; S.messages.push({ id: LFC.uid(), familyId: fam.id, from: 'parent', at: new Date().toISOString(), text: txt, read: false }); persist(); render(); });
    document.querySelectorAll('.signform').forEach(sf => sf.addEventListener('submit', (e) => {
      e.preventDefault(); const i = S.incidents.find(x => x.id === sf.dataset.v); const n = new FormData(sf).get('n').trim();
      if (i && n.length >= 3) { i.signedBy = n; i.signedAt = new Date().toISOString(); persist(); render(); }
    }));
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act, v = b.dataset.v;
    if (window.LFCP && LFCP.actions[a]) { LFCP.actions[a](pctx(), v, b, e); return; }
    if (a === 'lang') { lang = v; try { localStorage.setItem('lfc-parent-lang', v); } catch (x) { } render(); }
    else if (a === 'tab') { reload(); render.swap = true; P = null; tab = v; if (v !== 'notice') lastCode = null; render(); window.scrollTo(0, 0); }
    else if (a === 'lock' && window.LFC_CLOUD) { window.LFCPB && LFCPB.lock(); }
    else if (a === 'lock') { unlocked = false; try { sessionStorage.removeItem('lfc-unlock'); } catch (x) { } render(); }
    else if (a === 'day') { const d = LFC.addDays(new Date(day + 'T12:00:00'), Number(v)); day = LFC.iso(d); render(); }
    else if (a === 'paynow') {
      const bal = LFC.balanceOf(S, fam.id); if (bal <= 0) return;
      const fee = payMethod === 'card' && S.settings.passCardFee ? LFC.processingFee(bal, 'card') : 0;
      S.ledger.push({ id: LFC.uid(), familyId: fam.id, date: LFC.iso(new Date()), type: 'payment', amount: -bal, method: payMethod, desc: lang === 'es' ? 'Pago en línea' : 'Online payment', fee: fee || LFC.processingFee(bal, payMethod), feePaidByFamily: fee });
      persist(); toast(t('paid')); render();
    }
    else if (a === 'padd') { startAdd(); render(); window.scrollTo(0, 0); }
    else if (a === 'pback') { const f = document.getElementById('pform'); if (f) readForm(f); P.step = Math.max(1, P.step - 1); render(); }
    else if (a === 'pclose') { P = null; render(); }
    else if (a === 'pedit') { const p = (fam.people || []).find(x => x.id === v); if (!p) return; P = { edit: p.id, data: { name: p.name, kids: p.kids.slice(), dur: !p.expires ? 'always' : p.expires === LFC.iso(new Date()) ? 'today' : 'until', until: p.expires || '' } }; render(); }
    else if (a === 'premove') { const card = b.closest('.p-card'); const p = (fam.people || []).find(x => x.id === v); if (!p || !card) return; card.querySelector('.p-actions').innerHTML = `<p style="margin:0 0 8px;width:100%">${esc(f2('pRemoveQ', { name: p.name }))}</p><button class="btn small" data-act="pnoremove">${t('pCancel')}</button><button class="btn small primary" data-act="pyesremove" data-v="${p.id}">${t('pRemoveYes')}</button>`; card.querySelector('[data-act=pyesremove]').focus(); }
    else if (a === 'pnoremove') { render(); }
    else if (a === 'pyesremove') { const p = (fam.people || []).find(x => x.id === v); if (!p) return; p.active = false; p.history = p.history || []; p.history.push({ at: new Date().toISOString(), es: 'Quitada por la familia', en: 'Removed by the family' }); persist();
      const card = b.closest('.p-card'); const done = () => { toast(t('pRemoved')); render(); };
      if (card && card.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) card.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.96) translateY(-6px)' }], { duration: 260, easing: 'ease-in' }).onfinish = done; else done(); }
    else if (a === 'stmt') {
      const year = String(new Date().getFullYear());
      const paid = S.ledger.filter(e => e.familyId === fam.id && e.type === 'payment' && e.date.startsWith(year)).reduce((x, e) => x - e.amount, 0);
      const r = S.settings;
      $('#stmt').innerHTML = `<div class="card" style="margin-top:14px"><h2>${t('stmt')} ${year}</h2><p><b>${esc(r.providerName)}</b><br>${esc(r.providerAddress)}${/X/.test(r.ein || 'X') ? '' : '<br>EIN: ' + esc(r.ein)}</p>
        <p>${esc(fam.name)}: ${kids().map(k => esc(k.first + ' ' + k.last)).join(', ')}</p><p style="font-size:22px">${t('stmtPaid')} ${year}: <b>${money(paid)}</b></p><p class="muted" style="font-size:13px">${t('stmtNote')}</p>
        <button class="btn small noprint" onclick="window.print()">${t('print')}</button></div>`;
    }
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.act === 'pm') { payMethod = el.value; render(); }
    else if (el.dataset.act === 'auto') { fam.autopay = el.value || null; persist(); toast(t('autoSet')); }
  });

  // live updates when the admin changes data in another tab of this browser
  window.addEventListener('storage', (e) => { if (e.key === 'lfc-admin-v1' && !document.activeElement.closest('form')) { reload(); render(); } });
  render();
})();
