/* ============================================================
   HYDEA — search.js (v6 — koycash-style search page)
   Fitur:
   - live search (title, meta, slug, tags, platform, TL)
   - filter platform (windows/android)
   - filter akses (free/premium)
   - filter genre (dari tags)
   - sort: relevant / newest / az
   - quick pills (Jelajahi: RPG, Visual Novel, ...)
   - hashtags bawah
   - sidebar filter collapsible di mobile
   ============================================================ */

let __allGames = [];
let __activeTag = '';
let __queryTag = '';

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
  const filterBody = document.getElementById('filterBody');

  const qParam = getQueryParam('tag');
  if (qParam) {
    input.value = qParam;
    __activeTag = qParam.toLowerCase();
  }

  /* Filter state */
  const state = {
    platforms: [],   // ['android','windows']
    access: [],      // ['free','premium']
    genres: []       // lowercase tags
  };

  /* Ambil semua tag unik + hitung */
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
      `<button class="kc-quick-pill" data-quick="${escapeHtml(t.tag)}">${escapeHtml(t.tag)}</button>`
    ).join('');

    quickPills.querySelectorAll('[data-quick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.quick;
        input.value = tag;
        __activeTag = tag.toLowerCase();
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
  }

  function buildHashTags() {
    const base = ['#Full Indonesia', '#Windows', '#Android'];
    const tags = getAllTags().slice(0, 5).map(t => '#' + t.tag);
    const all = [...base, ...tags];
    hashTags.innerHTML = all.map(h =>
      `<button class="kc-hash-tag" data-hash="${escapeHtml(h.replace('#',''))}">${escapeHtml(h)}</button>`
    ).join('');

    hashTags.querySelectorAll('[data-hash]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.hash;
        input.value = val;
        __activeTag = val.toLowerCase();
        render();
      });
    });
  }

  /* Filter checkbox handler */
  document.querySelectorAll('input[data-filter]').forEach(cb => {
    cb.addEventListener('change', () => {
      const type = cb.dataset.filter;
      const val = cb.value.toLowerCase();
      if (type === 'platform') toggleArr(state.platforms, val, cb.checked);
      if (type === 'access') toggleArr(state.access, val, cb.checked);
      if (type === 'genre') toggleArr(state.genres, val, cb.checked);
      render();
    });
  });

  function toggleArr(arr, val, on) {
    const idx = arr.indexOf(val);
    if (on && idx === -1) arr.push(val);
    if (!on && idx !== -1) arr.splice(idx, 1);
  }

  /* Filter logic */
  function applyFilters(games) {
    const q = input.value.trim().toLowerCase();

    return games.filter(g => {
      /* Query match */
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

      /* Platform filter */
      if (state.platforms.length) {
        const plats = (Array.isArray(g.platforms) && g.platforms.length ? g.platforms : ['android'])
          .map(p => String(p).toLowerCase());
        const hasMatch = state.platforms.some(p => plats.some(x => x === p || (p === 'windows' && x === 'pc')));
        if (!hasMatch) return false;
      }

      /* Access filter */
      if (state.access.length) {
        const acc = (g.access || 'premium').toLowerCase();
        if (!state.access.includes(acc)) return false;
      }

      /* Genre filter */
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
      /* relevant: TL dulu, lalu featured, lalu terbaru */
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

    renderRail(grid, sorted);   /* pakai rail card portrait 3:4 */

    if (!sorted.length) {
      grid.innerHTML = '<div class="kc-empty">Tidak ada game yang cocok. Coba hapus filter atau ubah kata kunci.</div>';
    }
  }

  input.addEventListener('input', render);
  sortSelect.addEventListener('change', render);
  submitBtn.addEventListener('click', render);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') render(); });

  /* Toggle filter sidebar (mobile) */
  if (filterToggle && filterBody) {
    filterToggle.addEventListener('click', () => {
      filterSide.classList.toggle('open');
    });
  }

  /* Load games */
  loadGames().then(games => {
    __allGames = games;
    buildQuickPills();
    buildGenreFilters();
    buildHashTags();
    render();
  }).catch(err => {
    console.error(err);
    grid.innerHTML = '<div class="kc-empty">Failed to load data.</div>';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page === 'cari') initSearchPage();
});
