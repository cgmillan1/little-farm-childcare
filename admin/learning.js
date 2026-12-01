/* Little Farm: learning portfolio. Staff mark each milestone as Beginning / On the way / Got it over time;
   families see the progress in their link and get a friendly report. */
(function () {
  const X = window.LFCX; const MS = window.LFC_MILESTONES;
  Object.assign(X.T.es, {
    nav_learning: 'Aprendizaje', lr_title: 'Portafolio de aprendizaje', lr_txt: 'Toca el nivel de cada logro cuando lo observes. Se guarda con la fecha y la familia ve el avance en su link.',
    lr_pick: 'Niño', lr_got: 'logrados', lr_hist: 'Historial', lr_report: 'Reporte para la familia', lr_share: 'Avisar a la familia', lr_shared: 'Avisamos a la familia', lr_none: 'Todavía no hay observaciones.', lr_note: 'Nota de lo que viste (opcional)',
    lr_rTitle: 'Así va {kid}', lr_rGot: 'Ya lo logra', lr_rWay: 'Va en camino', lr_rNext: 'Lo que vamos a practicar', lr_rHome: 'Ideas para casa', lr_rWords: 'Palabras de la semana', lr_print: 'Imprimir / PDF', lr_age: '{n} años',
    lr_nShare: 'Hay un reporte nuevo de lo que está aprendiendo {kid}. Míralo en tu link, en Diario.', lr_obs: 'observaciones', lr_noKids: 'Agrega niños primero.',
    lr_tips: { lang: 'Lean un cuento y pregúntenle qué pasó primero y después.', math: 'Cuenten cosas de la casa: cucharas, zapatos, escalones.', science: 'Rieguen una planta juntos y miren cómo cambia.', social: 'Pregúntenle cómo se sintió hoy y por qué.', physical: 'Déjenle vestirse solo aunque tarde un poco más.', arts: 'Pongan música y bailen siguiendo el ritmo.' }
  });
  Object.assign(X.T.en, {
    nav_learning: 'Learning', lr_title: 'Learning portfolio', lr_txt: 'Tap the level of each milestone when you see it. It is saved with the date and the family sees the progress in their link.',
    lr_pick: 'Child', lr_got: 'achieved', lr_hist: 'History', lr_report: 'Family report', lr_share: 'Notify the family', lr_shared: 'Family notified', lr_none: 'No observations yet.', lr_note: 'Note on what you saw (optional)',
    lr_rTitle: 'How {kid} is doing', lr_rGot: 'Got it', lr_rWay: 'On the way', lr_rNext: 'What we will practice', lr_rHome: 'Ideas for home', lr_rWords: 'Words of the week', lr_print: 'Print / PDF', lr_age: '{n} years',
    lr_nShare: 'There is a new report on what {kid} is learning. See it in your link, under Journal.', lr_obs: 'observations', lr_noKids: 'Add children first.',
    lr_tips: { lang: 'Read a story and ask what happened first and next.', math: 'Count things at home: spoons, shoes, stairs.', science: 'Water a plant together and watch it change.', social: 'Ask how they felt today and why.', physical: 'Let them get dressed alone, even if it takes longer.', arts: 'Play music and dance to the beat.' }
  });
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => o[k] == null ? '' : o[k]);
  const ji = X.nav[0].items.indexOf('journal'); X.nav[0].items.splice(ji < 0 ? X.nav[0].items.length : ji + 1, 0, 'learning');
  X.icon = ((b) => (id, size) => id === 'learning' ? `<svg width="${size || 20}" height="${size || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>` : b(id, size))(X.icon);
  let kidSel = null;

  function summary(c, k) {
    const latest = MS.latest(c.S.progress, k.id); const items = MS.forAge(c.ageOf(k.dob));
    const by = {}; MS.domains.forEach(d => { const its = items.filter(i => i.d === d); by[d] = { total: its.length, got: its.filter(i => latest[i.id] && latest[i.id].level === 3).length, way: its.filter(i => latest[i.id] && latest[i.id].level === 2).length }; });
    return { latest, items, by };
  }
  X.views.learning = (c) => {
    const kids = c.activeKids(); if (!kids.length) return `<h2 class="sec">${c.t('lr_title')}</h2><div class="empty">${c.t('lr_noKids')}</div>`;
    if (!kidSel || !kids.some(k => k.id === kidSel)) kidSel = kids[0].id;
    const k = kids.find(x => x.id === kidSel); const { latest, items, by } = summary(c, k); const L = MS.levels[c.lang];
    const got = items.filter(i => latest[i.id] && latest[i.id].level === 3).length;
    return `<div class="row between"><h2 class="sec" style="margin:4px 0">${c.t('lr_title')}</h2><div class="row" style="gap:8px"><button class="btn" data-act="lrreport">${c.t('lr_report')}</button><button class="btn" data-act="lrshare">${c.t('lr_share')}</button></div></div>
    <p class="muted">${c.t('lr_txt')}</p>
    <div class="month-chips pu" role="group" aria-label="${c.t('lr_pick')}">${kids.map(x => `<button data-act="lrkid" data-v="${x.id}" aria-pressed="${x.id === kidSel}">${c.esc(x.first)}</button>`).join('')}</div>
    <div class="card" style="margin:12px 0"><div class="row between"><b style="font-size:20px">${c.esc(k.first + ' ' + k.last)}</b><span class="muted">${fmt(c.t('lr_age'), { n: c.ageOf(k.dob) })} · <b data-count="${got}">${got}</b> / ${items.length} ${c.t('lr_got')}</span></div>
      <div class="lr-bars">${MS.domains.map(d => { const b = by[d]; return `<div class="lr-bar"><span>${c.esc(c.t('dom')[d])}</span><div class="progress" role="img" aria-label="${b.got} / ${b.total}"><span style="width:${b.total ? Math.round(b.got / b.total * 100) : 0}%"></span><i style="width:${b.total ? Math.round(b.way / b.total * 100) : 0}%"></i></div><b>${b.got}/${b.total}</b></div>`; }).join('')}</div></div>
    ${MS.domains.map(d => { const its = items.filter(i => i.d === d); if (!its.length) return '';
      return `<h3 class="sec">${c.esc(c.t('dom')[d])}</h3><div class="list">${its.map(i => { const cur = latest[i.id]; const hist = c.S.progress.filter(p => p.kidId === k.id && p.mid === i.id).sort((a, b) => a.date.localeCompare(b.date));
        return `<div class="item lr-item"><div style="flex:1;min-width:200px"><b>${c.esc(c.lang === 'es' ? i.es : i.en)}</b>${hist.length ? `<div class="lr-dots" aria-label="${c.t('lr_hist')}">${hist.map(h => `<span class="lr-dot l${h.level}" title="${c.esc(L[h.level] + ' · ' + h.date + (h.note ? ' · ' + h.note : ''))}"></span>`).join('')}<span class="muted" style="font-size:12px">${c.fmtDate(cur.date)}</span></div>` : ''}</div>
          <div class="seg" role="group" aria-label="${c.esc(c.lang === 'es' ? i.es : i.en)}">${[1, 2, 3].map(l => `<button data-act="lrset" data-v="${i.id}|${l}" aria-pressed="${!!cur && cur.level === l}" class="l${l}">${L[l]}</button>`).join('')}</div></div>`; }).join('')}</div>`; }).join('')}`;
  };
  X.actions.lrkid = (c, v) => { kidSel = v; c.render(true); };
  X.actions.lrset = (c, v, b) => {
    const [mid, l] = v.split('|'); const level = Number(l); const today = c.todayStr();
    const same = c.S.progress.find(p => p.kidId === kidSel && p.mid === mid && p.date === today);
    const by = (c.S.staff.find(s => s.onDuty) || c.S.staff[0] || {}).name || (window.LFC_ME && LFC_ME.email) || '';
    if (same) { same.level = level; same.by = by; } else c.S.progress.push({ id: LFC.uid(), kidId: kidSel, mid, level, date: today, note: '', by });
    c.persist(); c.render();
    const nb = document.querySelector(`[data-act=lrset][data-v="${mid}|${l}"]`);
    if (nb && nb.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) nb.animate([{ transform: 'scale(.9)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
  };
  X.actions.lrshare = (c) => { const k = c.S.kids.find(x => x.id === kidSel); if (!k) return; LFC.notifyFamily(c.S, k.familyId, fmt(X.T.es.lr_nShare, { kid: k.first }), fmt(X.T.en.lr_nShare, { kid: k.first })); c.persist(); c.toast(c.t('lr_shared')); };

  X.learningReport = (S, k, lang, esc, ageOf) => window.LFC_REPORT(S, k, lang, esc, ageOf);
  X.actions.lrreport = (c) => {
    const k = c.S.kids.find(x => x.id === kidSel); if (!k) return; const f = c.S.families.find(x => x.id === k.familyId) || {}; const lang = f.lang || c.lang;
    c.$('#dlg-body').innerHTML = `<div class="row between noprint" style="margin-bottom:12px"><h2>${c.t('lr_report')}</h2><div class="row" style="gap:8px"><button class="btn small" onclick="window.print()">${c.t('lr_print')}</button><button class="btn small" data-act="close">${c.t('cancel')}</button></div></div>${X.learningReport(c.S, k, lang, c.esc, c.ageOf)}`;
    document.getElementById('dlg').showModal();
  };
})();
