/* ============================================================
   HYDEA — catalog.js (v8)
   Homepage rails + dense grid + recent
   Identifier: slug
   Default: access=premium · platforms=[android]
   ============================================================ */

/* ---------- Helpers ---------- */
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

function platformIcons(game) {
  const platforms = Array.isArray(game.platforms) && game.platforms.length
    ? game.platforms : ['android'];
  return platforms.map(p => {
    const k = String(p).toLowerCase();
    if (k === 'android') return '<span class="kc-plat" title="Android">🤖</span>';
    if (k === 'pc') return '<span class="kc-plat" title="PC">💻</span>';
    if (k === 'joiplay') return '<span class="kc-plat" title="Joiplay">🎮</span>';
    return '';
  }).join('');
}

/* ---------- Rail card ---------- */
function buildRailCard(game) {
  const id = gameId(game);
  const href = `/game.html?slug=${encodeURIComponent(id)}`;
  const title = escapeHtml(game.title);
  const cover = escapeHtml(game.cover || '');
  const isPrem = isPremiumGame(game);
  const tlBadge = game.tl ? '<span class="kc-badge-tl">INDONESIA</span>' : '';
  const pricePill = isPrem
    ? '<span class="kc-price kc-price-prem">👑 PREMIUM</span>'
    : '<span class="kc-price kc-price-free">GRATIS</span>';

  return `
    <a class="kc-card" href="${href}">
      <div class="kc-card-media">
        <div class="kc-wm">HYDEA LAST OF KITTY</div>
        <img src="${cover}" alt="${title}" loading="lazy" draggable="false" oncontextmenu="return false;">
        ${tlBadge}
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

  return `
    <a class="kc-dense-card" href="${href}">
      <div class="kc-dense-media">
        <div class="kc-wm">HYDEA LAST OF KITTY</div>
        <img src="${cover}" alt="${title}" loading="lazy" draggable="false" oncontextmenu="return false;">
        ${tlBadge}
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

/* ---------- Renderers ---------- */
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

/* ---------- Hero ---------- */
function buildHero(game) {
  const id = gameId(game);
  const href = `/game.html?slug=${encodeURIComponent(id)}`;
  const cover = escapeUrl(game.cover || '');
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const tags = (game.tags || []).slice(0, 5)
    .map(t => `<span class="kc-hero-tag">${escapeHtml(t)}</span>`).join('');
  const label = isPremiumGame(game) ? '👑 PREMIUM TERBARU' : '✨ PILIHAN';

  return `
    <section class="kc-hero-big" style="background-image:url(&quot;${cover}&quot;)">
      <div class="kc-hero-big-overlay"></div>
      <div class="kc-hero-big-content">
        <span class="kc-hero-big-label">${label}</span>
        <h1 class="kc-hero-big-title">${title}</h1>
        <div class="kc-hero-big-meta">${meta}</div>
        <div class="kc-hero-big-actions">
          <a class="kc-hero-btn-primary" href="${href}">▶ Buka Game</a>
          <a class="kc-hero-btn-outline" href="/premium.html">Lihat Semua Premium →</a>
        </div>
        <div class="kc-hero-big-tags">${tags}</div>
      </div>
    </section>
  `;
}

/* ---------- Rail section ---------- */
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

/* ---------- Rail scroll buttons ---------- */
function bindRailButtons() {
  document.querySelectorAll('[data-rail-scroll]').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const rail = document.getElementById(btn.dataset.railScroll);
      if (!rail) return;
      const dir = parseInt(btn.dataset.dir, 10) || 1;
      const card = rail.querySelector('.kc-card');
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

/* ---------- Homepage ---------- */
async function initHomepage() {
  const heroSlot = document.getElementById('heroSlot');
  const sectionsSlot = document.getElementById('sectionsSlot');
  if (!heroSlot || !sectionsSlot) return;

  try {
    const games = await loadGames();
    const sorted = [...games].sort(sortByDateDesc);
    const premium = sorted.filter(isPremiumGame);

    /* Hero: featured terbaru → premium terbaru → terbaru */
    let hero = games.filter(g => g.featured).sort(sortByDateDesc)[0];
    if (!hero) hero = premium[0];
    if (!hero) hero = sorted[0];
    if (hero) heroSlot.innerHTML = buildHero(hero);

    /* Sections */
    const secs = [];
    secs.push(buildRailSection('PREMIUM TERBARU', '👑', premium.slice(0, 12), 'secPrem'));
    secs.push(buildRailSection('WAJIB DICOBA', '⭐',
      games.filter(g => g.featured).sort(sortByDateDesc).slice(0, 12), 'secWajib'));
    secs.push(buildRailSection('VISUAL MEMUKAU', '👁',
      sorted.filter(g => tagHasAny(g, ['live2d','visual','anime','3d','simulation'])).slice(0, 12), 'secVisual'));
    secs.push(buildRailSection('ALUR CERITA TERBAIK', '📖',
      sorted.filter(g => tagHasAny(g, ['story','romance','adventure','fantasy','visual novel','novel'])).slice(0, 12), 'secStory'));
    secs.push(buildRailSection('GAMEPLAY TERBAIK', '🎮',
      sorted.filter(g => tagHasAny(g, ['action','rpg','management','simulation','puzzle','strategy','gameplay'])).slice(0, 12), 'secGame'));

    /* LIST GAME PREMIUM */
    secs.push(`
      <section class="kc-section" id="secListPremium">
        <div class="kc-section-head">
          <div>
            <h2 class="kc-section-title"><span class="kc-sec-icon">👑</span>LIST GAME PREMIUM</h2>
            <p class="kc-section-sub">Semua koleksi premium HYDEA.</p>
          </div>
          <div class="kc-section-actions">
            <a href="/premium.html" class="kc-pill-btn">Lihat Semua →</a>
          </div>
        </div>
        <div class="kc-dense-grid">${premium.map(buildDenseCard).join('')}</div>
      </section>
    `);

    sectionsSlot.innerHTML = secs.join('');
    bindRailButtons();
  } catch (err) {
    console.error(err);
    heroSlot.innerHTML = '<div class="kc-empty">Failed to load data.</div>';
  }
}

/* ---------- Dense page (premium) ---------- */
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

/* ---------- Top game ---------- */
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

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === 'home') initHomepage();
  if (page === 'premium') initDensePage(isPremiumGame, 'Belum ada game premium.');
  if (page === 'top-game') initTopGame();
  if (page === 'gratis') initDensePage(isFreeGame, 'Belum ada game gratis.');
});
