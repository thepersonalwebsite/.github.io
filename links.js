/* Personal links: joshuadaniels.com/<name> shows the deck with a quiet "For <name>" line,
   and reports which slides were reached and for how long.
   It never reads anything typed on the site, and never runs on the Private access page. */
(() => {
  const API = 'https://pensieve.realjoshuadaniels.workers.dev';
  const hash = location.hash;
  if (hash === '#self') { // Josh's own browsers: never counted
    try { localStorage.setItem('pensieve-self', '1'); } catch (e) {}
    history.replaceState(null, '', location.pathname);
    return;
  }
  const slug = location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!/^[a-z0-9-]{2,40}$/.test(slug)) return;

  let self = false;
  try { self = localStorage.getItem('pensieve-self') === '1'; } catch (e) {}
  const quiet = self || hash === '#preview' || navigator.webdriver;

  // 404.html usually knows the name already and has written "For <name>" into the page.
  const known = typeof window.__pvLabel === 'string' ? Promise.resolve(window.__pvLabel ? { label: window.__pvLabel } : null)
    : fetch(API + '/v1/l/' + slug, { credentials: 'omit' }).then(r => (r.ok ? r.json() : null));
  known
    .then(d => { if (d && d.label) { show(d.label); if (!quiet) track(); } })
    .catch(() => {});

  function show(label) {
    const stage = document.querySelector('#hero .stage');
    if (!stage || stage.querySelector('.for')) return;
    const el = document.createElement('div');
    el.className = 'lb for';
    el.textContent = 'For ' + label;
    stage.appendChild(el);
  }

  function track() {
    const rid = () => { const a = crypto.getRandomValues(new Uint8Array(16)); return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
    const keep = (store, key) => { try { let v = store.getItem(key); if (!v) { v = rid(); store.setItem(key, v); } return v; } catch (e) { return rid(); } };
    const device = keep(localStorage, 'pensieve-d');
    const visit = keep(sessionStorage, 'pensieve-v-' + slug); // a reload continues the same visit

    const pg = document.getElementById('pg');
    const total = document.querySelectorAll('#deck > section').length || 9;
    const R = { I: 1, V: 5, X: 10 };
    const fromRoman = s => { let n = 0; for (let i = 0; i < s.length; i++) { const v = R[s[i]] || 0, w = R[s[i + 1]] || 0; n += v < w ? -v : v; } return n; };
    let cur = 1, max = 1, ms = 0, opened = false, dirty = false, seenMs = 0, touched = false;
    const slides = new Array(total).fill(0);
    let lastAct = Date.now();

    const send = () => {
      if (!opened) return;
      const body = JSON.stringify({ slug, visit, device, total, max, ms, slides });
      dirty = false;
      if (!(navigator.sendBeacon && navigator.sendBeacon(API + '/v1/hit', body))) {
        fetch(API + '/v1/hit', { method: 'POST', body, keepalive: true, credentials: 'omit', headers: { 'content-type': 'text/plain' } }).catch(() => {});
      }
    };
    const open = () => { if (opened) return; opened = true; send(); };

    const readSlide = () => {
      const n = Math.max(1, Math.min(total, fromRoman((pg && pg.textContent || 'I').trim())));
      if (n !== cur) { cur = n; if (n > max) { max = n; dirty = true; clearTimeout(readSlide.t); readSlide.t = setTimeout(send, 1500); } }
    };
    if (pg) new MutationObserver(readSlide).observe(pg, { childList: true, characterData: true, subtree: true });

    const act = () => { lastAct = Date.now(); if (!touched) { touched = true; open(); } };
    const deck = document.getElementById('deck');
    if (deck) deck.addEventListener('scroll', act, { passive: true });
    ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(t => addEventListener(t, act, { passive: true, capture: true }));
    let mm = 0; addEventListener('mousemove', () => { if (++mm > 3) act(); }, { passive: true });

    let tick = 0;
    setInterval(() => {
      const away = document.visibilityState !== 'visible' || location.hash === '#private';
      if (away) return;
      seenMs += 1000;
      if (!opened && seenMs >= 3000) open(); // a real, visible browser for three seconds
      if (Date.now() - lastAct < 90000) { ms += 1000; slides[cur - 1] += 1000; dirty = true; }
      if (opened && dirty && ++tick % 20 === 0) send();
    }, 1000);

    const flush = () => { if (opened) send(); };
    addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
    addEventListener('pagehide', flush);
  }
})();
