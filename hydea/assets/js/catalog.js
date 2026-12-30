/* ============================================================
   HYDEA — catalog.js (v11)
   Home  : hero List Game + Game Diperbarui + Baru Kamu Buka + banner
   Premium : rail section + LIST GAME PREMIUM (dense grid)
   ============================================================ */

function sortByDateDesc(a, b) {
  return (b.dateAdded || '').localeCompare(a.dateAdded || '');
}
function isPremiumGame(g) { return (g.access || 'premium') === 'premium'; }
function isFreeGame(g) { return g.access === 'free'; }

function tagHasAny(g, keys) {
  const tags = (g.tags || []).map(t => String(t).toLowerCase());
  return keys.some(k => tags.some(t => t.includes(k)));
}

function formatCardDate(g) {
  if (!g.dateAdded) return 'Diperbarui';
  const d = new Date(g.dateAdded + 'T00:00:00');
  if (isNaN(d)) return 'Diperbarui';
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

function escapeUrl(u) {
  return String(u || '').replace(/"/g, '%22').replace(/'/g, '%27')
    .replace(/\)/g, '%29').replace(/\(/g, '%28');
}

/* ---------- Platform icons ---------- */
const ICON_ANDROID = 'https://cdn.photo2url.com/uploads/2026/12/aa1f4d1a-9833-4cf6-87f5-86cc9e5060e0.png';
const ICON_WINDOWS = 'https://cdn.photo2url.com/uploads/2026/12/3f977f09-153e-4e54-bf8b-b738e6cdcd6e.png';

function platformIcons(game) {
  const platforms = Array.isArray(game.platforms) && game.platforms.length
    ? game.platforms : ['android'];
  return platforms.map(p => {
    const k = String(p).toLowerCase();
    if (k === 'android') {
      return `<span class="kc-plat kc-plat-android" title="Android"><img src="${ICON_ANDROID}" alt="Android"></span>`;
    }
    if (k === 'pc' || k === 'windows') {
      return `<span class="kc-plat kc-plat-windows" title="PC"><img src="${ICON_WINDOWS}" alt="PC"></span>`;
    }
    if (k === 'joiplay') {
      return `<span class="kc-plat" title="Joiplay">🎮</span>`;
    }
    return '';
  }).join('');
}

/* ---------- Badge BARU helper (dateAdded <= 7 hari) ---------- */
function isNewGame(g) {
  if (!g.dateAdded) return false;
  const d = new Date(g.dateAdded + 'T00:00:00');
  if (isNaN(d)) return false;
  return (Date.now() - d.getTime()) < 7 * 86400000;
}

/* ---------- Rail card ---------- */
function buildRailCard(game) {
  const id = gameId(game);
  const href = `/game.html?slug=${encodeURIComponent(id)}`;
  const title = escapeHtml(game.title);
  const cover = escapeHtml(game.cover || '');
  const isPrem = isPremiumGame(game);
  const tlBadge = game.tl ? '<span class="kc-badge-tl">INDONESIA</span>' : '';
  const newBadge = isNewGame(game) ? '<span class="kc-badge-new">NEW</span>' : '';
  const pricePill = isPrem
    ? '<span class="kc-price kc-price-prem">👑 PREMIUM</span>'
    : '<span class="kc-price kc-price-free">GRATIS</span>';

  return `
    <a class="kc-card" href="${href}">
      <div class="kc-card-media">
        <div class="kc-wm">HYDEA LAST OF KITTY</div>
        <img src="${cover}" alt="${title}" loading="lazy" draggable="false" oncontextmenu="return false;">
        ${tlBadge}
        ${newBadge}
        <div class="kc-plats">${platformIcons(game)}</div>
        <div class="kc-card-grad"></div>
        <div class="kc-card-bottom">
          <div class="kc-card-title">${title}</div>
          ${pricePill}
        </div>
      </div>
      <div class="kc-card-meta">🕐 ${escapeHtml(formatCardDate(game))}</div>
    </a>
  `;
}

/* ---------- Dense card ---------- */
function buildDenseCard(game) {
  const id = gameId(game);
  const href = `/game.html?slug=${encodeURIComponent(id)}`;
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');
  const isPrem = isPremiumGame(game);
  const tlBadge = game.tl ? '<span class="kc-badge-tl">INDONESIA</span>' : '';
  const newBadge = isNewGame(game) ? '<span class="kc-badge-new">NEW</span>' : '';

  return `
    <a class="kc-dense-card" href="${href}">
      <div class="kc-dense-media">
        <div class="kc-wm">HYDEA LAST OF KITTY</div>
        <img src="${cover}" alt="${title}" loading="lazy" draggable="false" oncontextmenu="return false;">
        ${tlBadge}
        ${newBadge}
        <div class="kc-plats">${platformIcons(game)}</div>
        <div class="kc-card-grad"></div>
        <div class="kc-dense-title">${title}</div>
      </div>
      <div class="kc-dense-below">
        ${isPrem
          ? '<span class="kc-dense-pill kc-dense-pill-prem">👑 PREMIUM</span>'
          : '<span class="kc-dense-pill kc-dense-pill-free">GRATIS</span>'}
        <span class="kc-dense-meta">${meta}</span>
      </div>
    </a>
  `;
}

function renderRail(container, games) {
  if (!container) return;
  if (!games || !games.length) { container.innerHTML = ''; return; }
  container.innerHTML = games.map(buildRailCard).join('');
}

function renderDense(container, games, emptyMsg = 'Belum ada game.') {
  if (!container) return;
  if (!games || !games.length) {
    container.innerHTML = `<div class="kc-empty">${escapeHtml(emptyMsg)}</div>`;
    return;
  }
  container.innerHTML = games.map(buildDenseCard).join('');
}

/* ---------- Rail scroll buttons ---------- */
function bindRailButtons() {
  document.querySelectorAll('[data-rail-scroll]').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const rail = document.getElementById(btn.dataset.railScroll);
      if (!rail) return;
      const dir = parseInt(btn.dataset.dir, 10) || 1;
      const card = rail.querySelector('.kc-card, .kc-list-card');
      const step = (card ? card.offsetWidth : 150) + 12;
      rail.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
    });
  });
}

/* ---------- Recent section ---------- */
function initRecent(allGames) {
  const rail = document.getElementById('recentRail');
  const empty = document.getElementById('recentEmpty');
  const clearBtn = document.getElementById('clearRecent');
  if (!rail || !empty) return;

  const ids = loadRecentCodes();
  const games = ids.map(id => allGames.find(g => gameId(g) === id)).filter(Boolean);

  if (!games.length) {
    empty.style.display = 'flex';
    rail.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  rail.style.display = 'flex';
  renderRail(rail, games);

  if (clearBtn) {
    clearBtn.style.display = '';
    clearBtn.onclick = (e) => {
      e.preventDefault();
      localStorage.removeItem('hydea_recent');
      initRecent(allGames);
    };
  }
}

/* ============================================================
   HOME — mirip koycash screenshot
   ============================================================ */
function buildListGameHero(games) {
  const sorted = [...games].sort(sortByDateDesc);
  const top = sorted.slice(0, 10);

  /* Hitung upload dalam 7 hari terakhir */
  const weekAgo = Date.now() - 7 * 86400000;
  const recentCount = games.filter(g => {
    if (!g.dateAdded) return false;
    const d = new Date(g.dateAdded + 'T00:00:00');
    return !isNaN(d) && d.getTime() >= weekAgo;
  }).length;

  const subLine = recentCount > 0
    ? `Hari ini ada ${recentCount} game baru`
    : 'Jelajahi game terbaru';

  return `
    <section class="kc-list-hero">
      <div class="kc-list-hero-left">
        <h1 class="kc-list-hero-title">List Game</h1>
        <p class="kc-list-hero-sub">
          <span class="kc-list-hero-pill">✦ ${subLine}</span>
          Jelajahi game terbaru dari hydea last of kitty
        </p>
        <div class="kc-list-hero-mascot">
          <svg viewBox="0 0 140 160" fill="none" aria-hidden="true">
            <path d="M104 132c18-4 26-18 22-34" stroke="#edff45" stroke-width="4" stroke-linecap="round"/>
            <path d="M40 118c0-18 12-34 30-34s30 16 30 34c0 10-8 16-30 16s-30-6-30-16Z" fill="rgba(237,255,69,.08)" stroke="#edff45" stroke-width="4" stroke-linejoin="round"/>
            <path d="M46 44 L38 14 L64 32 Z" fill="rgba(237,255,69,.08)" stroke="#edff45" stroke-width="4" stroke-linejoin="round"/>
            <path d="M94 44 L102 14 L76 32 Z" fill="rgba(237,255,69,.08)" stroke="#edff45" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="70" cy="62" r="30" fill="rgba(237,255,69,.08)" stroke="#edff45" stroke-width="4"/>
            <circle cx="58" cy="60" r="3.5" fill="#edff45"/>
            <circle cx="82" cy="60" r="3.5" fill="#edff45"/>
            <path d="M66 70h8l-4 5z" fill="#edff45"/>
            <path d="M34 66h14M92 66h14M36 76h12M92 76h12" stroke="#edff45" stroke-width="2" stroke-linecap="round" opacity=".7"/>
          </svg>
        </div>
        <div class="kc-list-hero-actions">
          <a href="/premium.html" class="kc-pill-btn">Lihat Semua →</a>
          <button class="kc-circle-btn" data-rail-scroll="heroListRail" data-dir="-1" aria-label="Geser kiri">‹</button>
          <button class="kc-circle-btn" data-rail-scroll="heroListRail" data-dir="1" aria-label="Geser kanan">›</button>
        </div>
      </div>
      <div class="kc-list-hero-right">
        <div class="kc-rail" id="heroListRail">${top.map(buildRailCard).join('')}</div>
      </div>
    </section>
  `;
}

function buildHomeSections(games) {
  const sorted = [...games].sort(sortByDateDesc);
  let html = '';

  /* ===== GAME DIPERBARUI ===== */
  html += `
    <section class="kc-section">
      <div class="kc-section-head">
        <div>
          <h2 class="kc-section-title">Game Diperbarui</h2>
          <p class="kc-section-sub">Perbaikan dan versi terbaru, dari yang paling baru.</p>
        </div>
        <div class="kc-section-actions">
          <button class="kc-circle-btn" data-rail-scroll="updatedRail" data-dir="-1" aria-label="Geser kiri">‹</button>
          <button class="kc-circle-btn" data-rail-scroll="updatedRail" data-dir="1" aria-label="Geser kanan">›</button>
          <a href="/premium.html" class="kc-pill-btn">Lihat Semua →</a>
        </div>
      </div>
      <div class="kc-rail" id="updatedRail">${sorted.slice(0, 12).map(buildRailCard).join('')}</div>
    </section>
  `;

  /* ===== BARU KAMU BUKA ===== */
  html += `
    <section class="kc-section" id="recentSection">
      <div class="kc-section-head">
        <div>
          <h2 class="kc-section-title">Baru Kamu Buka
            <span class="kc-section-badge">Di perangkat ini</span>
          </h2>
          <p class="kc-section-sub">Lanjutkan dari game yang terakhir kamu lihat.</p>
        </div>
        <div class="kc-section-actions">
          <button class="kc-circle-btn" data-rail-scroll="recentRail" data-dir="-1" aria-label="Geser kiri">‹</button>
          <button class="kc-circle-btn" data-rail-scroll="recentRail" data-dir="1" aria-label="Geser kanan">›</button>
          <a href="#" class="kc-pill-btn" id="clearRecent" style="display:none;">Hapus</a>
        </div>
      </div>
      <div class="kc-empty" id="recentEmpty">
        <div class="kc-empty-icon">🕒</div>
        <div class="kc-empty-text">
          <strong>Belum ada game yang kamu buka.</strong>
          <span>Buka salah satu kartu game. Riwayat akan tersimpan di perangkat ini.</span>
        </div>
        <a href="/premium.html" class="kc-empty-btn">Jelajahi Game →</a>
      </div>
      <div class="kc-rail" id="recentRail" style="display:none;"></div>
    </section>
  `;

  /* ===== PREMIUM EXCLUSIVE BANNER ===== */
  html += `
    <a class="kc-premium-banner" href="/premium.html">
      <div class="kc-premium-left">
        <span class="kc-premium-icon">👑</span>
        <div>
          <strong>PREMIUM EXCLUSIVE</strong>
          <span>Lihat koleksi premium pilihan HYDEA</span>
        </div>
      </div>
      <span class="kc-premium-link">Lihat Koleksi ›</span>
    </a>
  `;

  return html;
}

async function initHome() {
  const root = document.getElementById('homeRoot');
  if (!root) return;

  try {
    const games = await loadGames();
    root.innerHTML = buildListGameHero(games) + buildHomeSections(games);
    initRecent(games);
    bindRailButtons();
  } catch (err) {
    console.error(err);
    root.innerHTML = '<div class="kc-empty">Failed to load data.</div>';
  }
}

/* ============================================================
   PREMIUM PAGE — semua catalog lama dipindah ke sini
   ============================================================ */
function buildRailSection(title, icon, games, id) {
  if (!games || !games.length) return '';
  return `
    <section class="kc-section" id="${id}">
      <div class="kc-section-head">
        <div>
          <h2 class="kc-section-title"><span class="kc-sec-icon">${icon}</span>${escapeHtml(title)}</h2>
        </div>
        <div class="kc-section-actions">
          <button class="kc-circle-btn" data-rail-scroll="${id}Rail" data-dir="-1" aria-label="Geser kiri">‹</button>
          <button class="kc-circle-btn" data-rail-scroll="${id}Rail" data-dir="1" aria-label="Geser kanan">›</button>
        </div>
      </div>
      <div class="kc-rail" id="${id}Rail">${games.map(buildRailCard).join('')}</div>
    </section>
  `;
}

async function initPremiumPage() {
  const root = document.getElementById('premiumRoot');
  if (!root) return;

  try {
    const games = await loadGames();
    const sorted = [...games].sort(sortByDateDesc);
    const premium = sorted.filter(isPremiumGame);

    let html = '';

    html += buildRailSection('PREMIUM TERBARU', '👑', premium.slice(0, 12), 'secPrem');
    html += buildRailSection('WAJIB DICOBA', '⭐',
      games.filter(g => g.featured).sort(sortByDateDesc).slice(0, 12), 'secWajib');
    html += buildRailSection('VISUAL MEMUKAU', '👁',
      sorted.filter(g => tagHasAny(g, ['live2d','visual','anime','3d','simulation'])).slice(0, 12), 'secVisual');
    html += buildRailSection('ALUR CERITA TERBAIK', '📖',
      sorted.filter(g => tagHasAny(g, ['story','romance','adventure','fantasy','visual novel','novel'])).slice(0, 12), 'secStory');
    html += buildRailSection('GAMEPLAY TERBAIK', '🎮',
      sorted.filter(g => tagHasAny(g, ['action','rpg','management','simulation','puzzle','strategy','gameplay'])).slice(0, 12), 'secGame');

    html += `
      <section class="kc-section" id="secListPremium">
        <div class="kc-section-head">
          <div>
            <h2 class="kc-section-title"><span class="kc-sec-icon">👑</span>LIST GAME PREMIUM</h2>
            <p class="kc-section-sub">Semua koleksi premium HYDEA · <span id="catalogCount">${premium.length}</span> game.</p>
          </div>
          <div class="kc-section-actions">
            <a href="/top-game.html" class="kc-pill-btn">Top Game →</a>
          </div>
        </div>
        <div class="kc-dense-grid">${premium.map(buildDenseCard).join('')}</div>
      </section>
    `;

    root.innerHTML = html;
    bindRailButtons();
  } catch (err) {
    console.error(err);
    root.innerHTML = '<div class="kc-empty">Failed to load data.</div>';
  }
}

/* ============================================================
   Other pages (top-game, gratis, cari, dll)
   ============================================================ */
async function initDensePage(filterFn, emptyMsg) {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;
  try {
    const games = await loadGames();
    const filtered = games.filter(filterFn).sort(sortByDateDesc);
    renderDense(grid, filtered, emptyMsg);
    const countEl = document.getElementById('catalogCount');
    if (countEl) countEl.textContent = filtered.length;
  } catch (err) {
    console.error(err);
    grid.innerHTML = '<div class="kc-empty">Failed to load data.</div>';
  }
}

async function initTopGame() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;
  try {
    const games = await loadGames();
    const sorted = [...games].sort((a, b) => {
      const fa = a.featured ? 1 : 0;
      const fb = b.featured ? 1 : 0;
      if (fb !== fa) return fb - fa;
      return sortByDateDesc(a, b);
    });
    renderDense(grid, sorted, 'Belum ada game.');
    const countEl = document.getElementById('catalogCount');
    if (countEl) countEl.textContent = sorted.length;
  } catch (err) {
    console.error(err);
    grid.innerHTML = '<div class="kc-empty">Failed to load data.</div>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'premium') initPremiumPage();
  if (page === 'top-game') initTopGame();
  if (page === 'gratis') initDensePage(isFreeGame, 'Belum ada game gratis.');
});
