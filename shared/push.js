/* Web push on this device (admin and parent portal). iPhone needs the app added to the Home Screen first (iOS 16.4+). */
(function () {
  const supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let reg = null;
  async function registration() {
    if (reg) return reg;
    reg = await navigator.serviceWorker.register(new URL('../sw.js', document.baseURI || location.href).pathname, { scope: new URL('../', location.href).pathname });
    await navigator.serviceWorker.ready; return reg;
  }
  const b64 = (s) => { const p = '='.repeat((4 - s.length % 4) % 4); const r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(r, ch => ch.charCodeAt(0)); };
  window.LFCPush = {
    supported, isIOS, standalone,
    needsInstall: isIOS && !standalone,
    async current() { if (!supported) return null; try { const r = await registration(); return await r.pushManager.getSubscription(); } catch (e) { return null; } },
    async subscribe(vapid) {
      if (!supported) throw new Error('unsupported');
      const perm = await Notification.requestPermission(); if (perm !== 'granted') throw new Error('denied');
      const r = await registration();
      const sub = await r.pushManager.getSubscription() || await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(vapid) });
      const j = sub.toJSON(); return { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth };
    },
    async unsubscribe() { const s = await this.current(); if (s) await s.unsubscribe(); },
    register: () => supported ? registration().catch(() => null) : Promise.resolve(null)
  };
})();
