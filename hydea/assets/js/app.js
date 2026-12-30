/* ============================================================
   HYDEA — app.js (v9)
   Shared: config, helpers, gates, nav, recent, stats
   + inject style: header/tabs koycash desktop besar,
     mobile tab bar kotak fixed di bawah
   ============================================================ */

const HYDEA = {
  dataUrl: '/games.json',
  brand: 'hydea last of kitty',
  whatsapp: 'https://whatsapp.com/channel/0029VbEN26C1dAw9WSQqkh3o',
  youtube: 'https://youtube.com/shorts/ffDz8Ny_WS4?si=saoiK-9pvM3xG_rD',
  ageCancelRedirect: 'https://www.google.com/',
};

/* ---------- Inject top-bar proportions (koycash) ---------- */
(function injectTopBarStyle() {
  if (document.getElementById('kc-top-style')) return;
  const style = document.createElement('style');
  style.id = 'kc-top-style';
  style.textContent = `
/* ============================================================
   DESKTOP (default) — proporsi koycash
   ============================================================ */

/* Container utama lebih lebar */
.kc-main{
  max-width:1400px!important;
  padding:174px 28px 50px!important;
  margin:0 auto!important;
}
main.kc-cari-page{
  max-width:1400px!important;
  padding-top:174px!important;
  padding-left:28px!important;
  padding-right:28px!important;
}
main.kc-donasi-page{
  max-width:1400px!important;
  padding-top:174px!important;
  padding-left:28px!important;
  padding-right:28px!important;
}

/* Header — contained, gelap, tinggi 72 */
.kc-header{
  left:50%!important;right:auto!important;
  transform:translateX(-50%)!important;
  width:min(1400px,100%)!important;
  height:72px!important;padding:0 28px!important;
  background:rgba(0,0,15,.62)!important;
  backdrop-filter:blur(14px)!important;
  -webkit-backdrop-filter:blur(14px)!important;
  border-bottom:1px solid rgba(237,255,69,.08)!important;
}

/* Tombol bulat: hamburger · bell · search */
.kc-hamburger,.kc-icon-btn{
  position:relative!important;
  width:44px!important;height:44px!important;
  border-radius:50%!important;
  background:rgba(0,0,15,.85)!important;
  border:1px solid rgba(237,255,69,.35)!important;
  color:rgba(245,245,245,.92)!important;
  box-shadow:0 0 0 1px rgba(237,255,69,.06),0 0 14px rgba(237,255,69,.12)!important;
  transition:background .2s ease,border-color .2s ease,color .2s ease,box-shadow .2s ease!important;
  display:inline-flex!important;
  align-items:center!important;
  justify-content:center!important;
}
.kc-hamburger svg,.kc-icon-btn svg{
  width:19px!important;height:19px!important;display:block!important;
}
.kc-hamburger:hover,.kc-icon-btn:hover{
  background:rgba(237,255,69,.1)!important;
  border-color:#edff45!important;
  color:#edff45!important;
  box-shadow:0 0 20px rgba(237,255,69,.4)!important;
}
.kc-header-actions .kc-icon-btn[href="/notifikasi.html"]::after{
  content:""!important;
  position:absolute!important;
  top:8px!important;right:9px!important;
  width:8px!important;height:8px!important;
  border-radius:50%!important;
  background:#edff45!important;
  border:1px solid rgba(0,0,15,.95)!important;
  box-shadow:0 0 8px #edff45,0 0 2px rgba(255,255,255,.8)!important;
  pointer-events:none!important;
}
.kc-header-actions{gap:12px!important}

/* Brand besar */
.kc-brand{
  font-size:36px!important;
  letter-spacing:-0.01em!important;
}

/* Tabs — trapezoid lebar 1000px, sudut 44px */
.kc-tabs{
  top:72px!important;left:50%!important;right:auto!important;
  transform:translateX(-50%)!important;
  width:min(1000px,calc(100% - 80px))!important;
  height:82px!important;
  display:flex!important;justify-content:space-between!important;
  background:rgba(0,0,12,.95)!important;
  clip-path:polygon(0 0,100% 0,calc(100% - 44px) 100%,44px 100%)!important;
  border-bottom:none!important;
  overflow:hidden!important;
  box-shadow:0 18px 40px rgba(0,0,0,.55)!important;
}
.kc-tabs a{
  flex:1!important;display:flex!important;flex-direction:column!important;
  align-items:center!important;justify-content:center!important;gap:8px!important;
  font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:700!important;
  letter-spacing:.16em!important;padding:0 8px!important;
  border-bottom:3px solid transparent!important;
  color:rgba(245,245,245,.7)!important;
}
.kc-tabs a svg{width:20px!important;height:20px!important}
.kc-tabs a:hover{color:#edff45!important}
.kc-tabs a.active{
  color:#edff45!important;border-bottom-color:#edff45!important;
  background:linear-gradient(180deg,rgba(237,255,69,.26),rgba(237,255,69,.03))!important;
  text-shadow:0 0 12px rgba(237,255,69,.55)!important;
}

/* Hero "List Game" — proporsi koycash */
.kc-list-hero{
  padding:30px!important;
  gap:30px!important;
  margin-bottom:46px!important;
  border-radius:18px!important;
}
.kc-list-hero-left{flex:0 0 340px!important}
.kc-list-hero-title{font-size:44px!important;margin-bottom:12px!important}
.kc-list-hero-sub{font-size:11px!important;margin-bottom:14px!important}
.kc-list-hero-pill{font-size:10px!important;padding:4px 12px!important}
.kc-list-hero-actions{gap:10px!important;margin-top:14px!important}
.kc-list-hero-actions .kc-pill-btn{padding:11px 20px!important;font-size:11px!important}
.kc-list-hero-actions .kc-circle-btn{width:34px!important;height:34px!important;font-size:16px!important}
.kc-list-hero-right .kc-card{width:200px!important}

/* Section spacing & judul */
.kc-section{margin-bottom:46px!important}
.kc-section-head{margin-bottom:20px!important}
.kc-section-title{font-size:30px!important}
.kc-section-sub{font-size:11px!important}
.kc-section-actions{gap:10px!important}
.kc-section-actions .kc-pill-btn{padding:10px 18px!important;font-size:11px!important}
.kc-section-actions .kc-circle-btn{width:32px!important;height:32px!important}

/* Rail cards lebih besar */
.kc-rail{gap:16px!important}
.kc-rail .kc-card{width:200px!important}
.kc-card-title{font-size:13px!important}
.kc-card-meta{font-size:9px!important}

/* Premium banner */
.kc-premium-banner{
  padding:24px 28px!important;
  margin-bottom:46px!important;
  border-radius:14px!important;
}
.kc-premium-left strong{font-size:14px!important}
.kc-premium-left span{font-size:11px!important}
.kc-premium-link{font-size:11px!important}

/* Footer lebih lega */
.kc-footer{
  padding:34px 0 16px!important;
  margin-top:50px!important;
}
.kc-footer-logo{font-size:22px!important}
.kc-footer-links{gap:20px!important}
.kc-footer-links a{font-size:10px!important}

/* Detail page top bar */
.kc-detail-top{height:72px!important;padding:0 28px!important}
.kc-detail-brand{font-size:32px!important}
.kc-back-btn,.kc-home-btn{
  height:40px!important;padding:0 18px!important;border-radius:999px!important;
  border:1px solid rgba(237,255,69,.35)!important;
  background:rgba(0,0,15,.85)!important;
  box-shadow:0 0 14px rgba(237,255,69,.12)!important;
  font-size:10px!important;
}
.kc-back-btn:hover,.kc-home-btn:hover{
  border-color:#edff45!important;box-shadow:0 0 20px rgba(237,255,69,.4)!important;
}
.kc-detail-main{padding-top:100px!important;max-width:1400px!important}

/* Search page grid di desktop jadi lebih lebar */
.kc-search-layout{grid-template-columns:260px minmax(0,1fr)!important;gap:28px!important}
.kc-filter-side{top:180px!important}

/* ============================================================
   MOBILE (≤768px) — tab bar kotak fixed di bawah (tetap seperti v8)
   ============================================================ */
@media (max-width:768px){
  .kc-header{
    height:54px!important;padding:0 14px!important;
    width:100%!important;
    background:rgba(0,0,15,.75)!important;
  }
  .kc-brand{font-size:22px!important}
  .kc-hamburger,.kc-icon-btn{width:36px!important;height:36px!important}
  .kc-hamburger svg,.kc-icon-btn svg{width:15px!important;height:15px!important}
  .kc-header-actions{gap:6px!important}
  .kc-header-actions .kc-icon-btn[href="/notifikasi.html"]::after{
    top:6px!important;right:7px!important;width:6px!important;height:6px!important;
  }

  .kc-tabs{
    top:auto!important;
    bottom:0!important;
    left:0!important;
    right:0!important;
    transform:none!important;
    width:100%!important;
    height:72px!important;
    clip-path:none!important;
    border-radius:0!important;
    background:rgba(0,0,12,.97)!important;
    border-top:1px solid rgba(237,255,69,.18)!important;
    border-bottom:none!important;
    box-shadow:0 -12px 30px rgba(0,0,0,.55)!important;
    padding-bottom:env(safe-area-inset-bottom,0px)!important;
    z-index:150!important;
    overflow:hidden!important;
  }
  .kc-tabs a{
    flex-direction:column!important;
    gap:5px!important;
    font-size:9px!important;
    letter-spacing:.08em!important;
    padding:0 2px!important;
    border-bottom:none!important;
    border-top:3px solid transparent!important;
    color:rgba(245,245,245,.65)!important;
  }
  .kc-tabs a svg{width:20px!important;height:20px!important}
  .kc-tabs a.active{
    color:#edff45!important;
    border-top-color:#edff45!important;
    background:linear-gradient(180deg,rgba(237,255,69,.25),rgba(237,255,69,.04))!important;
    text-shadow:0 0 10px rgba(237,255,69,.5)!important;
  }

  .kc-main{padding-top:78px!important;padding-bottom:100px!important;padding-left:14px!important;padding-right:14px!important}
  main.kc-cari-page{padding-top:78px!important;padding-bottom:104px!important;padding-left:14px!important;padding-right:14px!important}
  main.kc-donasi-page{padding-top:78px!important;padding-bottom:104px!important;padding-left:14px!important;padding-right:14px!important}
  .kc-footer{padding-bottom:96px!important}

  .kc-detail-top{height:54px!important;padding:0 12px!important}
  .kc-detail-brand{font-size:20px!important}
  .kc-back-btn,.kc-home-btn{height:34px!important;padding:0 12px!important;font-size:9px!important}
  .kc-detail-main{padding-top:76px!important;padding-bottom:40px!important}
}
`;
  document.head.appendChild(style);
})();

function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  });
  (Array.isArray(children) ? children : [children]).forEach(c => {
    if (c == null) return;
    el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  });
  return el;
}

function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

async function loadGames() {
  const res = await fetch(HYDEA.dataUrl, { cache: 'no-cache' });
  if (!res.ok) throw new Error('Failed to load games.json');
  const data = await res.json();
  return Array.isArray(data) ? data : (data.games || []);
}

function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function slugify(s) {
  return String(s || '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function gameId(g) {
  return g.slug || slugify(g.title);
}

function copyText(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => toast('Copied!'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast('Copied!');
  }
}

function toast(msg) {
  const t = h('div', {
    style: 'position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:#edff45;color:#0000f2;padding:12px 24px;font-family:Courier Prime,monospace;font-weight:700;font-size:12px;letter-spacing:0.15em;text-transform:uppercase;z-index:99999999;box-shadow:0 10px 30px rgba(0,0,0,0.5);'
  }, msg);
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2000);
}

function initAgeGate() {
  if (!document.body.classList.contains('page-detail')) return;
  if (document.getElementById('hermesAgeGate')) return;

  const gate = h('div', {
    class: 'hermes-agegate',
    id: 'hermesAgeGate',
    html: `
      <div class="hermes-agegate-inner">
        <div class="hermes-agegate-brand">
          hydea<br>last of <em>kitty</em>
        </div>
        <p class="hermes-agegate-text">
          SITUS INI MENGANDUNG KONTEN DEWASA.<br>
          KAMU HARUS BERUSIA 18+ UNTUK MELANJUTKAN.
        </p>
        <div class="hermes-agegate-btns">
          <button type="button" class="hermes-agegate-btn ok" id="hermesAgeOk"
            onclick="var g=document.getElementById('hermesAgeGate');if(g){g.classList.add('is-hidden');g.style.display='none';document.body.style.overflow='';}">OK</button>
          <button type="button" class="hermes-agegate-btn cancel" id="hermesAgeCancel"
            onclick="window.location.href='https://www.google.com/';">CANCEL</button>
        </div>
      </div>
    `
  });

  document.body.appendChild(gate);
  document.body.style.overflow = 'hidden';
}

document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t) return;
  if (t.id === 'hermesAgeOk' || (t.closest && t.closest('#hermesAgeOk'))) {
    var g = document.getElementById('hermesAgeGate');
    if (g) {
      g.classList.add('is-hidden');
      g.style.display = 'none';
      document.body.style.overflow = '';
    }
  }
  if (t.id === 'hermesAgeCancel' || (t.closest && t.closest('#hermesAgeCancel'))) {
    window.location.href = 'https://www.google.com/';
  }
}, true);

function initTopNav() {
  const nav = document.querySelector('.hermes-topnav');
  if (!nav) return;
  const current = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
  });
}

function saveRecentGame(id) {
  try {
    let recent = JSON.parse(localStorage.getItem('hydea_recent') || '[]');
    recent = recent.filter(x => x !== id);
    recent.unshift(id);
    recent = recent.slice(0, 4);
    localStorage.setItem('hydea_recent', JSON.stringify(recent));
  } catch (e) {}
}

function loadRecentCodes() {
  try {
    return JSON.parse(localStorage.getItem('hydea_recent') || '[]');
  } catch (e) {
    return [];
  }
}

async function initStats() {
  const totalEl = document.getElementById('statTotal');
  const tlEl = document.getElementById('statTL');
  const freeEl = document.getElementById('statFree');
  if (!totalEl && !tlEl && !freeEl) return;

  try {
    const games = await loadGames();
    if (totalEl) totalEl.textContent = games.length;
    if (tlEl) tlEl.textContent = games.filter(g => g.tl).length;
    if (freeEl) freeEl.textContent = games.filter(g => (g.access || 'premium') === 'free').length;
  } catch (err) {
    console.error(err);
  }
}

document.addEventListener('contextmenu', function (e) {
  if (e.target.tagName === 'IMG' || (e.target.closest && e.target.closest('.hermes-image-protect'))) {
    e.preventDefault();
  }
});

document.addEventListener('dragstart', function (e) {
  if (e.target.tagName === 'IMG') e.preventDefault();
});

document.addEventListener('DOMContentLoaded', () => {
  initAgeGate();
  initTopNav();
  initStats();
});
