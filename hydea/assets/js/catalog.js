/* ============================================================
   HYDEA — catalog.js (v15 — koycash 1:1 home & premium)
   ============================================================ */

function sortByDateDesc(a, b) { return (b.dateAdded || '').localeCompare(a.dateAdded || ''); }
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
    if (k === 'android') return `<span class="kc-plat kc-plat-android"><img src="${ICON_ANDROID}" alt="Android"></span>`;
    if (k === 'pc' || k === 'windows') return `<span class="kc-plat kc-plat-windows"><img src="${ICON_WINDOWS}" alt="PC"></span>`;
    return '';
  }).join('');
}

/* ---------- SVG icons ---------- */
const SVG_CROWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18L19 7l-4.5 4L12 5l-2.5 6L5 7z"/></svg>';
const SVG_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
const SVG_CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
const SVG_DIAMOND = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 5h5l-3 5 3 5h-5l-3 5-3-5H4l3-5-3-5h5z"/></svg>';
const SVG_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>';
const SVG_CROWN_FILL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18L19 7l-4.5 4L12 5l-2.5 6L5 7z"/></svg>';

function isNewGame(g) {
  if (!g.dateAdded) return false;
  const d = new Date(g.dateAdded + 'T00:00:00');
  if (isNaN(d)) return false;
  return (Date.now() - d.getTime()) < 7 * 86400000;
}

/* ============================================================
   RAIL CARD (home style, koycash 1:1)
   ============================================================ */
function buildRailCard(game) {
  const id = gameId(game);
  const href = `/game.html?slug=${encodeURIComponent(id)}`;
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');
  const isPrem = isPremiumGame(game);
  const tlBadge = game.tl ? '<span class="kc-badge-tl">INDONESIA</span>' : '';
  const newBadge = isNewGame(game) ? '<span class="kc-badge-new">NEW</span>' : '';
  const pricePill = isPrem
    ? `<span class="kc-price kc-price-prem">${SVG_CROWN_FILL} PREMIUM</span>`
    : '<span class="kc-price kc-price-free">GRATIS</span>';

  return `
    <a class="kc-card" href="${href}">
      <div class="kc-card-media">
        <img src="${cover}" alt="${title}" loading="lazy" draggable="false" oncontextmenu="return false;">
        ${tlBadge}
        <div class="kc-plats">${platformIcons(game)}</div>
        ${newBadge}
        <div class="kc-card-grad"></div>
        <div class="kc-card-bottom">
          <div class="kc-card-title">${title}</div>
          <div class="kc-card-sub">${meta}</div>
          ${pricePill}
        </div>
      </div>
      <div class="kc-card-meta">${SVG_CAL} ${escapeHtml(formatCardDate(game))}</div>
    </a>
  `;
}

/* ============================================================
   DENSE CARD (premium page — koycash premium style, gold border)
   ============================================================ */
function buildDenseCard(game) {
  const id = gameId(game);
  const href = `/game.html?slug=${encodeURIComponent(id)}`;
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');
  const isPrem = isPremiumGame(game);
  const pill = isPrem
    ? `<span class="kc-dense-pill kc-dense-pill-prem">${SVG_LOCK} PREMIUM</span>`
    : '<span class="kc-dense-pill kc-dense-pill-free">FREE</span>';

  return `
    <a class="kc-dense-card" href="${href}">
      <div class="kc-dense-media">
        <img src="${cover}" alt="${title}" loading="lazy" draggable="false" oncontextmenu="return false;">
        <div class="kc-dense-pill-wrap">${pill}</div>
        <div class="kc-card-grad"></div>
        <div class="kc-dense-bottom">
          <div class="kc-dense-title">${title}</div>
          <div class="kc-dense-meta">${meta}</div>
        </div>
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

function bindRailButtons() {
  document.querySelectorAll('[data-rail-scroll]').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const rail = document.getElementById(btn.dataset.railScroll);
      if (!rail) return;
      const dir = parseInt(btn.dataset.dir, 10) || 1;
      const card = rail.querySelector('.kc-card, .kc-list-card, .gd-related-card');
      const step = (card ? card.offsetWidth : 150) + 12;
      rail.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
    });
  });
}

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
   HOME
   ============================================================ */
function buildListGameHero(games) {
  const sorted = [...games].sort(sortByDateDesc);
  const top = sorted.slice(0, 10);

  const weekAgo = Date.now() - 7 * 86400000;
  const recentCount = games.filter(g => {
    if (!g.dateAdded) return false;
    const d = new Date(g.dateAdded + 'T00:00:00');
    return !isNaN(d) && d.getTime() >= weekAgo;
  }).length;

  const subLine = recentCount > 0
    ? `1 hari yang lalu upload ${recentCount} game`
    : 'Jelajahi game terbaru';

  return `
    <section class="kc-list-hero">
      <div class="kc-list-hero-head">
        <div class="kc-list-hero-title-row">
          <h1 class="kc-list-hero-title">List Game</h1>
          <a href="/premium.html" class="kc-pill-btn kc-list-hero-see-all">Lihat Semua ›</a>
        </div>
        <p class="kc-list-hero-sub">Jelajahi game terbaru dari hydea last of kitty</p>
        <p class="kc-list-hero-diamond">${SVG_DIAMOND} ${subLine}</p>
        <div class="kc-list-hero-actions">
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
          <a href="/premium.html" class="kc-pill-btn">Lihat Semua ›</a>
        </div>
      </div>
      <div class="kc-rail" id="updatedRail">${sorted.slice(0, 12).map(buildRailCard).join('')}</div>
    </section>
  `;

  html += `
    <section class="kc-section" id="recentSection">
      <div class="kc-section-head">
        <div>
          <h2 class="kc-section-title">Baru Kamu Buka</h2>
          <p class="kc-section-sub">Lanjutkan dari game yang terakhir kamu lihat.</p>
        </div>
        <div class="kc-section-actions">
          <button class="kc-circle-btn" data-rail-scroll="recentRail" data-dir="-1" aria-label="Geser kiri">‹</button>
          <button class="kc-circle-btn" data-rail-scroll="recentRail" data-dir="1" aria-label="Geser kanan">›</button>
          <a href="#" class="kc-pill-btn" id="clearRecent" style="display:none;">Hapus</a>
        </div>
      </div>
      <div class="kc-empty" id="recentEmpty">
        <div class="kc-empty-text">
          <strong>Belum ada game yang kamu buka.</strong>
          <span>Buka salah satu kartu game. Riwayat akan tersimpan di perangkat ini.</span>
        </div>
        <a href="/premium.html" class="kc-empty-btn">Jelajahi Game ›</a>
      </div>
      <div class="kc-rail" id="recentRail" style="display:none;"></div>
    </section>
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
   PREMIUM PAGE (koycash 1:1: banner + filter tabs + sections)
   ============================================================ */
function buildPremiumBanner(game) {
  if (!game) return '';
  const id = gameId(game);
  const href = `/game.html?slug=${encodeURIComponent(id)}`;
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');

  return `
    <section class="kc-prem-banner" style="background-image:url(&quot;${escapeUrl(game.cover || '')}&quot;)">
      <div class="kc-prem-banner-shade"></div>
      <div class="kc-prem-banner-content">
        <h2 class="kc-prem-banner-title">${title}</h2>
        <p class="kc-prem-banner-meta">${meta}</p>
        <div class="kc-prem-banner-actions">
          <a class="kc-prem-banner-btn kc-prem-banner-btn-primary" href="${href}">
            ${SVG_PLAY}<span>LIHAT GAME</span>
          </a>
          <a class="kc-prem-banner-btn kc-prem-banner-btn-ghost" href="#secPrem">
            ${SVG_CROWN_FILL}<span>JELAJAHI PREMIUM</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

function buildPremiumFilterTabs() {
  return `
    <div class="kc-prem-tabs">
      <button class="kc-prem-tab is-active" data-prem-tab="secPrem">Terbaru</button>
      <button class="kc-prem-tab" data-prem-tab="secWajib">Wajib Dicoba</button>
      <button class="kc-prem-tab" data-prem-tab="secVisual">Visual Memukau</button>
      <button class="kc-prem-tab" data-prem-tab="secStory">Alur Cerita Terbaik</button>
      <button class="kc-prem-tab" data-prem-tab="secGame">Gameplay Terbaik</button>
    </div>
  `;
}

function buildRailSection(title, games, id) {
  if (!games || !games.length) return '';
  return `
    <section class="kc-section" id="${id}">
      <div class="kc-section-head">
        <div class="kc-section-title-wrap">
          <span class="kc-section-icon">${SVG_CROWN_FILL}</span>
          <h2 class="kc-section-title">${escapeHtml(title)}</h2>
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
    const featured = games.filter(g => g.featured).sort(sortByDateDesc);

    /* Featured banner: featured terbaru → premium terbaru → terbaru */
    let bannerGame = featured[0] || premium[0] || sorted[0];

    let html = '';
    html += buildPremiumBanner(bannerGame);
    html += buildPremiumFilterTabs();

    html += buildRailSection('PREMIUM TERBARU', premium.slice(0, 12), 'secPrem');
    html += buildRailSection('WAJIB DICOBA', featured.slice(0, 12), 'secWajib');
    html += buildRailSection('VISUAL MEMUKAU',
      sorted.filter(g => tagHasAny(g, ['live2d','visual','anime','3d','simulation'])).slice(0, 12), 'secVisual');
    html += buildRailSection('ALUR CERITA TERBAIK',
      sorted.filter(g => tagHasAny(g, ['story','romance','adventure','fantasy','visual novel','novel'])).slice(0, 12), 'secStory');
    html += buildRailSection('GAMEPLAY TERBAIK',
      sorted.filter(g => tagHasAny(g, ['action','rpg','management','simulation','puzzle','strategy','gameplay'])).slice(0, 12), 'secGame');

    html += `
      <section class="kc-section" id="secListPremium">
        <div class="kc-section-head">
          <div class="kc-section-title-wrap">
            <span class="kc-section-icon">${SVG_CROWN_FILL}</span>
            <h2 class="kc-section-title">LIST GAME PREMIUM</h2>
          </div>
          <div class="kc-section-actions">
            <a href="/top-game.html" class="kc-pill-btn">Top Game ›</a>
          </div>
        </div>
        <div class="kc-dense-grid">${premium.map(buildDenseCard).join('')}</div>
      </section>
    `;

    root.innerHTML = html;
    bindRailButtons();

    /* Filter tab scroll-to */
    root.querySelectorAll('[data-prem-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        const target = document.getElementById(tab.dataset.premTab);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        root.querySelectorAll('.kc-prem-tab').forEach(t => t.classList.toggle('is-active', t === tab));
      });
    });

  } catch (err) {
    console.error(err);
    root.innerHTML = '<div class="kc-empty">Failed to load data.</div>';
  }
}

/* ============================================================
   OTHER PAGES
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