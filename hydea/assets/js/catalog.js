/* ============================================================
   HYDEA — catalog.js (v5 — koycash-style rails)
   ============================================================ */

/* ---------- Card builder (rail version) ---------- */
function buildGameCard(game) {
  const href = `/game.html?code=${encodeURIComponent(game.code)}`;
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');

  /* Mini badges (TL + platform) */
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

/* ---------- Render rail ---------- */
function renderRail(container, games, emptyMsg = 'Belum ada game.') {
  if (!container) return;
  if (!games || games.length === 0) {
    container.innerHTML = emptyMsg ? `<div class="hermes-empty">${escapeHtml(emptyMsg)}</div>` : '';
    return;
  }
  container.innerHTML = games.map(buildGameCard).join('');
}

function sortByDateDesc(a, b) {
  return (b.dateAdded || '').localeCompare(a.dateAdded || '');
}

function isFree(g) { return (g.access || 'free') === 'free'; }
function isPremium(g) { return g.access === 'premium'; }

/* ---------- Rail arrow binding ---------- */
function bindRailArrows() {
  document.querySelectorAll('.hermes-rail-arrow').forEach(btn => {
    btn.addEventListener('click', () => {
      const rail = document.getElementById(btn.dataset.rail);
      if (!rail) return;
      const dir = parseInt(btn.dataset.dir, 10);
      const step = rail.querySelector('.hermes-card-link')?.offsetWidth || 160;
      rail.scrollBy({ left: dir * (step + 12) * 2, behavior: 'smooth' });
    });
  });
}

/* ---------- Recent section (rail version) ---------- */
function initRecent(allGames) {
  const section = document.getElementById('recentSection');
  const rail = document.getElementById('recentRail');
  const clearBtn = document.getElementById('clearRecent');
  if (!section || !rail) return;

  const codes = loadRecentCodes();
  const games = codes.map(c => allGames.find(g => g.code === c)).filter(Boolean);

  if (games.length === 0) {
    section.style.display = 'none';
    return;
  }
  section.style.display = '';
  renderRail(rail, games);

  if (clearBtn) {
    clearBtn.onclick = (e) => {
      e.preventDefault();
      localStorage.removeItem('hydea_recent');
      section.style.display = 'none';
    };
  }
}

/* ---------- Homepage ---------- */
async function initHomepage() {
  const latestRail = document.getElementById('latestRail');
  const premiumRail = document.getElementById('premiumRail');
  if (!latestRail && !premiumRail) return;

  try {
    const games = await loadGames();

    /* Latest rail */
    const latest = [...games].sort(sortByDateDesc);
    if (latestRail) renderRail(latestRail, latest.slice(0, 12), 'Belum ada game.');

    /* Premium rail — hide section if empty */
    if (premiumRail) {
      const premium = games.filter(isPremium).sort(sortByDateDesc).slice(0, 12);
      if (premium.length > 0) {
        renderRail(premiumRail, premium);
      } else {
        const section = premiumRail.closest('.hermes-rail-section');
        if (section) section.style.display = 'none';
      }
    }

    /* Recent rail */
    initRecent(games);

    /* Category pills */
    const pillHost = document.getElementById('categoryPills');
    if (pillHost) {
      const tagCounts = {};
      games.forEach(g => (g.tags || []).forEach(t => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      }));
      const sorted = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]).slice(0, 10);
      pillHost.innerHTML = sorted.map(([tag]) =>
        `<a class="hermes-pill" href="/cari.html?tag=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>`
      ).join('');
      if (sorted.length === 0) pillHost.style.display = 'none';
    }

    /* Bind arrows */
    bindRailArrows();

  } catch (err) {
    console.error(err);
    if (latestRail) latestRail.innerHTML = '<div class="hermes-empty">Failed to load data.</div>';
  }
}

/* ---------- Filtered pages (tetap grid, bukan rail) ---------- */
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

/* ---------- Grid renderer (untuk halaman filter) ---------- */
function renderGrid(container, games, emptyMsg = 'Belum ada game.') {
  if (!container) return;
  if (!games || games.length === 0) {
    container.innerHTML = emptyMsg ? `<div class="hermes-empty">${escapeHtml(emptyMsg)}</div>` : '';
    return;
  }
  container.innerHTML = games.map(buildGameCard).join('');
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
