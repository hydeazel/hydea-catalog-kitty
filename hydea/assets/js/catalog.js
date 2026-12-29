/* ============================================================
   HYDEA — catalog.js (v6 — koycash-style homepage)
   - buildRailCard : kartu koycash-style (homepage rail)
   - buildGridCard : kartu lama (halaman gratis/premium/top/cari)
   ============================================================ */

/* ---------- Helpers ---------- */
function sortByDateDesc(a, b) {
  return (b.dateAdded || '').localeCompare(a.dateAdded || '');
}
function isFree(g) { return (g.access || 'free') === 'free'; }
function isPremium(g) { return g.access === 'premium'; }

function formatCardDate(g) {
  if (!g.dateAdded) return 'Diperbarui';
  const d = new Date(g.dateAdded + 'T00:00:00');
  if (isNaN(d)) return 'Diperbarui';
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

/* ============================================================
   RAIL CARD (homepage — koycash style)
   ============================================================ */
function buildRailCard(game) {
  const href = `/game.html?code=${encodeURIComponent(game.code)}`;
  const title = escapeHtml(game.title);
  const cover = escapeHtml(game.cover || '');
  const isPrem = game.access === 'premium';

  const platforms = Array.isArray(game.platforms) ? game.platforms : ['android'];
  const platIcons = platforms.map(p => {
    const k = String(p).toLowerCase();
    if (k === 'android') return '<span class="kc-plat" title="Android">🤖</span>';
    if (k === 'pc') return '<span class="kc-plat" title="PC">💻</span>';
    if (k === 'joiplay') return '<span class="kc-plat" title="Joiplay">🎮</span>';
    return '';
  }).join('');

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
        <div class="kc-plats">${platIcons}</div>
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

function renderRail(container, games, emptyMsg = '') {
  if (!container) return;
  if (!games || games.length === 0) {
    container.innerHTML = emptyMsg ? `<div class="hermes-empty">${escapeHtml(emptyMsg)}</div>` : '';
    return;
  }
  container.innerHTML = games.map(buildRailCard).join('');
}

/* ============================================================
   GRID CARD (halaman filter — tetap seperti sebelumnya)
   ============================================================ */
function buildGridCard(game) {
  const href = `/game.html?code=${encodeURIComponent(game.code)}`;
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');

  const badges = [];
  if (game.tl) badges.push('<span class="hermes-card-badge hermes-card-badge-tl" title="TL Indonesia">🇮🇩</span>');
  const platforms = Array.isArray(game.platforms) ? game.platforms : ['android'];
  platforms.forEach(p => {
    const key = String(p).toLowerCase();
    if (key === 'android') badges.push('<span class="hermes-card-badge hermes-card-badge-android" title="Android">🤖</span>');
    else if (key === 'pc') badges.push('<span class="hermes-card-badge hermes-card-badge-pc" title="PC">💻</span>');
    else if (key === 'joiplay') badges.push('<span class="hermes-card-badge hermes-card-badge-joiplay" title="Joiplay">🎮</span>');
  });
  const badgeHtml = badges.length ? `<div class="hermes-card-badges">${badges.join('')}</div>` : '';

  return `
    <a class="hermes-card-link" href="${href}">
      <div class="hermes-image-protect" oncontextmenu="return false;">
        <div class="hermes-watermark-bar">HYDEA LAST OF KITTY</div>
        <img class="hermes-game-image" src="${cover}" alt="${title}" loading="lazy"
             draggable="false" oncontextmenu="return false;" />
      </div>
      <div class="hermes-game-title">${title}</div>
      <div class="hermes-game-meta">${meta}</div>
      ${badgeHtml}
    </a>
  `;
}

function renderGrid(container, games, emptyMsg = 'Belum ada game.') {
  if (!container) return;
  if (!games || games.length === 0) {
    container.innerHTML = emptyMsg ? `<div class="hermes-empty">${escapeHtml(emptyMsg)}</div>` : '';
    return;
  }
  container.innerHTML = games.map(buildGridCard).join('');
}

/* ============================================================
   HOMEPAGE
   ============================================================ */
function computeHeroSub(games) {
  const withDate = games.filter(g => g.dateAdded).sort(sortByDateDesc);
  if (!withDate.length) return 'Jelajahi game terbaru dari hydea last of kitty';
  const newest = withDate[0].dateAdded;
  const d = new Date(newest + 'T00:00:00');
  const now = new Date();
  const diffDays = Math.max(0, Math.floor((now - d) / 86400000));
  const countOnDay = withDate.filter(g => g.dateAdded === newest).length;
  let line1;
  if (diffDays === 0) line1 = `Hari ini upload ${countOnDay} game`;
  else if (diffDays === 1) line1 = `1 hari yang lalu upload ${countOnDay} game`;
  else line1 = `${diffDays} hari yang lalu upload ${countOnDay} game`;
  return `${line1} · Jelajahi game terbaru dari hydea last of kitty`;
}

function initRecent(allGames) {
  const rail = document.getElementById('recentRail');
  const empty = document.getElementById('recentEmpty');
  const clearBtn = document.getElementById('clearRecent');
  if (!rail || !empty) return;

  const codes = loadRecentCodes();
  const games = codes.map(c => allGames.find(g => g.code === c)).filter(Boolean);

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

function bindRailButtons() {
  document.querySelectorAll('[data-rail-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rail = document.getElementById(btn.dataset.railScroll);
      if (!rail) return;
      const dir = parseInt(btn.dataset.dir, 10) || 1;
      const card = rail.querySelector('.kc-card');
      const step = (card ? card.offsetWidth : 150) + 12;
      rail.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
    });
  });
  document.querySelectorAll('[data-hero-rail]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rail = document.getElementById('heroRail');
      if (!rail) return;
      const dir = parseInt(btn.dataset.heroRail, 10) || 1;
      const card = rail.querySelector('.kc-card');
      const step = (card ? card.offsetWidth : 150) + 12;
      rail.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
    });
  });
}

function initDrawer() {
  const drawer = document.getElementById('drawer');
  const overlay = document.getElementById('drawerOverlay');
  const openBtn = document.getElementById('drawerOpen');
  const closeBtn = document.getElementById('drawerClose');
  if (!drawer || !overlay || !openBtn) return;

  function open() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

async function initHomepage() {
  const heroRail = document.getElementById('heroRail');
  if (!heroRail) return;

  try {
    const games = await loadGames();
    const latest = [...games].sort(sortByDateDesc);

    /* Hero rail */
    renderRail(heroRail, latest.slice(0, 10), 'Belum ada game.');

    /* Game Diperbarui rail */
    const updatedRail = document.getElementById('updatedRail');
    if (updatedRail) renderRail(updatedRail, latest.slice(0, 12), 'Belum ada game.');

    /* Premium Terbaru rail */
    const premRail = document.getElementById('premiumRail');
    if (premRail) {
      const prem = games.filter(isPremium).sort(sortByDateDesc).slice(0, 12);
      if (prem.length) {
        renderRail(premRail, prem);
      } else {
        const sec = premRail.closest('.kc-section');
        if (sec) sec.style.display = 'none';
      }
    }

    /* Hero subtitle */
    const heroSub = document.getElementById('heroSub');
    if (heroSub) heroSub.textContent = computeHeroSub(games);

    /* Recent */
    initRecent(games);

    /* Kategori pills */
    const pillHost = document.getElementById('categoryPills');
    if (pillHost) {
      const tagCounts = {};
      games.forEach(g => (g.tags || []).forEach(t => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      }));
      const sorted = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]).slice(0, 12);
      pillHost.innerHTML = sorted.map(([tag]) =>
        `<a class="hermes-pill" href="/cari.html?tag=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>`
      ).join('');
      if (!sorted.length) pillHost.style.display = 'none';
    }

    bindRailButtons();
    initDrawer();

  } catch (err) {
    console.error(err);
    heroRail.innerHTML = '<div class="hermes-empty">Failed to load data.</div>';
  }
}

/* ============================================================
   FILTERED PAGES (grid)
   ============================================================ */
async function initFilteredPage(filterFn, emptyMsg) {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;
  try {
    const games = await loadGames();
    const filtered = games.filter(filterFn);
    renderGrid(grid, filtered, emptyMsg);
    const countEl = document.getElementById('catalogCount');
    if (countEl) countEl.textContent = filtered.length;
  } catch (err) {
    console.error(err);
    grid.innerHTML = '<div class="hermes-empty">Failed to load data.</div>';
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
    }).slice(0, 20);
    renderGrid(grid, sorted, 'Belum ada game.');
    const countEl = document.getElementById('catalogCount');
    if (countEl) countEl.textContent = sorted.length;
  } catch (err) {
    console.error(err);
    grid.innerHTML = '<div class="hermes-empty">Failed to load data.</div>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === 'home') initHomepage();
  if (page === 'gratis') initFilteredPage(isFree, 'Belum ada game gratis.');
  if (page === 'premium') initFilteredPage(isPremium, 'Belum ada game premium.');
  if (page === 'top-game') initTopGame();
});
