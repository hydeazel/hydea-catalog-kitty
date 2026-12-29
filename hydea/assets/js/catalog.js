/* ============================================================
   HYDEA — catalog.js (v4 — badges platform + TL)
   ============================================================ */

/* ---------- Mini badges (untuk card) ---------- */
function buildCardBadges(game) {
  const badges = [];

  if (game.tl) {
    badges.push('<span class="hermes-card-badge hermes-card-badge-tl" title="TL Indonesia">🇮🇩</span>');
  }

  const platforms = Array.isArray(game.platforms) ? game.platforms : ['android'];
  platforms.forEach(p => {
    const key = String(p).toLowerCase();
    if (key === 'android') {
      badges.push('<span class="hermes-card-badge hermes-card-badge-android" title="Android">🤖</span>');
    } else if (key === 'pc') {
      badges.push('<span class="hermes-card-badge hermes-card-badge-pc" title="PC">💻</span>');
    } else if (key === 'joiplay') {
      badges.push('<span class="hermes-card-badge hermes-card-badge-joiplay" title="Joiplay">🎮</span>');
    }
  });

  return badges.length ? `<div class="hermes-card-badges">${badges.join('')}</div>` : '';
}

/* ---------- Card builder ---------- */
function buildGameCard(game) {
  const href = `/game.html?code=${encodeURIComponent(game.code)}`;
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');

  return `
    <a class="hermes-card-link" href="${href}">
      <div class="hermes-image-protect" oncontextmenu="return false;">
        <div class="hermes-watermark-bar">HYDEA LAST OF KITTY</div>
        <img class="hermes-game-image" src="${cover}" alt="${title}" loading="lazy"
             draggable="false" oncontextmenu="return false;" />
      </div>
      <div class="hermes-game-title">${title}</div>
      <div class="hermes-game-meta">${meta}</div>
      ${buildCardBadges(game)}
    </a>
  `;
}

/* ---------- Grid renderer ---------- */
function renderGrid(container, games, emptyMsg = 'Belum ada game.') {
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

/* ---------- Recent section ---------- */
function initRecent(allGames) {
  const section = document.getElementById('recentSection');
  const grid = document.getElementById('recentGrid');
  const clearBtn = document.getElementById('clearRecent');
  if (!section || !grid) return;

  const codes = loadRecentCodes();
  const games = codes.map(c => allGames.find(g => g.code === c)).filter(Boolean);

  if (games.length === 0) {
    section.style.display = 'none';
    return;
  }
  section.style.display = '';
  renderGrid(grid, games);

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
  const latestGrid = document.getElementById('latestGrid');
  const premiumGrid = document.getElementById('premiumGrid');
  if (!latestGrid && !premiumGrid) return;

  try {
    const games = await loadGames();

    const latest = [...games].sort(sortByDateDesc);
    if (latestGrid) renderGrid(latestGrid, latest.slice(0, 8), 'Belum ada game.');

    if (premiumGrid) {
      const premium = games.filter(isPremium).sort(sortByDateDesc).slice(0, 4);
      if (premium.length > 0) {
        renderGrid(premiumGrid, premium);
      } else {
        const section = premiumGrid.closest('.hermes-section');
        if (section) section.style.display = 'none';
      }
    }

    initRecent(games);

    const pillHost = document.getElementById('categoryPills');
    if (pillHost) {
      const tagCounts = {};
      games.forEach(g => (g.tags || []).forEach(t => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      }));
      const sorted = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]).slice(0, 8);
      pillHost.innerHTML = sorted.map(([tag]) =>
        `<a class="hermes-pill" href="/cari.html?tag=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>`
      ).join('');
      if (sorted.length === 0) pillHost.style.display = 'none';
    }
  } catch (err) {
    console.error(err);
    if (latestGrid) latestGrid.innerHTML = '<div class="hermes-empty">Failed to load data.</div>';
  }
}

/* ---------- Filtered pages ---------- */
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
