/* Learning milestones by area, for ages 2 to 6. Areas match the Farm Journal (Utah early learning areas).
   Written by Little Farm as a simple observation guide; it is not an official assessment tool. */
window.LFC_MILESTONES = {
  levels: {
    es: ['', 'Empezando', 'En camino', 'Lo logra'],
    en: ['', 'Beginning', 'On the way', 'Got it']
  },
  items: [
    { id: 'lang1', d: 'lang', age: 2, es: 'Dice frases de 3 o 4 palabras', en: 'Says 3 to 4 word sentences' },
    { id: 'lang2', d: 'lang', age: 3, es: 'Reconoce la primera letra de su nombre', en: 'Recognizes the first letter of their name' },
    { id: 'lang3', d: 'lang', age: 4, es: 'Cuenta una historia corta en orden', en: 'Retells a short story in order' },
    { id: 'lang4', d: 'lang', age: 4, es: 'Usa palabras en español y en inglés', en: 'Uses words in Spanish and English' },
    { id: 'lang5', d: 'lang', age: 5, es: 'Escribe su nombre', en: 'Writes their name' },
    { id: 'math1', d: 'math', age: 3, es: 'Cuenta objetos hasta 10', en: 'Counts objects up to 10' },
    { id: 'math2', d: 'math', age: 4, es: 'Hace y continúa patrones (ABAB)', en: 'Makes and continues patterns (ABAB)' },
    { id: 'math3', d: 'math', age: 4, es: 'Nombra círculo, cuadrado y triángulo', en: 'Names circle, square and triangle' },
    { id: 'math4', d: 'math', age: 5, es: 'Compara: más, menos, igual', en: 'Compares: more, less, same' },
    { id: 'math5', d: 'math', age: 5, es: 'Reconoce los números hasta 20', en: 'Recognizes numbers up to 20' },
    { id: 'sci1', d: 'science', age: 3, es: 'Nombra animales de la granja y sus crías', en: 'Names farm animals and their babies' },
    { id: 'sci2', d: 'science', age: 4, es: 'Sabe qué necesita una planta para crecer', en: 'Knows what a plant needs to grow' },
    { id: 'sci3', d: 'science', age: 4, es: 'Hace preguntas y predice qué pasará', en: 'Asks questions and predicts what will happen' },
    { id: 'sci4', d: 'science', age: 5, es: 'Describe el clima y las estaciones', en: 'Describes weather and seasons' },
    { id: 'soc1', d: 'social', age: 2, es: 'Comparte y espera su turno con ayuda', en: 'Shares and takes turns with help' },
    { id: 'soc2', d: 'social', age: 3, es: 'Nombra cómo se siente', en: 'Names how they feel' },
    { id: 'soc3', d: 'social', age: 4, es: 'Resuelve un problema con un amigo usando palabras', en: 'Solves a problem with a friend using words' },
    { id: 'soc4', d: 'social', age: 4, es: 'Sigue la rutina del día sin recordatorios', en: 'Follows the daily routine without reminders' },
    { id: 'phy1', d: 'physical', age: 2, es: 'Se lava las manos solo', en: 'Washes hands on their own' },
    { id: 'phy2', d: 'physical', age: 3, es: 'Brinca con los dos pies', en: 'Jumps with both feet' },
    { id: 'phy3', d: 'physical', age: 4, es: 'Usa tijeras para cortar una línea', en: 'Uses scissors to cut a line' },
    { id: 'phy4', d: 'physical', age: 5, es: 'Se viste y se pone los zapatos solo', en: 'Gets dressed and puts on shoes alone' },
    { id: 'art1', d: 'arts', age: 3, es: 'Dibuja figuras con intención', en: 'Draws shapes on purpose' },
    { id: 'art2', d: 'arts', age: 4, es: 'Canta canciones y sigue el ritmo', en: 'Sings songs and keeps the beat' },
    { id: 'art3', d: 'arts', age: 4, es: 'Juega a ser alguien más (juego simbólico)', en: 'Pretend play as someone else' },
    { id: 'art4', d: 'arts', age: 5, es: 'Explica lo que creó', en: 'Explains what they made' }
  ],
  domains: ['lang', 'math', 'science', 'social', 'physical', 'arts'],
  // latest record per milestone for a child
  latest(progress, kidId) {
    const m = {};
    (progress || []).filter(p => p.kidId === kidId).sort((a, b) => a.date.localeCompare(b.date)).forEach(p => { m[p.mid] = p; });
    return m;
  },
  // milestones that fit the child's age (one year younger to one year older)
  forAge(age) { return this.items.filter(i => i.age >= Math.max(2, Math.min(age, 6) - 1) && i.age <= Math.max(3, age + 1)); }
};

/* friendly report for families, same in the admin and the parent portal */
window.LFC_REPORT = function (S, k, lang, esc, ageOf) {
  const MS = window.LFC_MILESTONES;
  const T = {
    es: { title: 'Así va {kid}', got: 'Ya lo logra', way: 'Va en camino', next: 'Lo que vamos a practicar', home: 'Ideas para casa',
      tips: { lang: 'Lean un cuento y pregúntenle qué pasó primero y después.', math: 'Cuenten cosas de la casa: cucharas, zapatos, escalones.', science: 'Rieguen una planta juntos y miren cómo cambia.', social: 'Pregúntenle cómo se sintió hoy y por qué.', physical: 'Déjenle vestirse solo aunque tarde un poco más.', arts: 'Pongan música y bailen siguiendo el ritmo.' } },
    en: { title: 'How {kid} is doing', got: 'Got it', way: 'On the way', next: 'What we will practice', home: 'Ideas for home',
      tips: { lang: 'Read a story and ask what happened first and next.', math: 'Count things at home: spoons, shoes, stairs.', science: 'Water a plant together and watch it change.', social: 'Ask how they felt today and why.', physical: 'Let them get dressed alone, even if it takes longer.', arts: 'Play music and dance to the beat.' } }
  }[lang === 'en' ? 'en' : 'es'];
  const latest = MS.latest(S.progress, k.id); const items = MS.forAge(ageOf(k.dob));
  const name = (i) => esc(lang === 'en' ? i.en : i.es);
  const got = items.filter(i => latest[i.id] && latest[i.id].level === 3), way = items.filter(i => latest[i.id] && latest[i.id].level === 2);
  const next = items.filter(i => !latest[i.id] || latest[i.id].level === 1).slice(0, 4);
  const doms = [...new Set(next.map(i => i.d))].slice(0, 3);
  const list = (a) => a.length ? `<ul>${a.map(i => `<li>${name(i)}</li>`).join('')}</ul>` : '<p class="muted">-</p>';
  return `<div class="lr-report"><h2>${esc(T.title.replace('{kid}', k.first))}</h2><h3>${T.got}</h3>${list(got)}<h3>${T.way}</h3>${list(way)}<h3>${T.next}</h3>${list(next)}
    ${doms.length ? `<h3>${T.home}</h3><ul>${doms.map(d => `<li>${esc(T.tips[d])}</li>`).join('')}</ul>` : ''}</div>`;
};
