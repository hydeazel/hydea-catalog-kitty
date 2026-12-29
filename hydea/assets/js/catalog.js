/* ============================================================
   HYDEA — catalog.js (v2)
   Grids for index / gratis / premium / top-game
   ============================================================ */

function buildGameCard(game) {
  const href = `/game.html?code=${encodeURIComponent(game.code)}`;
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');
  const tags = (game.tags || []).join(' · ');

  return `
    <a class="hermes-card-link" href="${href}">
      <div class="hermes-image-protect" oncontextmenu="return false;">
        <div class="hermes-watermark-bar">HYDEA LAST OF KITTY</div>
        <img class="hermes-game-image" src="${cover}" alt="${title}" loading="lazy"
             draggable="false" oncontextmenu="return false;" />
      </div>
      <div class="hermes-game-title">${title}</div>
      <div class="hermes-game-meta">${meta}${tags ? ' · ' + escapeHtml(tags) : ''}</div>
    </a>
  `;
}

function renderGrid(container, games, emptyMsg = 'No games found.') {
  if (!games || games.length === 0) {
    container.innerHTML = `<div class="hermes-empty">${escapeHtml(emptyMsg)}</div>`;
    return;
  }
  container.innerHTML = games.map(buildGameCard).join('');
}

function sortByDateDesc(a, b) {
  return (b.dateAdded || '').localeCompare(a.dateAdded || '');
}

/* ---------- HOMEPAGE ---------- */
async function initHomepage() {
  const grid = document.getElementById('featuredGrid');
  const latestGrid = document.getElementById('latestGrid');
  if (!grid && !latestGrid) return;

  try {
    const games = await loadGames();
    const featured = games.filter(g => g.featured).sort(sortByDateDesc);
    const latest = [...games].sort(sortByDateDesc);

    if (grid) renderGrid(grid, featured.length ? featured : latest.slice(0, 8), 'No featured games yet.');
    if (latestGrid) renderGrid(latestGrid, latest.slice(0, 12), 'No games yet.');

    // Stats
    const totalEl = document.getElementById('statTotal');
    const tlEl = document.getElementById('statTL');
    const freeEl = document.getElementById('statFree');
    if (totalEl) totalEl.textContent = games.length;
    if (tlEl) tlEl.textContent = games.filter(g => g.tl).length;
    if (freeEl) freeEl.textContent = games.filter(g => g.access === 'free').length;

    // Category pills (auto from tags)
    const pillHost = document.getElementById('categoryPills');
    if (pillHost) {
      const tagCounts = {};
      games.forEach(g => (g.tags || []).forEach(t => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      }));
      const sorted = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);
      pillHost.innerHTML = sorted.slice(0, 8).map(([tag, count]) =>
        `<a class="hermes-pill" href="/cari.html?tag=${encodeURIComponent(tag)}">${escapeHtml(tag)} (${count})</a>`
      ).join('');
    }
  } catch (err) {
    console.error(err);
    if (grid) grid.innerHTML = '<div class="hermes-empty">Failed to load data.</div>';
  }
}

/* ---------- GENERIC FILTERED PAGE ---------- */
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

/* ---------- TOP GAME ---------- */
async function initTopGame() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;
  try {
    const games = await loadGames();
    // Sort: featured first, then dateAdded desc, limit 20
    const sorted = [...games].sort((a, b) => {
      const fa = a.featured ? 1 : 0;
      const fb = b.featured ? 1 : 0;
      if (fb !== fa) return fb - fa;
      return sortByDateDesc(a, b);
    }).slice(0, 20);
    renderGrid(grid, sorted, 'No games yet.');
    const countEl = document.getElementById('catalogCount');
    if (countEl) countEl.textContent = sorted.length;
  } catch (err) {
    console.error(err);
    grid.innerHTML = '<div class="hermes-empty">Failed to load data.</div>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initHomepage();

  const page = document.body.dataset.page;
  if (page === 'gratis') initFilteredPage(g => g.access === 'free', 'No free games yet.');
  if (page === 'premium') initFilteredPage(g => g.access === 'premium', 'No premium games yet.');
  if (page === 'top-game') initTopGame();
});