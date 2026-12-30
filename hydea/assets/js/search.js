/* ============================================================
   HYDEA — search.js (v9)
   + debounce input 150ms (fix lag saat mengetik)
   ============================================================ */

let __allGames = [];

const RECENT_SEARCH_KEY = 'hydea_recent_search';

function getRecentSearches() {
  try { return JSON.parse(localStorage.getItem(RECENT_SEARCH_KEY) || '[]'); }
  catch (e) { return []; }
}
function saveRecentSearch(q) {
  q = String(q || '').trim();
  if (!q) return;
  let list = getRecentSearches().filter(x => String(x).toLowerCase() !== q.toLowerCase());
  list.unshift(q);
  list = list.slice(0, 6);
  try { localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(list)); } catch (e) {}
}

function initSearchPage() {
  const grid = document.getElementById('searchGrid');
  if (!grid) return;

  const input = document.getElementById('searchInput');
  const submitBtn = document.getElementById('searchSubmit');
  const sortSelect = document.getElementById('sortSelect');
  const resultCount = document.getElementById('searchCount');
  const resultsTitle = document.getElementById('resultsTitle');
  const quickPills = document.getElementById('quickPills');
  const hashTags = document.getElementById('hashTags');
  const genreFilters = document.getElementById('genreFilters');

  const filterSide = document.getElementById('filterSide');
  const filterToggle = document.getElementById('filterToggle');
  const filterOpen = document.getElementById('filterOpen');

  const recentWrap = document.getElementById('recentSearch');
  const recentPills = document.getElementById('recentSearchPills');
  const clearRecentSearch = document.getElementById('clearRecentSearch');

  const qParam = getQueryParam('tag');
  if (qParam) input.value = qParam;

  const state = { platforms: [], access: [], genres: [] };

  /* Debounce input — jangan re-render tiap keystroke */
  let __renderTimer = null;
  function scheduleRender() {
    if (__renderTimer) clearTimeout(__renderTimer);
    __renderTimer = setTimeout(() => { __renderTimer = null; render(); }, 150);
  }

  function getAllTags() {
    const counts = {};
    __allGames.forEach(g => (g.tags || []).forEach(t => {
      const key = String(t).trim();
      if (!key) return;
      counts[key] = (counts[key] || 0) + 1;
    }));
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([tag, count]) => ({ tag, count }));
  }

  function buildQuickPills() {
    const tags = getAllTags().slice(0, 6);
    quickPills.innerHTML = tags.map(t =>
      `<button class="kc-quick-pill" type="button" data-quick="${escapeHtml(t.tag)}">${escapeHtml(t.tag)}</button>`
    ).join('');

    quickPills.querySelectorAll('[data-quick]').forEach(btn => {
      btn.addEventListener('click', () => {
        input.value = btn.dataset.quick;
        render();
      });
    });
  }

  function buildGenreFilters() {
    const tags = getAllTags().slice(0, 12);
    genreFilters.innerHTML = tags.map(t =>
      `<label class="kc-check">
        <input type="checkbox" data-filter="genre" value="${escapeHtml(t.tag.toLowerCase())}" />
        <span class="kc-check-box"></span> ${escapeHtml(t.tag)}
      </label>`
    ).join('');

    genreFilters.querySelectorAll('input[data-filter]').forEach(cb => {
      cb.addEventListener('change', () => {
        toggleArr(state.genres, cb.value.toLowerCase(), cb.checked);
        render();
      });
    });
  }

  function buildHashTags() {
    const base = ['#Full Indonesia', '#Windows', '#Android'];
    const tags = getAllTags().slice(0, 5).map(t => '#' + t.tag);
    const all = [...base, ...tags];
    hashTags.innerHTML = all.map(h =>
      `<button class="kc-hash-tag" type="button" data-hash="${escapeHtml(h.replace('#',''))}">${escapeHtml(h)}</button>`
    ).join('');

    hashTags.querySelectorAll('[data-hash]').forEach(btn => {
      btn.addEventListener('click', () => {
        input.value = btn.dataset.hash;
        render();
      });
    });
  }

  function renderRecentSearches() {
    if (!recentWrap || !recentPills) return;
    const list = getRecentSearches();
    if (!list.length) {
      recentWrap.classList.remove('has-items');
      recentPills.innerHTML = '';
      return;
    }
    recentWrap.classList.add('has-items');
    recentPills.innerHTML = list.map(q =>
      `<button type="button" class="kc-recent-pill" data-recent="${escapeHtml(q)}">${escapeHtml(q)}</button>`
    ).join('');

    recentPills.querySelectorAll('[data-recent]').forEach(btn => {
      btn.addEventListener('click', () => {
        input.value = btn.dataset.recent;
        render();
      });
    });
  }

  function toggleArr(arr, val, on) {
    const idx = arr.indexOf(val);
    if (on && idx === -1) arr.push(val);
    if (!on && idx !== -1) arr.splice(idx, 1);
  }

  document.querySelectorAll('input[data-filter="platform"], input[data-filter="access"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const type = cb.dataset.filter;
      const val = cb.value.toLowerCase();
      if (type === 'platform') toggleArr(state.platforms, val, cb.checked);
      if (type === 'access') toggleArr(state.access, val, cb.checked);
      render();
    });
  });

  function applyFilters(games) {
    const q = input.value.trim().toLowerCase();

    return games.filter(g => {
      if (q) {
        const platforms = Array.isArray(g.platforms) && g.platforms.length ? g.platforms : ['android'];
        const hay = [
          g.title, g.meta, gameId(g),
          ...(g.tags || []),
          ...platforms,
          g.tl ? 'tl indonesia full indonesia' : ''
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (state.platforms.length) {
        const plats = (Array.isArray(g.platforms) && g.platforms.length ? g.platforms : ['android'])
          .map(p => String(p).toLowerCase());
        const hasMatch = state.platforms.some(p =>
          plats.some(x => x === p || (p === 'windows' && x === 'pc'))
        );
        if (!hasMatch) return false;
      }

      if (state.access.length) {
        const acc = (g.access || 'premium').toLowerCase();
        if (!state.access.includes(acc)) return false;
      }

      if (state.genres.length) {
        const gTags = (g.tags || []).map(t => String(t).toLowerCase());
        const hasMatch = state.genres.some(gt => gTags.some(t => t.includes(gt)));
        if (!hasMatch) return false;
      }

      return true;
    });
  }

  function sortGames(list) {
    const sort = sortSelect.value;
    const copy = [...list];
    if (sort === 'newest') {
      copy.sort((a, b) => (b.dateAdded || '').localeCompare(a.dateAdded || ''));
    } else if (sort === 'az') {
      copy.sort((a, b) => String(a.title || '').localeCompare(String(b.title || '')));
    } else {
      copy.sort((a, b) => {
        const ta = a.tl ? 1 : 0;
        const tb = b.tl ? 1 : 0;
        if (tb !== ta) return tb - ta;
        const fa = a.featured ? 1 : 0;
        const fb = b.featured ? 1 : 0;
        if (fb !== fa) return fb - fa;
        return (b.dateAdded || '').localeCompare(a.dateAdded || '');
      });
    }
    return copy;
  }

  function render() {
    const filtered = applyFilters(__allGames);
    const sorted = sortGames(filtered);

    if (resultCount) resultCount.textContent = sorted.length;
    if (resultsTitle) {
      const q = input.value.trim();
      resultsTitle.textContent = q ? `Hasil untuk "${q}"` : 'Game Populer';
    }

    if (!sorted.length) {
      grid.innerHTML = '<div class="kc-empty">Tidak ada game yang cocok. Coba hapus filter atau ubah kata kunci.</div>';
      return;
    }

    renderRail(grid, sorted);
  }

  /* Debounce input events */
  input.addEventListener('input', scheduleRender);

  sortSelect.addEventListener('change', render);

  submitBtn.addEventListener('click', () => {
    if (__renderTimer) { clearTimeout(__renderTimer); __renderTimer = null; }
    saveRecentSearch(input.value);
    render();
    renderRecentSearches();
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      if (__renderTimer) { clearTimeout(__renderTimer); __renderTimer = null; }
      saveRecentSearch(input.value);
      render();
      renderRecentSearches();
    }
  });

  function toggleFilter() {
    if (!filterSide) return;
    filterSide.classList.toggle('open');
  }
  if (filterOpen) filterOpen.addEventListener('click', toggleFilter);
  if (filterToggle) filterToggle.addEventListener('click', toggleFilter);

  if (clearRecentSearch) {
    clearRecentSearch.addEventListener('click', () => {
      localStorage.removeItem(RECENT_SEARCH_KEY);
      renderRecentSearches();
    });
  }

  loadGames().then(games => {
    __allGames = games;
    buildQuickPills();
    buildGenreFilters();
    buildHashTags();
    renderRecentSearches();
    render();
  }).catch(err => {
    console.error(err);
    grid.innerHTML = '<div class="kc-empty">Failed to load data.</div>';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page === 'cari') initSearchPage();
});
