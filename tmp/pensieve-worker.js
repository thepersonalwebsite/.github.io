var te=Object.defineProperty,c=(t,e)=>te(t,"name",{value:e,configurable:!0}),ae=c((t,e)=>`<svg class="${e}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><clipPath id="${t}"><circle cx="100" cy="100" r="92"/></clipPath></defs><g clip-path="url(#${t})" stroke="#fff" stroke-width="0.9" stroke-opacity="0.5" fill="none"><line x1="-38.64" y1="73.03" x2="215.68" y2="18.98"/><line x1="126.97" y1="-38.64" x2="181.02" y2="215.68"/><line x1="-30.98" y1="109.03" x2="223.33" y2="54.97"/><line x1="90.97" y1="-30.98" x2="145.03" y2="223.33"/><line x1="-23.33" y1="145.03" x2="230.98" y2="90.97"/><line x1="54.97" y1="-23.33" x2="109.03" y2="230.98"/><line x1="-15.68" y1="181.02" x2="238.64" y2="126.97"/><line x1="18.98" y1="-15.68" x2="73.03" y2="238.64"/></g><circle cx="100" cy="100" r="92" fill="none" stroke="#fff" stroke-width="1.6"/></svg>`,"SYMBOL"),ie=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#000"/><circle cx="100" cy="100" r="80" fill="none" stroke="#fff" stroke-width="10"/></svg>')}`,se=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#000000">
<title>Pensieve</title>
<link rel="icon" href="${ie}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Display:wght@300;400;600&family=Noto+Serif:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--display:"Noto Serif Display","Times New Roman",Times,serif;--text:"Noto Serif","Times New Roman",Times,serif;--pad:clamp(24px,7vw,120px);--gray:#b4b4b4;--dim:#5c5c5c;--rule:#2e2e2e}
*{box-sizing:border-box;min-width:0}
html,body{margin:0;background:#000;color:#fff;font-family:var(--text);-webkit-font-smoothing:antialiased}
::selection{background:#fff;color:#000}
a{color:inherit}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
.wm{font-weight:700;text-transform:uppercase;letter-spacing:.3em}
.lb{font-weight:600;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--gray)}
button.lb,a.lb{color:var(--gray);text-decoration:none;transition:color .3s}
button.lb:hover,a.lb:hover,button.lb:focus-visible,a.lb:focus-visible{color:#fff;outline:0;text-decoration:underline;text-underline-offset:5px}
.mast{position:fixed;inset:0 0 auto;z-index:5;display:flex;justify-content:space-between;align-items:center;padding:28px var(--pad);background:#000}
.mast .wm{font-size:15px;text-decoration:none}
.mast nav{display:flex;gap:32px}
.mast nav .lb{color:#fff}
.mast[hidden]{display:none}
main{padding:132px var(--pad) 120px;max-width:1240px}
.view{animation:in .8s ease both}
@keyframes in{from{opacity:0}to{opacity:1}}
h1{margin:0;font-family:var(--display);font-weight:600;letter-spacing:-.025em;line-height:1.1;font-size:clamp(44px,6vw,88px)}
h2{margin:0;font-family:var(--display);font-weight:400;letter-spacing:-.015em;line-height:1.2;font-size:clamp(24px,2.4vw,32px)}

/* doors: login and setup */
.door{min-height:100vh;min-height:100svh;display:grid;place-items:center;padding:0 var(--pad)}
.door .inner{display:flex;flex-direction:column;align-items:center;width:min(320px,80vw)}
.gsym{width:clamp(150px,26vh,230px);height:auto;display:block;margin-bottom:56px}
.say{font-family:var(--display);font-size:22px;line-height:1.35;min-height:30px;margin-bottom:14px;text-align:center}
.say:empty::after{content:"\\00a0"}
.u{width:100%;background:transparent;border:0;border-bottom:1px solid #fff;color:#fff;font-family:var(--display);font-size:22px;padding:6px 0;outline:0;border-radius:0;caret-color:#fff}
.u.pw{letter-spacing:.2em;text-align:center}
.u::placeholder{color:var(--dim);letter-spacing:normal}
.u:disabled{border-bottom-color:#3a3a3a}
.field{width:100%;margin-top:28px}
.field .lb{display:block;margin-bottom:6px}
.cta{display:inline-block;padding:16px 26px;border:1px solid #fff;color:#fff;text-decoration:none;font-weight:600;font-size:12px;letter-spacing:.2em;text-transform:uppercase;transition:background .3s,color .3s;white-space:nowrap}
.cta:hover,.cta:focus-visible{background:#fff;color:#000;outline:0}
.cta:disabled{opacity:.4;pointer-events:none}

/* list */
.new{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) auto;gap:28px;align-items:end;margin:56px 0 0}
.new .lb{display:block;margin-bottom:6px}
.slug{margin-top:10px;font-size:15px;color:var(--gray);min-height:24px;overflow-wrap:anywhere}
.slug b{color:#fff;font-weight:400}
.note{font-size:15px;color:var(--gray);margin-top:18px;min-height:24px}
.ledger{list-style:none;margin:72px 0 0;padding:0}
.ledger>li{border-top:1px solid var(--rule)}
.ledger>li:last-child{border-bottom:1px solid var(--rule)}
.row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,auto);gap:12px 40px;align-items:center;padding:26px 0;width:100%;text-align:left;text-decoration:none}
a.row:hover .who,a.row:focus-visible .who{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:8px}
a.row:focus-visible{outline:0}
.who{font-family:var(--display);font-size:clamp(26px,2.6vw,36px);letter-spacing:-.015em;line-height:1.15}
.sub{font-size:15px;color:var(--gray);margin-top:6px;line-height:1.5;overflow-wrap:anywhere}
.stat{font-size:15px;line-height:1.6;color:var(--gray);text-align:right}
.stat .w{color:#fff}
.flag{display:inline-block;font-family:var(--text);font-weight:600;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#fff;margin-left:16px;vertical-align:.45em}
.flag.q{color:var(--gray)}
.archived .who,.archived .stat{color:var(--dim)}
.empty{margin-top:72px;font-family:var(--display);font-size:24px;color:var(--gray)}

/* detail */
.back{display:inline-block;margin-bottom:40px}
.acts{display:flex;flex-wrap:wrap;gap:12px 32px;margin-top:22px}
.linkline{font-size:17px;margin-top:18px;color:var(--gray);overflow-wrap:anywhere}
.linkline b{color:#fff;font-weight:400}
.figs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:72px;border-top:1px solid var(--rule);padding-top:28px}
.fig .n{font-family:var(--display);font-weight:300;font-size:clamp(48px,6vw,88px);letter-spacing:-.04em;line-height:1;margin-top:14px;font-variant-numeric:lining-nums}
.fig .n small{font-size:.42em;color:var(--gray);letter-spacing:-.01em}
.sec{margin-top:88px}
.slides{display:grid;grid-template-columns:repeat(var(--k,9),minmax(0,1fr));margin-top:24px;border-top:1px solid var(--rule)}
.slides div{padding:18px 0 0;font-size:15px;color:var(--gray)}
.slides div b{display:block;font-family:var(--display);font-weight:400;font-size:22px;color:#fff;margin-bottom:6px}
.slides div.off,.slides div.off b{color:var(--dim)}
.ledger.tight{margin-top:24px}
.ledger.tight .row{padding:20px 0}
.ledger.tight .who{font-size:clamp(20px,1.8vw,24px)}
.hint{font-size:15px;color:var(--gray);line-height:1.65;max-width:52ch;margin-top:18px}
.steps{list-style:none;padding:0;margin:48px 0 0;max-width:640px}
.steps li{border-top:1px solid var(--rule);padding:28px 0}
.steps li:last-child{border-bottom:1px solid var(--rule)}
.inline{display:flex;gap:24px;align-items:end;margin-top:16px}
.inline .u{font-size:18px}
.toast{position:fixed;left:50%;bottom:36px;transform:translateX(-50%);z-index:9;font-weight:600;font-size:12px;letter-spacing:.2em;text-transform:uppercase;opacity:0;transition:opacity .5s;pointer-events:none}
.toast.on{opacity:1}
@media (max-width:720px){
  .new{grid-template-columns:1fr;gap:24px}
  .new .cta{justify-self:start}
  .row{grid-template-columns:1fr}
  .stat{text-align:left}
  .figs{grid-template-columns:1fr;gap:36px}
  .slides{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:20px}
  .mast nav{gap:22px}
  .inline{flex-direction:column;align-items:stretch}
  .inline .cta{align-self:flex-start}
}
@media (prefers-reduced-motion:reduce){.view{animation:none}}
</style>
</head>
<body>
<header class="mast" hidden><a class="wm" href="#/">Pensieve</a><nav><a class="lb" href="#/telegram">Telegram</a><button class="lb" id="out" type="button">Sign out</button></nav></header>
<div id="app"></div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
{
const SITE = 'joshuadaniels.com';
const SYMBOL = ${JSON.stringify(ae("gclip","gsym"))};
const app = document.getElementById('app'), mast = document.querySelector('.mast'), toastEl = document.getElementById('toast');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const roman = n => [[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].reduce((s,[v,r])=>{while(n>=v){s+=r;n-=v}return s},'');
const dur = ms => { const s = Math.round((ms||0)/1000); if (s < 60) return s + 's'; const m = Math.floor(s/60); return m < 60 ? m + 'm ' + String(s%60).padStart(2,'0') + 's' : Math.floor(m/60) + 'h ' + (m%60) + 'm'; };
const ago = t => { if (!t) return ''; const d = (Date.now()-t)/1000; if (d < 60) return 'just now'; if (d < 3600) return Math.floor(d/60) + ' min ago'; if (d < 86400) return Math.floor(d/3600) + ' h ago'; if (d < 172800) return 'yesterday'; return new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric'}); };
const when = t => new Date(t).toLocaleString(undefined,{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const slugify = s => String(s||'').normalize('NFKD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);
let toastT;
const toast = t => { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(()=>toastEl.classList.remove('on'), 1800); };
async function api(path, opts = {}) {
  const r = await fetch('/api' + path, { method: opts.method || 'GET', headers: opts.body ? {'content-type':'application/json'} : {}, body: opts.body ? JSON.stringify(opts.body) : undefined });
  const j = await r.json().catch(()=>({}));
  if (r.status === 401) { route(); throw new Error('auth'); }
  if (!r.ok) throw Object.assign(new Error(j.error || 'error'), { status: r.status });
  return j;
}
async function copy(text) { try { await navigator.clipboard.writeText(text); toast('Copied'); } catch { prompt('Copy', text); } }
const linkOf = slug => 'https://' + SITE + '/' + slug;
let timer;
const every = (f, ms) => { clearInterval(timer); timer = setInterval(() => { if (!document.hidden) f(); }, ms); };

/* \u2500\u2500 doors \u2500\u2500 */
function login() {
  mast.hidden = true;
  app.innerHTML = '<div class="door view"><form class="inner" id="f" autocomplete="off">' + SYMBOL + '<div class="say" id="say"></div><input class="u pw" id="p" type="password" aria-label="Passphrase" autocomplete="current-password"></form></div>';
  const p = document.getElementById('p'), say = document.getElementById('say');
  p.focus();
  let tries = 0;
  document.getElementById('f').onsubmit = async e => {
    e.preventDefault(); if (!p.value || p.disabled) return;
    p.disabled = true;
    try { await api('/login', { method: 'POST', body: { passphrase: p.value } }); route(); }
    catch (err) { p.value = ''; say.textContent = err.status === 429 ? 'Vale.' : ['Non agnoscitur.','Iterum erras.'][Math.min(tries++,1)]; if (err.status !== 429) { p.disabled = false; p.focus(); } }
  };
}
function setup() {
  mast.hidden = true;
  app.innerHTML = '<div class="door view"><form class="inner" id="f" autocomplete="off">' + SYMBOL +
    '<div class="say" id="say">Begin.</div>' +
    '<label class="field"><span class="lb">Setup code</span><input class="u" id="c" autocomplete="off" spellcheck="false"></label>' +
    '<label class="field"><span class="lb">Choose a passphrase</span><input class="u" id="p1" type="password" autocomplete="new-password"></label>' +
    '<label class="field"><span class="lb">Once more</span><input class="u" id="p2" type="password" autocomplete="new-password"></label>' +
    '<div class="field"><button class="cta" type="submit">Enter</button></div></form></div>';
  const say = document.getElementById('say'), g = id => document.getElementById(id);
  g('c').focus();
  g('f').onsubmit = async e => {
    e.preventDefault();
    if (g('p1').value.length < 10) return say.textContent = 'Ten characters or more.';
    if (g('p1').value !== g('p2').value) return say.textContent = 'They differ.';
    try { await api('/setup', { method: 'POST', body: { code: g('c').value, passphrase: g('p1').value } }); location.hash = '#/telegram'; route(); }
    catch (err) { say.textContent = err.status === 403 ? 'Non agnoscitur.' : 'Something failed.'; }
  };
}

/* \u2500\u2500 list \u2500\u2500 */
function statLine(l) {
  if (!l.opens) return '<span>Not opened</span>';
  const total = l.total || 9;
  return '<span class="w">Opened ' + (l.opens === 1 ? 'once' : l.opens + ' times') + '</span> \xB7 ' + ago(l.last_open) +
    '<br>Reached ' + roman(l.furthest) + ' of ' + roman(total) + ' \xB7 ' + dur(l.ms);
}
async function list() {
  mast.hidden = false;
  app.innerHTML = '<main class="view"><div class="lb">Links</div>' +
    '<form class="new" id="f" autocomplete="off">' +
      '<label><span class="lb">Name on the deck</span><input class="u" id="label" placeholder="Beth" maxlength="40" spellcheck="false"><div class="slug" id="slug"></div></label>' +
      '<label><span class="lb">Private note</span><input class="u" id="name" placeholder="Beth Abrams, Founders Fund" maxlength="80"><div class="slug">Only you see this.</div></label>' +
      '<div><button class="cta" type="submit" id="go">Create link</button><div class="slug"></div></div>' +
    '</form><ul class="ledger" id="rows"></ul></main>';
  const label = document.getElementById('label'), slugEl = document.getElementById('slug');
  const showSlug = () => { const s = slugify(label.value); slugEl.innerHTML = s ? esc(SITE) + '/<b>' + esc(s) + '</b>' : '&nbsp;'; };
  label.oninput = showSlug; showSlug();
  document.getElementById('f').onsubmit = async e => {
    e.preventDefault(); if (!label.value.trim()) return label.focus();
    try {
      const r = await api('/links', { method: 'POST', body: { label: label.value, name: document.getElementById('name').value } });
      label.value = ''; document.getElementById('name').value = ''; showSlug();
      await copy(linkOf(r.slug)); toast('Created and copied'); draw(r.id);
    } catch (err) { toast(err.message === 'slug' ? 'Choose another name' : 'Could not create'); }
  };
  const draw = async (fresh) => {
    const { links } = await api('/links');
    const rows = document.getElementById('rows'); if (!rows) return;
    if (!links.length) { rows.outerHTML = '<p class="empty" id="rows">No links yet.</p>'; return; }
    if (rows.tagName !== 'UL') rows.outerHTML = '<ul class="ledger" id="rows"></ul>';
    document.getElementById('rows').innerHTML = links.map(l =>
      '<li class="' + (l.archived ? 'archived' : '') + '"><a class="row" href="#/l/' + l.id + '">' +
        '<div><div class="who">' + esc(l.label) + (l.new_devices ? '<span class="flag">New device</span>' : '') + (l.archived ? '<span class="flag q">Archived</span>' : '') + '</div>' +
        '<div class="sub">' + esc(SITE) + '/' + esc(l.slug) + (l.name ? ' \xB7 ' + esc(l.name) : '') + '</div></div>' +
        '<div class="stat">' + statLine(l) + '</div></a></li>').join('');
  };
  await draw();
  every(draw, 30000);
}

/* \u2500\u2500 one link \u2500\u2500 */
async function detail(id) {
  mast.hidden = false;
  const draw = async () => {
    const { link, visits, devices } = await api('/links/' + id);
    const total = Math.max(9, ...visits.map(v => v.total || 9));
    const furthest = Math.max(0, ...visits.map(v => v.max_slide));
    const ms = visits.reduce((a, v) => a + v.active_ms, 0);
    const per = Array.from({ length: total }, (_, i) => visits.reduce((a, v) => a + ((JSON.parse(v.slides || '[]')[i]) || 0), 0));
    const url = linkOf(link.slug);
    const flagged = d => !d.original && !d.same_person;
    app.innerHTML = '<main class="view">' +
      '<a class="lb back" href="#/">Links</a>' +
      '<h1>' + esc(link.label) + '</h1>' +
      '<div class="linkline">' + esc(SITE) + '/<b>' + esc(link.slug) + '</b>' + (link.name ? ' \xB7 ' + esc(link.name) : '') + '</div>' +
      '<div class="acts"><button class="lb" data-a="copy">Copy link</button><a class="lb" href="' + esc(url) + '#preview" target="_blank" rel="noopener">Preview</a>' +
        '<button class="lb" data-a="arch">' + (link.archived ? 'Restore' : 'Archive') + '</button><button class="lb" data-a="del">Delete</button></div>' +
      '<div class="figs">' +
        '<div class="fig"><div class="lb">Opens</div><div class="n">' + visits.length + '</div></div>' +
        '<div class="fig"><div class="lb">Furthest</div><div class="n">' + (furthest ? roman(furthest) + ' <small>of ' + roman(total) + '</small>' : '&middot;') + '</div></div>' +
        '<div class="fig"><div class="lb">Time</div><div class="n">' + (ms ? dur(ms) : '&middot;') + '</div></div>' +
      '</div>' +
      (visits.length ? '<div class="sec"><div class="lb">Time on each slide</div><div class="slides" style="--k:' + total + '">' +
        per.map((t, i) => '<div class="' + (t ? '' : 'off') + '"><b>' + roman(i + 1) + '</b>' + (t ? dur(t) : '&middot;') + '</div>').join('') + '</div></div>' : '') +
      '<div class="sec"><div class="lb">Visits</div>' + (visits.length ? '<ul class="ledger tight">' + visits.map(v =>
        '<li><div class="row"><div><div class="who">' + esc(when(v.started_at)) + (v.original === 0 && !v.same_person ? '<span class="flag">New device</span>' : '') + '</div>' +
        '<div class="sub">' + esc([v.kind, v.place].filter(Boolean).join(' \xB7 ')) + '</div></div>' +
        '<div class="stat">Reached ' + roman(v.max_slide) + ' of ' + roman(v.total) + '<br>' + dur(v.active_ms) + '</div></div></li>').join('') + '</ul>'
        : '<p class="hint">Not opened yet. An open is counted only when a real browser shows the deck, so link previews and mail scanners stay out.</p>') + '</div>' +
      (devices.length ? '<div class="sec"><div class="lb">Devices</div><ul class="ledger tight">' + devices.map(d =>
        '<li><div class="row"><div><div class="who">' + esc(d.kind || 'Unknown device') + (d.original ? '<span class="flag q">First</span>' : flagged(d) ? '<span class="flag">Likely forwarded</span>' : '<span class="flag q">Same person</span>') + '</div>' +
        '<div class="sub">' + esc([d.place, 'first ' + when(d.first_seen), d.visits === 1 ? '1 visit' : d.visits + ' visits'].filter(Boolean).join(' \xB7 ')) + '</div></div>' +
        '<div class="stat">' + (d.original ? '' : '<button class="lb" data-dev="' + esc(d.device) + '" data-same="' + (d.same_person ? 0 : 1) + '">' + (d.same_person ? 'Undo' : 'Mark as ' + esc(link.label)) + '</button>') + '</div></div></li>').join('') + '</ul>' +
        '<p class="hint">The first device to open a link is treated as its owner. Any other device is flagged. If it was them on a second device, mark it.</p></div>' : '') +
      '</main>';
    app.querySelector('[data-a=copy]').onclick = () => copy(url);
    app.querySelector('[data-a=arch]').onclick = async () => { await api('/links/' + id, { method: 'PATCH', body: { archived: !link.archived } }); toast(link.archived ? 'Restored' : 'Archived. The link now opens the plain deck.'); draw(); };
    app.querySelector('[data-a=del]').onclick = async () => { if (!confirm('Delete ' + link.label + ' and every visit recorded for this link? This cannot be undone.')) return; await api('/links/' + id, { method: 'DELETE' }); location.hash = '#/'; };
    app.querySelectorAll('[data-dev]').forEach(b => b.onclick = async () => { await api('/links/' + id + '/devices/' + b.dataset.dev, { method: 'PATCH', body: { same_person: b.dataset.same === '1' } }); draw(); });
  };
  await draw();
  every(draw, 30000);
}

/* \u2500\u2500 Telegram \u2500\u2500 */
async function telegram() {
  mast.hidden = false;
  const draw = async () => {
    const t = await api('/telegram');
    const start = t.bot && t.code ? 'https://t.me/' + encodeURIComponent(t.bot) + '?start=' + encodeURIComponent(t.code) : '';
    app.innerHTML = '<main class="view"><div class="lb">Telegram</div>' +
      '<h1 style="margin-top:24px">' + (t.connected ? 'Connected.' : 'A quiet ping when a link is opened.') + '</h1>' +
      (t.connected ? '<p class="hint">Pings come from @' + esc(t.bot) + '. One when a link is opened, one when someone reaches the last slide, and a flag when a new device opens a link.</p>' +
        '<div class="acts"><button class="lb" data-a="test">Send a test</button><button class="lb" data-a="off">Disconnect</button></div>'
      : '<ol class="steps">' +
        '<li><div class="lb">I</div><p class="hint">In Telegram, open @BotFather, send /newbot and give it any name. It replies with a token.</p></li>' +
        '<li><div class="lb">II</div><form class="inline" id="tf" autocomplete="off"><input class="u" id="tok" type="password" placeholder="Paste the token" spellcheck="false" autocomplete="off" style="flex:1"><button class="cta" type="submit">Save</button></form>' +
          '<p class="hint">Kept on the server only. It never reaches the site or this page again.</p></li>' +
        '<li><div class="lb">III</div>' + (start ? '<p class="hint">Open the bot and press Start. This page updates by itself.</p><div style="margin-top:16px"><a class="cta" href="' + esc(start) + '" target="_blank" rel="noopener">Open @' + esc(t.bot) + '</a></div>' : '<p class="hint">Then press Start in the bot.</p>') + '</li>' +
        '</ol>') +
      '<div class="sec"><div class="lb">Your own visits</div><p class="hint">Open this once on each device you use, and that browser is never counted.</p><div class="acts"><a class="lb" href="https://' + SITE + '/#self" target="_blank" rel="noopener">Ignore this browser</a></div></div>' +
      '</main>';
    const tf = document.getElementById('tf');
    if (tf) tf.onsubmit = async e => { e.preventDefault(); try { await api('/telegram', { method: 'POST', body: { action: 'token', token: document.getElementById('tok').value } }); draw(); } catch { toast('That token was refused'); } };
    const test = app.querySelector('[data-a=test]'); if (test) test.onclick = async () => { await api('/telegram', { method: 'POST', body: { action: 'test' } }); toast('Sent'); };
    const off = app.querySelector('[data-a=off]'); if (off) off.onclick = async () => { if (!confirm('Disconnect Telegram?')) return; await api('/telegram', { method: 'POST', body: { action: 'disconnect' } }); draw(); };
    if (!t.connected && start) every(async () => { const s = await api('/telegram'); if (s.connected) draw(); }, 3000); else clearInterval(timer);
  };
  await draw();
}

/* \u2500\u2500 router \u2500\u2500 */
async function route() {
  clearInterval(timer);
  try {
    const s = await (await fetch('/api/state')).json();
    if (!s.ready) return setup();
    if (!s.signedIn) return login();
    const h = location.hash;
    const m = h.match(/^#\\/l\\/(\\d+)/);
    if (m) return await detail(m[1]);
    if (h === '#/telegram') return await telegram();
    return await list();
  } catch (e) { if (e.message !== 'auth') app.innerHTML = '<main><p class="empty">Something failed. Reload.</p></main>'; }
}
document.getElementById('out').onclick = async () => { await api('/logout', { method: 'POST' }).catch(()=>{}); route(); };
addEventListener('hashchange', () => { route(); scrollTo(0, 0); });
route();
}
<\/script>
</body>
</html>`,ne=`CREATE TABLE IF NOT EXISTS links (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL,          -- shown on the deck: "For Beth"
  name TEXT NOT NULL DEFAULT '', -- private, dashboard only
  created_at INTEGER NOT NULL,
  archived INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS devices (
  link_id INTEGER NOT NULL,
  device TEXT NOT NULL,          -- random id the deck keeps in localStorage; no fingerprinting
  first_seen INTEGER NOT NULL,
  last_seen INTEGER NOT NULL,
  kind TEXT NOT NULL DEFAULT '', -- "iPhone \xB7 Safari"
  place TEXT NOT NULL DEFAULT '',-- "Boston, MA" (city level, from Cloudflare; no IP stored)
  original INTEGER NOT NULL DEFAULT 0,
  same_person INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (link_id, device)
);
CREATE TABLE IF NOT EXISTS visits (
  id TEXT PRIMARY KEY,
  link_id INTEGER NOT NULL,
  device TEXT NOT NULL,
  started_at INTEGER NOT NULL,
  last_at INTEGER NOT NULL,
  max_slide INTEGER NOT NULL DEFAULT 1,
  total INTEGER NOT NULL DEFAULT 9,
  active_ms INTEGER NOT NULL DEFAULT 0,
  slides TEXT NOT NULL DEFAULT '[]', -- ms spent on each slide
  notified_end INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS visits_link ON visits(link_id, started_at);
CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT NOT NULL);
`,M="joshuadaniels.com",oe=["https://www.joshuadaniels.com","https://joshuadaniels.com"],re=new Set(["media","private","admin","index","api","v1","tg","links","preview","self","about","www","favicon","robots","sitemap","og-image","site","apple-touch-icon"]),le=/bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|quora|pinterest|vkshare|w3c_validator|whatsapp|google-?(other|inspection|read-aloud)|bingpreview|headless|phantom|lighthouse|pagespeed|python|curl|wget|httpclient|go-http|java\/|okhttp|axios|node-fetch|scanner|proofpoint|mimecast|barracuda|safelinks|ironport|symantec|forcepoint|zscaler/i,U=30,ce="ba6a4c205972baf3b817d2c9b72cf5437207c1914d5e1e2c8f54d4bbf8d53e4f",E=new TextEncoder,H=!1;async function P(t){if(H)return;const e=ne.replace(/--.*$/gm,"").split(";").map(a=>a.trim()).filter(Boolean);await t.DB.batch(e.map(a=>t.DB.prepare(a))),H=!0}c(P,"ensureSchema");var de={async fetch(t,e,a){const o=new URL(t.url),i=o.pathname;try{return await P(e),i.startsWith("/v1/")?await F(t,e,a,o):i.startsWith("/tg/")?await X(t,e,o):i.startsWith("/api/")?await K(t,e,a,o):i==="/"&&t.method==="GET"?Z():i==="/robots.txt"?new Response(`User-agent: *
Disallow: /
`,{headers:{"content-type":"text/plain"}}):new Response("Not found",{status:404})}catch(n){return console.error(n),l({error:"server"},500,i.startsWith("/v1/")?O(t,e):{})}}};function O(t,e){const a=t.headers.get("origin")||"";return oe.includes(a)||e.DEV_ORIGIN&&a===e.DEV_ORIGIN?{"access-control-allow-origin":a,vary:"origin"}:{}}c(O,"cors");async function F(t,e,a,o){const i=O(t,e);if(t.method==="OPTIONS")return new Response(null,{status:204,headers:{...i,"access-control-allow-methods":"GET, POST","access-control-allow-headers":"content-type","access-control-max-age":"86400"}});const n=o.pathname.match(/^\/v1\/l\/([a-z0-9-]{1,40})$/);if(n&&t.method==="GET"){const r=await e.DB.prepare("SELECT label FROM links WHERE slug = ? AND archived = 0").bind(n[1]).first();return r?l({label:r.label},200,{...i,"cache-control":"no-store"}):l({},404,{...i,"cache-control":"no-store"})}if(o.pathname==="/v1/hit"&&t.method==="POST"){if(!i["access-control-allow-origin"])return new Response(null,{status:204});const r=t.headers.get("user-agent")||"";if(!r||le.test(r))return new Response(null,{status:204,headers:i});let m;try{m=JSON.parse((await t.text()).slice(0,4e3))}catch{return new Response(null,{status:400,headers:i})}return a.waitUntil(W(e,m,r,t.cf||{})),new Response(null,{status:204,headers:i})}return new Response("Not found",{status:404,headers:i})}c(F,"publicApi");var $=/^[A-Za-z0-9_-]{16,40}$/,x=c((t,e,a)=>Math.max(e,Math.min(a,Math.round(Number(t)||0))),"int");async function W(t,e,a,o){if(!e||typeof e.slug!="string"||!$.test(e.visit||"")||!$.test(e.device||""))return;const i=await t.DB.prepare("SELECT id, label, name FROM links WHERE slug = ? AND archived = 0").bind(e.slug.toLowerCase()).first();if(!i)return;const n=Date.now(),r=x(e.total,1,20),m=x(e.max,1,r),g=x(e.ms,0,6*36e5),s=(Array.isArray(e.slides)?e.slides:[]).slice(0,r).map(d=>x(d,0,6*36e5)),f=await t.DB.prepare("SELECT link_id, max_slide, notified_end FROM visits WHERE id = ?").bind(e.visit).first();if(!(f&&f.link_id!==i.id)){if(!f){const d=z(a),h=j(o),v=await t.DB.prepare("SELECT original, same_person FROM devices WHERE link_id = ? AND device = ?").bind(i.id,e.device).first(),b=v?null:await t.DB.prepare("SELECT 1 FROM devices WHERE link_id = ? LIMIT 1").bind(i.id).first(),Q=!v&&!!b,q=[t.DB.prepare("INSERT OR IGNORE INTO visits (id, link_id, device, started_at, last_at, max_slide, total, active_ms, slides) VALUES (?,?,?,?,?,?,?,?,?)").bind(e.visit,i.id,e.device,n,n,m,r,g,JSON.stringify(s)),v?t.DB.prepare("UPDATE devices SET last_seen = ?, kind = ?, place = ? WHERE link_id = ? AND device = ?").bind(n,d,h,i.id,e.device):t.DB.prepare("INSERT OR IGNORE INTO devices (link_id, device, first_seen, last_seen, kind, place, original) VALUES (?,?,?,?,?,?,?)").bind(i.id,e.device,n,n,d,h,b?0:1)];await t.DB.batch(q);const N=i.label,C=[d,h].filter(Boolean).join(" \xB7 "),ee=Q||v&&!v.original&&!v.same_person;await T(t,ee?`${N}'s link opened on a new device. Likely forwarded.
${C}`:`${N} opened the deck.
${C}`),m>=r&&await L(t,e.visit,N,g);return}await t.DB.prepare("UPDATE visits SET last_at = ?, max_slide = MAX(max_slide, ?), total = ?, active_ms = MAX(active_ms, ?), slides = ? WHERE id = ?").bind(n,m,r,g,JSON.stringify(s),e.visit).run(),await t.DB.prepare("UPDATE devices SET last_seen = ? WHERE link_id = ? AND device = ?").bind(n,i.id,e.device).run(),m>=r&&!f.notified_end&&await L(t,e.visit,i.label,g)}}c(W,"recordHit");async function L(t,e,a,o){const i=await t.DB.prepare("UPDATE visits SET notified_end = 1 WHERE id = ? AND notified_end = 0").bind(e).run();i.meta&&i.meta.changes&&await T(t,`${a} reached the end.${o>5e3?" "+G(o)+".":""}`)}c(L,"endNotice");function z(t){const e=/iPhone/.test(t)?"iPhone":/iPad/.test(t)?"iPad":/Android/.test(t)?/Mobile/.test(t)?"Android phone":"Android tablet":/Macintosh/.test(t)?"Mac":/Windows/.test(t)?"Windows":/CrOS/.test(t)?"Chromebook":/Linux/.test(t)?"Linux":"Unknown device",a=/Edg\//.test(t)?"Edge":/OPR\//.test(t)?"Opera":/Firefox|FxiOS/.test(t)?"Firefox":/CriOS|Chrome\//.test(t)?"Chrome":/Safari/.test(t)?"Safari":"";return a?`${e} \xB7 ${a}`:e}c(z,"deviceKind");function j(t){const e=t.city||"",a=t.country==="US"?t.regionCode||"":t.country||"";return[e,a].filter(Boolean).join(", ")}c(j,"placeOf");function G(t){const e=Math.round(t/1e3);if(e<60)return`${e}s`;const a=Math.floor(e/60),o=e%60;return a<60?`${a}m ${String(o).padStart(2,"0")}s`:`${Math.floor(a/60)}h ${a%60}m`}c(G,"dur");async function p(t,e){const a=await t.DB.prepare("SELECT v FROM settings WHERE k = ?").bind(e).first();return a?a.v:null}c(p,"getSetting");async function u(t,e,a){await t.DB.prepare("INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(e,a).run()}c(u,"setSetting");async function k(t,e){await t.DB.prepare("DELETE FROM settings WHERE k = ?").bind(e).run()}c(k,"delSetting");async function w(t,e,a){return(await fetch(`https://api.telegram.org/bot${t}/${e}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(a||{})})).json().catch(()=>({ok:!1}))}c(w,"tg");async function T(t,e){const a=await p(t,"tg_token"),o=await p(t,"tg_chat");!a||!o||await w(a,"sendMessage",{chat_id:o,text:e,disable_web_page_preview:!0})}c(T,"notify");async function X(t,e,a){const o=await p(e,"tg_hook");if(!o||t.method!=="POST"||a.pathname!==`/tg/${o}`||t.headers.get("x-telegram-bot-api-secret-token")!==o)return new Response("",{status:404});const i=await t.json().catch(()=>null),n=i&&i.message;if(!n||!n.chat||n.chat.type!=="private"||typeof n.text!="string")return new Response("");const r=await p(e,"tg_token"),m=await p(e,"tg_code"),g=await p(e,"tg_chat"),s=n.text.match(/^\/start\s+(\S+)/);return s&&m&&s[1]===m?(await u(e,"tg_chat",String(n.chat.id)),await k(e,"tg_code"),await w(r,"sendMessage",{chat_id:n.chat.id,text:"Connected. Opens of your links will appear here."})):g&&String(n.chat.id)===g&&/^\/(start|status)/.test(n.text)&&await w(r,"sendMessage",{chat_id:n.chat.id,text:"Connected."}),new Response("")}c(X,"telegramHook");var R=c(t=>btoa(String.fromCharCode(...new Uint8Array(t))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),"b64u"),S=c((t=24)=>R(crypto.getRandomValues(new Uint8Array(t))),"rand");async function Y(t){return[...new Uint8Array(await crypto.subtle.digest("SHA-256",E.encode(t)))].map(e=>e.toString(16).padStart(2,"0")).join("")}c(Y,"sha256hex");async function D(t,e){const a=await crypto.subtle.importKey("raw",E.encode(t),"PBKDF2",!1,["deriveBits"]);return R(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:E.encode(e),iterations:1e5},a,256))}c(D,"pbkdf2");function _(t,e){if(t.length!==e.length)return!1;let a=0;for(let o=0;o<t.length;o++)a|=t.charCodeAt(o)^e.charCodeAt(o);return a===0}c(_,"same");async function A(t,e){const a=await p(t,"session_key"),o=await crypto.subtle.importKey("raw",E.encode(a),{name:"HMAC",hash:"SHA-256"},!1,["sign"]);return R(await crypto.subtle.sign("HMAC",o,E.encode(e)))}c(A,"hmac");async function I(t,e){const a=(t.headers.get("cookie")||"").match(/(?:^|;\s*)pv=([^;]+)/);if(!a)return!1;const[o,i,n]=a[1].split(".");return!o||!n||Number(o)<Date.now()||i!==(await p(e,"session_ver")||"1")?!1:_(n,await A(e,`${o}.${i}`))}c(I,"signedIn");async function B(t){const e=Date.now()+U*864e5,a=await p(t,"session_ver")||"1";return`pv=${e}.${a}.${await A(t,`${e}.${a}`)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${U*86400}`}c(B,"sessionCookie");async function K(t,e,a,o){const i=o.pathname,n=t.method;if(n!=="GET"){const s=t.headers.get("origin");if(s&&s!==o.origin)return l({error:"origin"},403)}const r=n==="GET"?{}:await t.json().catch(()=>({}));if(i==="/api/state"){const s=!!await p(e,"pass_hash");return l({ready:s,signedIn:s&&await I(t,e)})}if(i==="/api/setup"&&n==="POST"){if(await p(e,"pass_hash"))return l({error:"done"},409);const s=e.SETUP_CODE_SHA256||ce;if(!s||!_(await Y(String(r.code||"").trim()),s))return await J(800),l({error:"code"},403);if(String(r.passphrase||"").length<10)return l({error:"short"},400);const f=S(16);return await u(e,"session_key",S(32)),await u(e,"pass_salt",f),await u(e,"pass_hash",await D(r.passphrase,f)),l({ok:!0},200,{"set-cookie":await B(e)})}if(i==="/api/login"&&n==="POST"){if(Number(await p(e,"lock_until")||0)>Date.now())return l({error:"locked"},429);const f=await p(e,"pass_salt"),d=await p(e,"pass_hash");if(d&&_(await D(String(r.passphrase||""),f),d))return await u(e,"fails","0"),l({ok:!0},200,{"set-cookie":await B(e)});const h=Number(await p(e,"fails")||0)+1;return await u(e,"fails",String(h)),h>=5&&(await u(e,"lock_until",String(Date.now()+15*6e4)),await u(e,"fails","0")),await J(700),l({error:"wrong"},403)}if(!await I(t,e))return l({error:"auth"},401);if(i==="/api/logout"&&n==="POST")return await u(e,"session_ver",String(Number(await p(e,"session_ver")||1)+1)),l({ok:!0},200,{"set-cookie":"pv=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0"});if(i==="/api/links"&&n==="GET"){const{results:s}=await e.DB.prepare(`
      SELECT l.id, l.slug, l.label, l.name, l.created_at, l.archived,
        (SELECT COUNT(*) FROM visits v WHERE v.link_id = l.id) AS opens,
        (SELECT MAX(started_at) FROM visits v WHERE v.link_id = l.id) AS last_open,
        (SELECT MAX(max_slide) FROM visits v WHERE v.link_id = l.id) AS furthest,
        (SELECT MAX(total) FROM visits v WHERE v.link_id = l.id) AS total,
        (SELECT COALESCE(SUM(active_ms),0) FROM visits v WHERE v.link_id = l.id) AS ms,
        (SELECT COUNT(*) FROM devices d WHERE d.link_id = l.id AND d.original = 0 AND d.same_person = 0) AS new_devices
      FROM links l ORDER BY l.archived ASC, COALESCE(last_open, l.created_at) DESC`).all();return l({links:s,site:M})}if(i==="/api/links"&&n==="POST"){const s=y(r.label,40);if(!s)return l({error:"label"},400);const f=y(r.name,80);let d=V(r.slug||s);if(!d||d.length<2||re.has(d))return l({error:"slug"},400);if(r.slug){if(await e.DB.prepare("SELECT 1 FROM links WHERE slug = ?").bind(d).first())return l({error:"taken"},409)}else{const v=d;for(let b=2;await e.DB.prepare("SELECT 1 FROM links WHERE slug = ?").bind(d).first();b++)d=`${v}-${b}`}const h=await e.DB.prepare("INSERT INTO links (slug, label, name, created_at) VALUES (?,?,?,?)").bind(d,s,f,Date.now()).run();return l({id:h.meta.last_row_id,slug:d})}const m=i.match(/^\/api\/links\/(\d+)$/);if(m){const s=Number(m[1]),f=await e.DB.prepare("SELECT * FROM links WHERE id = ?").bind(s).first();if(!f)return l({error:"missing"},404);if(n==="GET"){const d=(await e.DB.prepare("SELECT v.id, v.device, v.started_at, v.last_at, v.max_slide, v.total, v.active_ms, v.slides, d.kind, d.place, d.original, d.same_person FROM visits v LEFT JOIN devices d ON d.link_id = v.link_id AND d.device = v.device WHERE v.link_id = ? ORDER BY v.started_at DESC LIMIT 200").bind(s).all()).results,h=(await e.DB.prepare("SELECT device, first_seen, last_seen, kind, place, original, same_person, (SELECT COUNT(*) FROM visits v WHERE v.link_id = d.link_id AND v.device = d.device) AS visits FROM devices d WHERE link_id = ? ORDER BY first_seen ASC").bind(s).all()).results;return l({link:f,visits:d,devices:h,site:M})}if(n==="PATCH")return"archived"in r&&await e.DB.prepare("UPDATE links SET archived = ? WHERE id = ?").bind(r.archived?1:0,s).run(),"label"in r&&y(r.label,40)&&await e.DB.prepare("UPDATE links SET label = ? WHERE id = ?").bind(y(r.label,40),s).run(),"name"in r&&await e.DB.prepare("UPDATE links SET name = ? WHERE id = ?").bind(y(r.name,80),s).run(),l({ok:!0});if(n==="DELETE")return await e.DB.batch([e.DB.prepare("DELETE FROM visits WHERE link_id = ?").bind(s),e.DB.prepare("DELETE FROM devices WHERE link_id = ?").bind(s),e.DB.prepare("DELETE FROM links WHERE id = ?").bind(s)]),l({ok:!0})}const g=i.match(/^\/api\/links\/(\d+)\/devices\/([A-Za-z0-9_-]{16,40})$/);if(g&&n==="PATCH")return await e.DB.prepare("UPDATE devices SET same_person = ? WHERE link_id = ? AND device = ?").bind(r.same_person?1:0,Number(g[1]),g[2]).run(),l({ok:!0});if(i==="/api/telegram"&&n==="GET"){const s=await p(e,"tg_token");return l({hasToken:!!s,connected:!!await p(e,"tg_chat"),bot:await p(e,"tg_bot"),code:await p(e,"tg_code")})}if(i==="/api/telegram"&&n==="POST"){if(r.action==="token"){const s=String(r.token||"").trim();if(!/^\d{5,}:[A-Za-z0-9_-]{30,}$/.test(s))return l({error:"token"},400);const f=await w(s,"getMe");if(!f.ok)return l({error:"token"},400);const d=S(18);if(!(await w(s,"setWebhook",{url:`${o.origin}/tg/${d}`,secret_token:d,allowed_updates:["message"],drop_pending_updates:!0})).ok)return l({error:"webhook"},502);const v=S(9);return await u(e,"tg_token",s),await u(e,"tg_hook",d),await u(e,"tg_bot",f.result.username),await u(e,"tg_code",v),await k(e,"tg_chat"),l({ok:!0,bot:f.result.username,code:v})}if(r.action==="test")return await p(e,"tg_chat")?(await T(e,"Test. Opens of your links will appear here."),l({ok:!0})):l({error:"not connected"},400);if(r.action==="disconnect"){const s=await p(e,"tg_token");s&&await w(s,"deleteWebhook",{});for(const f of["tg_token","tg_hook","tg_bot","tg_code","tg_chat"])await k(e,f);return l({ok:!0})}}return l({error:"not found"},404)}c(K,"privateApi");function y(t,e){return String(t||"").replace(/[\u0000-\u001f<>]/g,"").replace(/\s+/g," ").trim().slice(0,e)}c(y,"clean");function V(t){return String(t||"").normalize("NFKD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)}c(V,"slugify");var J=c(t=>new Promise(e=>setTimeout(e,t)),"sleep");function l(t,e=200,a={}){return new Response(JSON.stringify(t),{status:e,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...a}})}c(l,"json");function Z(){return new Response(se,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-robots-tag":"noindex, nofollow","referrer-policy":"no-referrer","x-frame-options":"DENY","content-security-policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}})}c(Z,"page");export{de as default};
