/* ============================================================
   HYDEA — search.js (v5)
   Live search — title, meta, slug, tags, platform, TL
   Identifier: slug
   ============================================================ */

let __allGames = [];

async function initSearch() {
  const grid = document.getElementById('searchGrid');
  if (!grid) return;

  try {
    __allGames = await loadGames();
  } catch (err) {
    grid.innerHTML = '<div class="kc-empty">Failed to load data.</div>';
    return;
  }

  const input = document.getElementById('searchInput');
  const resultCount = document.getElementById('searchCount');
  const tag = getQueryParam('tag');
  if (tag) input.value = tag;

  function run() {
    const q = input.value.trim().toLowerCase();
    const results = __allGames.filter(g => {
      if (!q) return true;
      const platforms = Array.isArray(g.platforms) && g.platforms.length
        ? g.platforms : ['android'];
      const hay = [
        g.title,
        g.meta,
        gameId(g),
        ...(g.tags || []),
        ...platforms,
        g.tl ? 'tl indonesia' : ''
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
    renderDense(grid, results, 'No results found.');
    if (resultCount) resultCount.textContent = results.length;
  }

  input.addEventListener('input', run);
  run();
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page === 'cari') initSearch();
});
