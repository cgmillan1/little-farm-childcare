/* Tiny Supabase client (auth + RPC + select + functions) with fetch only. */
(function () {
  const C = window.LFC_CONFIG || {};
  const SK = 'lfc-session';
  let sess = null;
  try { sess = JSON.parse(localStorage.getItem(SK) || 'null'); } catch (e) { sess = null; }

  function headers(withUser) {
    return { apikey: C.key, 'Content-Type': 'application/json', Authorization: 'Bearer ' + (withUser && sess ? sess.access_token : C.key) };
  }
  async function req(path, opt, tries) {
    let r;
    try { r = await fetch(C.url + path, opt); }
    catch (e) { if ((tries || 0) < 2) { await new Promise(ok => setTimeout(ok, 800)); return req(path, opt, (tries || 0) + 1); } const x = new Error('offline'); x.offline = true; throw x; }
    const txt = await r.text(); let j = null;
    try { j = txt ? JSON.parse(txt) : null; } catch (e) { j = txt; }
    if (!r.ok) { const err = new Error((j && (j.message || j.error_description || j.msg || j.error)) || ('HTTP ' + r.status)); err.status = r.status; err.body = j; throw err; }
    return j;
  }
  function store(j) {
    sess = { access_token: j.access_token, refresh_token: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000, user: j.user || (sess && sess.user) || null };
    try { localStorage.setItem(SK, JSON.stringify(sess)); } catch (e) { }
    return sess;
  }
  function clear() { sess = null; try { localStorage.removeItem(SK); } catch (e) { } }
  async function fresh() {
    if (!sess) return null;
    if (Date.now() > sess.exp - 60000) {
      try { store(await req('/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: headers(false), body: JSON.stringify({ refresh_token: sess.refresh_token }) })); }
      catch (e) { if (e.status === 400 || e.status === 401) clear(); throw e; }
    }
    return sess;
  }
  async function authed() { await fresh(); return headers(true); }

  // links from Supabase emails arrive as #access_token=...&type=recovery|signup|invite
  function fromHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    if (!h.get('access_token')) return null;
    store({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: Number(h.get('expires_in')) || 3600 });
    history.replaceState(null, '', location.pathname + location.search);
    return h.get('type') || 'link';
  }

  window.SB = {
    get session() { return sess; },
    fromHash,
    async signIn(email, password) { return store(await req('/auth/v1/token?grant_type=password', { method: 'POST', headers: headers(false), body: JSON.stringify({ email, password }) })); },
    async signUp(email, password) {
      const j = await req('/auth/v1/signup?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { method: 'POST', headers: headers(false), body: JSON.stringify({ email, password }) });
      if (j && j.access_token) { store(j); return { session: true }; }
      return { confirm: true };
    },
    async recover(email) { return req('/auth/v1/recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { method: 'POST', headers: headers(false), body: JSON.stringify({ email }) }); },
    async setPassword(password) { return req('/auth/v1/user', { method: 'PUT', headers: await authed(), body: JSON.stringify({ password }) }); },
    async user() { return req('/auth/v1/user', { headers: await authed() }); },
    async signOut() { try { await req('/auth/v1/logout', { method: 'POST', headers: await authed() }); } catch (e) { } clear(); },
    async rpc(fn, args, asUser) { return req('/rest/v1/rpc/' + fn, { method: 'POST', headers: asUser === false ? headers(false) : await authed(), body: JSON.stringify(args || {}) }); },
    async select(table, query) { return req('/rest/v1/' + table + '?' + (query || 'select=*'), { headers: await authed() }); },
    async fn(name, body, asUser) { return req('/functions/v1/' + name, { method: 'POST', headers: asUser === false ? headers(false) : await authed(), body: JSON.stringify(body || {}) }); }
  };
})();
