/* Where the real data lives. Empty url/key = the whole app runs in demo mode (browser only).
   The key is the Supabase PUBLISHABLE key: it is safe in public code. Never put a secret or service key here. */
window.LFC_CONFIG = { url: '', key: '', vapid: '' };
(function () {
  // local tests only: a fake Supabase on this computer
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    try { const o = JSON.parse(localStorage.getItem('lfc-cloud-test') || 'null'); if (o) window.LFC_CONFIG = o; } catch (e) { }
  }
  const c = window.LFC_CONFIG;
  window.LFC_CLOUD = !!(c.url && c.key) && !/[?&]demo\b/.test(location.search);
})();
