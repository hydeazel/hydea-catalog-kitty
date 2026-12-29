/* ============================================================
   HYDEA — app.js (v4)
   Shared: config, helpers, gates, nav, recent, stats
   Identifier: slug
   ============================================================ */

const HYDEA = {
   /* ---------- Platform icons (single source of truth) ---------- */
const ICON_ANDROID = 'https://cdn.photo2url.com/uploads/2026/12/aa1f4d1a-9833-4cf6-87f5-86cc9e5060e0.png';
const ICON_WINDOWS = 'https://cdn.photo2url.com/uploads/2026/12/3f977f09-153e-4e54-bf8b-b738e6cdcd6e.png';
  dataUrl: '/games.json',
  brand: 'hydea last of kitty',
  whatsapp: 'https://whatsapp.com/channel/0029VbEN26C1dAw9WSQqkh3o',
  youtube: 'https://youtube.com/shorts/ffDz8Ny_WS4?si=saoiK-9pvM3xG_rD',
  ageCancelRedirect: 'https://www.google.com/',
};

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

/* ---------- ID helpers ---------- */
function slugify(s) {
  return String(s || '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function gameId(g) {
  return g.slug || slugify(g.title);
}

/* ---------- Clipboard + toast ---------- */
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

/* ---------- Age Gate ---------- */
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

/* ---------- Top Nav Active ---------- */
function initTopNav() {
  const nav = document.querySelector('.hermes-topnav');
  if (!nav) return;
  const current = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
  });
}

/* ---------- Recently Visited ---------- */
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

/* ---------- Stats ---------- */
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

/* ---------- Anti-download ---------- */
document.addEventListener('contextmenu', function (e) {
  if (e.target.tagName === 'IMG' || (e.target.closest && e.target.closest('.hermes-image-protect'))) {
    e.preventDefault();
  }
});
document.addEventListener('dragstart', function (e) {
  if (e.target.tagName === 'IMG') e.preventDefault();
});

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initAgeGate();
  initTopNav();
  initStats();
});
