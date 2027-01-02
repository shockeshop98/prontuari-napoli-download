/* Versione dell'APK pubblicato, distinta dalla versione web. */
(function () {
  'use strict';
  const badges = Array.from(document.querySelectorAll('[data-apk-version]'));
  if (!badges.length) return;
  const key = 'prontuari-napoli-latest-apk-v1';
  const valid = f => !!f && Number.isSafeInteger(f.versionCode) && f.versionCode > 0 &&
    typeof f.versionName === 'string' && /^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(f.versionName) &&
    f.file === 'Prontuari-Napoli.apk';
  let last = badges[0].dataset.apkVersion;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (valid(saved)) last = saved.versionName;
  } catch (_) {}
  function show(verified) {
    badges.forEach(b => {
      b.textContent = (verified ? '' : 'Ultima nota: ') + 'v' + last;
      b.title = verified ? 'Versione APK disponibile' : 'Versione non verificata online';
    });
  }
  async function check() {
    show(false);
    try {
      const url = 'https://raw.githubusercontent.com/shockeshop98/prontuari-napoli-download/main/latest.json?t=' + Date.now();
      const r = await fetch(url, {cache:'no-store', signal:typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(6000) : undefined});
      if (!r.ok) throw Error('Feed non disponibile');
      const feed = await r.json();
      if (!valid(feed)) throw Error('Feed non valido');
      last = feed.versionName;
      try { localStorage.setItem(key, JSON.stringify(feed)); } catch (_) {}
      show(true);
    } catch (_) { show(false); }
  }
  check();
  window.addEventListener('online', check);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
})();
