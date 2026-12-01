/* Little Farm: pickup people managed by parents, reviewed by staff (admin side). */
(function () {
  const X = window.LFCX;
  Object.assign(X.T.es, {
    nav_pickups: 'Recogidas', pu_title: 'Personas autorizadas para recoger', pu_txt: 'Los papás agregan y quitan a las personas desde su link. Aquí las ves para comprobar quiénes son. Cuando alguien nuevo recoge por primera vez, el kiosko pide revisar su identificación.',
    pu_all: 'Todas', pu_new: 'Sin verificar', pu_temp: 'Temporales', pu_susp: 'Suspendidas', pu_search: 'Buscar persona o familia',
    pu_verified: 'Identificación revisada', pu_unverified: 'Sin verificar', pu_suspended: 'Suspendida', pu_expired: 'Vencida', pu_until: 'Hasta', pu_forever: 'Sin fecha de fin', pu_today: 'Solo hoy',
    pu_addedBy: 'Agregada por', pu_parent: 'papá o mamá', pu_staff: 'Little Farm', pu_kids: 'Puede recoger a', pu_consent: 'Autorizó', pu_verify: 'Verificar identidad', pu_suspend: 'Suspender', pu_reactivate: 'Reactivar', pu_history: 'Historial', pu_call: 'Llamar',
    pu_vTitle: 'Verificar identidad', pu_vTxt: 'Compara a la persona con su foto y con una identificación con foto (licencia, pasaporte o ID). No guardes el número de la identificación.', pu_vCheck: 'Revisé una identificación con foto y coincide', pu_vBy: 'Revisó', pu_vSave: 'Marcar como verificada',
    pu_sTitle: 'Suspender a esta persona', pu_sTxt: 'No podrá recoger hasta que la reactives. Avisamos a la familia.', pu_sReason: 'Motivo', pu_sSave: 'Suspender',
    pu_add: 'Agregar por autorización escrita', pu_addTxt: 'Solo si un papá firmó una autorización en papel. Lo normal es que la agreguen ellos desde su link.', pu_family: 'Familia', pu_name: 'Nombre completo', pu_rel: 'Parentesco', pu_phone: 'Teléfono', pu_photo: 'Foto', pu_end: 'Hasta (vacío = sin fecha)', pu_written: 'Autorización escrita de', pu_save: 'Guardar',
    pu_none: 'Nadie en esta lista.', pu_banner: '{n} persona(s) nuevas agregadas por papás. Se verifican en su primera recogida o aquí.', pu_see: 'Ver', pu_manage: 'Ver y verificar en Recogidas', pu_profileTxt: 'Los papás manejan esta lista desde su link.',
    pu_hVerified: 'Identificación revisada por {by}', pu_hSusp: 'Suspendida por Little Farm: {r}', pu_hReact: 'Reactivada por Little Farm', pu_hStaffAdd: 'Agregada por Little Farm con autorización escrita de {who}',
    pu_nSusp: '{name} fue suspendida para recoger. Habla con Little Farm si tienes dudas.', pu_needName: 'Escribe el nombre y elige al menos un niño.'
  });
  Object.assign(X.T.en, {
    nav_pickups: 'Pickups', pu_title: 'People allowed to pick up', pu_txt: 'Parents add and remove people from their link. You see them here to check who they are. When someone new picks up for the first time, the kiosk asks staff to check their ID.',
    pu_all: 'All', pu_new: 'Not verified', pu_temp: 'Temporary', pu_susp: 'Suspended', pu_search: 'Search person or family',
    pu_verified: 'ID checked', pu_unverified: 'Not verified', pu_suspended: 'Suspended', pu_expired: 'Expired', pu_until: 'Until', pu_forever: 'No end date', pu_today: 'Today only',
    pu_addedBy: 'Added by', pu_parent: 'parent', pu_staff: 'Little Farm', pu_kids: 'Can pick up', pu_consent: 'Authorized by', pu_verify: 'Verify identity', pu_suspend: 'Suspend', pu_reactivate: 'Reactivate', pu_history: 'History', pu_call: 'Call',
    pu_vTitle: 'Verify identity', pu_vTxt: 'Compare the person with their photo and with a photo ID (license, passport or ID card). Do not save the ID number.', pu_vCheck: 'I checked a photo ID and it matches', pu_vBy: 'Checked by', pu_vSave: 'Mark as verified',
    pu_sTitle: 'Suspend this person', pu_sTxt: 'They cannot pick up until you reactivate them. We notify the family.', pu_sReason: 'Reason', pu_sSave: 'Suspend',
    pu_add: 'Add from a written authorization', pu_addTxt: 'Only if a parent signed a paper authorization. Normally parents add people from their link.', pu_family: 'Family', pu_name: 'Full name', pu_rel: 'Relationship', pu_phone: 'Phone', pu_photo: 'Photo', pu_end: 'Until (empty = no end date)', pu_written: 'Written authorization from', pu_save: 'Save',
    pu_none: 'Nobody in this list.', pu_banner: '{n} new person(s) added by parents. They get verified at their first pickup or here.', pu_see: 'See', pu_manage: 'See and verify in Pickups', pu_profileTxt: 'Parents manage this list from their link.',
    pu_hVerified: 'ID checked by {by}', pu_hSusp: 'Suspended by Little Farm: {r}', pu_hReact: 'Reactivated by Little Farm', pu_hStaffAdd: 'Added by Little Farm with written authorization from {who}',
    pu_nSusp: '{name} was suspended from picking up. Talk to Little Farm if you have questions.', pu_needName: 'Write the name and choose at least one child.'
  });
  X.nav[1].items.splice(1, 0, 'pickups');
  const fmt = (c, k, m) => String(c.t(k)).replace(/\{(\w+)\}/g, (_, x) => m[x] !== undefined ? m[x] : '');
  const all = (S) => S.families.flatMap(f => (f.people || []).map(p => ({ p, f })));
  const status = (c, p) => { const today = c.todayStr(); if (p.active === false) return ['neutral', c.lang === 'es' ? 'Quitada por la familia' : 'Removed by the family']; if (p.suspended) return ['bad', c.t('pu_suspended')]; if (p.expires && p.expires < today) return ['neutral', c.t('pu_expired')]; return p.verified ? ['ok', c.t('pu_verified')] : ['warn', c.t('pu_unverified')]; };
  const face = (c, p, n) => p.photo ? `<img src="${c.esc(p.photo)}" alt="" width="${n}" height="${n}" style="width:${n}px;height:${n}px;border-radius:50%;object-fit:cover;flex:0 0 ${n}px">` : `<span aria-hidden="true" style="width:${n}px;height:${n}px;flex:0 0 ${n}px;border-radius:50%;background:#FBE3B0;display:grid;place-items:center;font-family:Fredoka,sans-serif;font-weight:700;font-size:${Math.round(n / 2.6)}px">${c.esc((p.name || '?').charAt(0).toUpperCase())}</span>`;
  const pending = (c) => all(c.S).filter(x => !x.p.verified && !x.p.suspended && LFC.peopleActive(x.p, c.todayStr()));
  const log = (p, es, en) => { p.history = p.history || []; p.history.push({ at: new Date().toISOString(), es, en }); };

  X.badges = ((base) => (c) => Object.assign(base(c), { pickups: pending(c).length }))(X.badges);
  X.icon = ((base) => (id, size) => id === 'pickups' ? `<svg width="${size || 20}" height="${size || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6 1.4 0 2.6.4 3.6 1.2M15 17l2 2 4-4"/></svg>` : base(id, size))(X.icon);

  const baseBanner = X.todayBanner;
  X.todayBanner = (c) => { const n = pending(c).length; return (n ? `<div class="alert" style="margin-top:14px;background:#DCE5EE"><div style="flex:1">${c.esc(fmt(c, 'pu_banner', { n }))}</div><button class="btn small" data-act="tab" data-v="pickups">${c.t('pu_see')}</button></div>` : '') + baseBanner(c); };

  /* summary inside the child profile (read only) */
  X.pickupSummary = (c, k) => {
    const f = c.S.families.find(x => x.id === k.familyId); const ppl = (f && f.people || []).filter(p => p.kids.includes(k.id));
    return `<fieldset><legend>${c.t('pickups')}</legend><p class="muted" style="margin:0 0 8px;font-size:14px">${c.t('pu_profileTxt')}</p>
      <div class="list">${ppl.map(p => { const st = status(c, p); return `<div class="row" style="gap:10px">${face(c, p, 40)}<div style="flex:1;min-width:0"><b>${c.esc(p.name)}</b> <span class="muted">${c.esc(p.rel || '')}</span></div><span class="pill ${st[0]}">${st[1]}</span></div>`; }).join('') || `<div class="empty">${c.t('pu_none')}</div>`}</div>
      <button type="button" class="btn small" style="margin-top:10px" data-act="gopickups" data-v="${c.esc(k.familyId || '')}">${c.t('pu_manage')}</button></fieldset>`;
  };
  X.actions.gopickups = (c, famId) => { document.getElementById('dlg').close(); X.puFam = famId || ''; c.go('pickups'); };

  /* admin page */
  X.puFilter = 'all'; X.puQ = ''; X.puFam = '';
  X.views.pickups = (c) => {
    const today = c.todayStr(); const q = X.puQ.toLowerCase();
    const counts = { all: all(c.S).length, new: pending(c).length, temp: all(c.S).filter(x => x.p.expires && x.p.expires >= today).length, susp: all(c.S).filter(x => x.p.suspended).length };
    let list = all(c.S).filter(({ p, f }) => (!X.puFam || f.id === X.puFam) && (!q || (p.name + ' ' + f.name).toLowerCase().includes(q)));
    if (X.puFilter === 'new') list = list.filter(x => !x.p.verified && !x.p.suspended);
    if (X.puFilter === 'temp') list = list.filter(x => x.p.expires);
    if (X.puFilter === 'susp') list = list.filter(x => x.p.suspended);
    list.sort((a, b) => (a.p.verified ? 1 : 0) - (b.p.verified ? 1 : 0) || String(b.p.addedAt).localeCompare(String(a.p.addedAt)));
    const kidNames = (f, p) => p.kids.map(id => (c.S.kids.find(k => k.id === id) || {}).first).filter(Boolean).join(', ');
    return `<div class="row between"><h2 class="sec" style="margin:4px 0">${c.t('pu_title')}</h2><button class="btn" data-act="puadd">${c.t('pu_add')}</button></div>
    <p class="muted">${c.t('pu_txt')}</p>
    <div class="month-chips pu" role="group" aria-label="Filtro">${['all', 'new', 'temp', 'susp'].map(k => `<button data-act="pufilter" data-v="${k}" aria-pressed="${X.puFilter === k}">${c.t('pu_' + k)} · ${counts[k]}</button>`).join('')}
      ${X.puFam ? `<button data-act="pufam" data-v="" aria-pressed="true">${c.esc((c.S.families.find(f => f.id === X.puFam) || {}).name || '')} ×</button>` : ''}</div>
    <label class="f" style="margin-bottom:12px">${c.t('pu_search')}<input class="in" id="pu-q" value="${c.esc(X.puQ)}" autocomplete="off"></label>
    <div class="grid">${list.map(({ p, f }) => { const st = status(c, p);
      return `<article class="card pu-card ${p.suspended ? 'pu-off' : ''}"><div class="row" style="gap:12px;align-items:flex-start">${face(c, p, 64)}<div style="flex:1;min-width:0"><b style="font-size:18px">${c.esc(p.name)}</b><div class="muted">${c.esc(p.rel || '')}</div>
        <span class="pill ${st[0]}" style="margin-top:6px">${st[1]}</span></div></div>
        <dl class="pu-dl"><dt>${c.t('pu_kids')}</dt><dd>${c.esc(kidNames(f, p))} · ${c.esc(f.name)}</dd>
        <dt>${c.t('pu_addedBy')}</dt><dd>${c.esc(p.addedBy || '')} (${p.addedRole === 'staff' ? c.t('pu_staff') : c.t('pu_parent')}) · ${c.fmtDate(String(p.addedAt || '').slice(0, 10))}</dd>
        <dt>${c.t('pu_until')}</dt><dd>${p.expires ? (p.expires === today ? c.t('pu_today') : c.fmtDate(p.expires)) : c.t('pu_forever')}</dd>
        ${p.verified ? `<dt>${c.t('pu_verified')}</dt><dd>${c.esc(p.verifiedBy || '')} · ${c.fmtDate(String(p.verifiedAt || '').slice(0, 10))}</dd>` : ''}</dl>
        <div class="row" style="gap:8px">${p.phone ? `<a class="btn small" style="text-decoration:none;color:inherit" href="tel:${c.esc(p.phone)}">${c.t('pu_call')}</a>` : ''}
          ${!p.verified && !p.suspended ? `<button class="btn small primary" data-act="puverify" data-v="${f.id}|${p.id}">${c.t('pu_verify')}</button>` : ''}
          ${p.suspended ? `<button class="btn small" data-act="pureact" data-v="${f.id}|${p.id}">${c.t('pu_reactivate')}</button>` : `<button class="btn small" data-act="pususp" data-v="${f.id}|${p.id}">${c.t('pu_suspend')}</button>`}
          <button class="btn small" data-act="puhist" data-v="${f.id}|${p.id}" aria-expanded="false">${c.t('pu_history')}</button></div>
        <ol class="pu-hist" hidden>${(p.history || []).slice().reverse().map(h => `<li><span class="muted">${c.fmtDate(h.at.slice(0, 10))}</span> ${c.esc(c.lang === 'es' ? h.es : h.en)}</li>`).join('')}</ol></article>`; }).join('') || `<div class="empty">${c.t('pu_none')}</div>`}</div>`;
  };
  const find = (c, v) => { const [fid, pid] = v.split('|'); const f = c.S.families.find(x => x.id === fid); return { f, p: f && (f.people || []).find(x => x.id === pid) }; };
  X.actions.pufilter = (c, v) => { X.puFilter = v; c.render(); };
  X.actions.pufam = (c) => { X.puFam = ''; c.render(); };
  X.actions.puhist = (c, v, b) => { const ol = b.closest('.card').querySelector('.pu-hist'); ol.hidden = !ol.hidden; b.setAttribute('aria-expanded', String(!ol.hidden)); };
  document.addEventListener('input', (e) => { if (e.target.id !== 'pu-q') return; X.puQ = e.target.value; const pos = e.target.selectionStart; X._ctx().render(); const q = document.getElementById('pu-q'); q.focus(); q.setSelectionRange(pos, pos); });

  X.actions.puverify = (c, v) => {
    const { f, p } = find(c, v); if (!p) return;
    c.$('#dlg-body').innerHTML = `<form id="puv"><div class="row between" style="margin-bottom:12px"><h2>${c.t('pu_vTitle')}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <div class="row" style="gap:16px;align-items:center">${face(c, p, 96)}<div><b style="font-size:22px">${c.esc(p.name)}</b><div class="muted">${c.esc(p.rel || '')} · ${c.esc(f.name)}</div>${p.phone ? `<div>${c.esc(p.phone)}</div>` : ''}</div></div>
      <p>${c.t('pu_vTxt')}</p>
      <label class="row" style="gap:10px;font-weight:800;min-height:44px"><input type="checkbox" name="ok" required style="width:24px;height:24px">${c.t('pu_vCheck')}</label>
      <label class="f" style="margin:10px 0 14px">${c.t('pu_vBy')}<select class="in" name="by">${c.S.staff.map(s => `<option>${c.esc(s.name)}</option>`).join('')}</select></label>
      <button class="btn primary" type="submit">${c.t('pu_vSave')}</button></form>`;
    const d = document.getElementById('dlg'); d.showModal();
    document.getElementById('puv').addEventListener('submit', (e) => { e.preventDefault(); const by = new FormData(e.target).get('by');
      p.verified = true; p.verifiedAt = new Date().toISOString(); p.verifiedBy = by; log(p, fmt({ t: (k) => X.T.es[k] }, 'pu_hVerified', { by }), fmt({ t: (k) => X.T.en[k] }, 'pu_hVerified', { by }));
      c.persist(); d.close(); c.toast(c.t('saved')); c.render(); });
  };
  X.actions.pususp = (c, v) => {
    const { f, p } = find(c, v); if (!p) return;
    c.$('#dlg-body').innerHTML = `<form id="pus"><div class="row between" style="margin-bottom:12px"><h2>${c.t('pu_sTitle')}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <p><b>${c.esc(p.name)}</b> · ${c.esc(f.name)}</p><p class="muted">${c.t('pu_sTxt')}</p><label class="f" style="margin-bottom:14px">${c.t('pu_sReason')}<input class="in" name="r" required maxlength="140"></label><button class="btn primary" type="submit">${c.t('pu_sSave')}</button></form>`;
    const d = document.getElementById('dlg'); d.showModal();
    document.getElementById('pus').addEventListener('submit', (e) => { e.preventDefault(); const r = new FormData(e.target).get('r').trim();
      p.suspended = true; log(p, fmt({ t: (k) => X.T.es[k] }, 'pu_hSusp', { r }), fmt({ t: (k) => X.T.en[k] }, 'pu_hSusp', { r }));
      LFC.notifyFamily(c.S, f.id, fmt({ t: (k) => X.T.es[k] }, 'pu_nSusp', { name: p.name }), fmt({ t: (k) => X.T.en[k] }, 'pu_nSusp', { name: p.name }));
      c.persist(); d.close(); c.toast(c.t('saved')); c.render(); });
  };
  X.actions.pureact = (c, v) => { const { p } = find(c, v); if (!p) return; p.suspended = false; log(p, X.T.es.pu_hReact, X.T.en.pu_hReact); c.persist(); c.toast(c.t('saved')); c.render(); };
  X.actions.puadd = (c) => {
    const fams = c.S.families.filter(f => LFC.familyKids(c.S, f.id).length);
    const kidsOf = (fid) => LFC.familyKids(c.S, fid).map(k => `<label><input type="checkbox" name="kids" value="${k.id}" checked>${c.esc(k.first)}</label>`).join('');
    c.$('#dlg-body').innerHTML = `<form id="pua"><div class="row between" style="margin-bottom:12px"><h2>${c.t('pu_add')}</h2><button type="button" class="btn small" data-act="close">${c.t('cancel')}</button></div>
      <p class="muted" style="margin-top:0">${c.t('pu_addTxt')}</p>
      <div class="fgrid"><label class="f">${c.t('pu_family')}<select class="in" name="fam" id="pua-fam">${fams.map(f => `<option value="${f.id}" ${f.id === X.puFam ? 'selected' : ''}>${c.esc(f.name)}</option>`).join('')}</select></label>
      <label class="f">${c.t('pu_written')}<input class="in" name="who" required></label>
      <label class="f">${c.t('pu_name')}<input class="in" name="name" required autocomplete="off"></label><label class="f">${c.t('pu_rel')}<input class="in" name="rel"></label>
      <label class="f">${c.t('pu_phone')}<input class="in" name="phone" type="tel"></label><label class="f">${c.t('pu_end')}<input class="in" type="date" name="until" min="${c.todayStr()}"></label></div>
      <div style="margin:12px 0 6px;font-weight:700">${c.t('pu_kids')}</div><div class="chips" id="pua-kids">${kidsOf((fams.find(f => f.id === X.puFam) || fams[0] || {}).id)}</div>
      <div class="pick-row" style="margin:10px 0 14px" data-pick="0"><div class="pick-face"><span aria-hidden="true" style="width:56px;height:56px;border-radius:50%;background:#FBE3B0;display:grid;place-items:center;font-weight:800">?</span><label class="btn small" style="margin-top:6px">${c.t('pu_photo')}<input type="file" accept="image/*" data-act="pickphoto" style="position:absolute;width:1px;height:1px;opacity:0"></label><input type="hidden" name="pph"></div></div>
      <button class="btn primary" type="submit">${c.t('pu_save')}</button></form>`;
    const d = document.getElementById('dlg'); d.showModal();
    document.getElementById('pua-fam').addEventListener('change', (e) => { document.getElementById('pua-kids').innerHTML = kidsOf(e.target.value); });
    document.getElementById('pua').addEventListener('submit', (e) => { e.preventDefault(); const fd = new FormData(e.target); const kids = fd.getAll('kids'); const name = fd.get('name').trim();
      if (!name || !kids.length) { c.toast(c.t('pu_needName')); return; }
      const f = c.S.families.find(x => x.id === fd.get('fam')); f.people = f.people || []; const who = fd.get('who').trim();
      const p = { id: LFC.uid(), name, rel: fd.get('rel').trim(), phone: fd.get('phone').trim(), photo: fd.get('pph') || '', kids, addedBy: 'Little Farm', addedRole: 'staff', addedAt: new Date().toISOString(), consent: who, expires: fd.get('until') || null, verified: false, active: true, history: [] };
      log(p, fmt({ t: (k) => X.T.es[k] }, 'pu_hStaffAdd', { who }), fmt({ t: (k) => X.T.en[k] }, 'pu_hStaffAdd', { who }));
      f.people.push(p); c.persist(); d.close(); c.toast(c.t('saved')); c.render(); });
  };
})();
