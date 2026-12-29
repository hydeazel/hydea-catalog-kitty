/* ============================================================
   HYDEA — game.js (v6)
   Detail page koycash-style + identity preserved
   Identifier: slug (code dihapus)
   ============================================================ */

function escUrl(u) {
  return String(u || '').replace(/"/g, '%22').replace(/'/g, '%27')
    .replace(/\)/g, '%29').replace(/\(/g, '%28');
}

function platformIconsDetail(game) {
  const platforms = Array.isArray(game.platforms) && game.platforms.length
    ? game.platforms : ['android'];
  return platforms.map(p => {
    const k = String(p).toLowerCase();
    if (k === 'android') return '<span class="kc-stat-plat" title="Android">🤖</span>';
    if (k === 'pc') return '<span class="kc-stat-plat" title="PC">💻</span>';
    if (k === 'joiplay') return '<span class="kc-stat-plat" title="Joiplay">🎮</span>';
    return '';
  }).join('');
}

function platformIconsInfo(game) {
  const platforms = Array.isArray(game.platforms) && game.platforms.length
    ? game.platforms : ['android'];
  return platforms.map(p => {
    const k = String(p).toLowerCase();
    if (k === 'android') return '<span class="kc-info-plat" title="Android">🤖</span>';
    if (k === 'pc') return '<span class="kc-info-plat" title="PC">💻</span>';
    if (k === 'joiplay') return '<span class="kc-info-plat" title="Joiplay">🎮</span>';
    return '';
  }).join('');
}

function formatPosting(g) {
  if (!g.dateAdded) return '—';
  const d = new Date(g.dateAdded + 'T00:00:00');
  if (isNaN(d)) return '—';
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function getScreenshots(game) {
  if (Array.isArray(game.screenshots) && game.screenshots.length) {
    return game.screenshots.filter(Boolean);
  }
  return game.cover ? [game.cover] : [];
}

/* ============================================================
   DETAIL BUILDER
   ============================================================ */
function buildDetailPage(game) {
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');
  const coverBg = escUrl(game.cover || '');
  const about = escapeHtml(game.about || '');
  const pw = game.pw || '';
  const isPrem = (game.access || 'premium') === 'premium';

  const tags = game.tags || [];
  const chips = tags.slice(0, 4)
    .map(t => `<a class="kc-genre-chip" href="/cari.html?tag=${encodeURIComponent(t)}">${escapeHtml(t)}</a>`)
    .join('');
  const moreCount = tags.length > 4
    ? `<span class="kc-genre-chip">+${tags.length - 4} genre</span>` : '';

  const badges = [];
  badges.push(isPrem
    ? '<span class="kc-inline-badge kc-inline-prem">👑 PREMIUM</span>'
    : '<span class="kc-inline-badge kc-inline-free">✓ GRATIS</span>');
  if (game.tl) badges.push('<span class="kc-inline-badge kc-inline-tl">🇮🇩 TL Indonesia</span>');

  const shots = getScreenshots(game);
  const shotsHtml = shots.map((s, i) => `
    <div class="kc-shot">
      <img src="${escapeHtml(s)}" alt="${title} screenshot ${i + 1}"
           loading="lazy" draggable="false" oncontextmenu="return false;">
      <span class="kc-shot-tag">${i === 0 ? 'Cover' : 'Screenshot ' + i}</span>
    </div>
  `).join('');

  const primaryLabel = escapeHtml(game.linkLabel || 'Download Game');
  const primary = game.link ? { url: game.link, label: primaryLabel } : null;
  const mirrors = (game.links || []).filter(l => l && l.url);

  const version = escapeHtml(game.version || '—');
  const size = escapeHtml(game.size || '—');
  const year = escapeHtml(game.year || '—');
  const studio = escapeHtml(game.studio || '—');
  const posting = formatPosting(game);
  const status = isPrem ? 'Premium' : 'Gratis / Free';
  const bahasa = game.tl ? 'Indonesia' : 'Original';

  return `
    <!-- ===== HERO ===== -->
    <section class="kc-detail-hero">
      <div class="kc-detail-hero-bg" style="background-image:url(&quot;${coverBg}&quot;)"></div>
      <div class="kc-detail-hero-overlay"></div>
      <div class="kc-detail-hero-inner">
        <div class="kc-detail-poster" oncontextmenu="return false;">
          <div class="kc-wm">HYDEA LAST OF KITTY</div>
          <img src="${cover}" alt="${title}" draggable="false" oncontextmenu="return false;">
        </div>
        <div class="kc-detail-info">
          <div class="kc-detail-badges">${badges.join('')}</div>
          <h1 class="kc-detail-title">${title}</h1>
          <div class="kc-detail-genres">
            ${chips}${moreCount}
          </div>
          <button type="button" class="kc-shots-toggle" id="gotoShots">🖼 Lihat screenshot ›</button>
        </div>
      </div>
    </section>

    <!-- ===== STATS STRIP ===== -->
    <div class="kc-stats-strip">
      <div class="kc-stat-cell">
        <div class="kc-stat-label">Versi Game</div>
        <div class="kc-stat-value">${version}</div>
      </div>
      <div class="kc-stat-cell">
        <div class="kc-stat-label">Bahasa</div>
        <div class="kc-stat-value">
          ${game.tl ? '<span class="kc-stat-lang">🇮🇩 Indonesia</span>' : escapeHtml(bahasa)}
        </div>
      </div>
      <div class="kc-stat-cell">
        <div class="kc-stat-label">Ukuran Game</div>
        <div class="kc-stat-value">${size}</div>
      </div>
      <div class="kc-stat-cell">
        <div class="kc-stat-label">Platform</div>
        <div class="kc-stat-value"><span class="kc-stat-plats">${platformIconsDetail(game)}</span></div>
      </div>
    </div>

    <!-- ===== GRID: LEFT + SIDEBAR ===== -->
    <div class="kc-detail-grid">

      <div class="kc-detail-left">
        <div class="kc-panel">
          <h2 class="kc-panel-title">Tentang Game</h2>
          <p class="kc-about-text">${about || meta}</p>
          ${about ? `
            <button type="button" class="hermes-tutorial-btn" data-modal="modalAbout" style="margin-top:6px;">
              <span>ℹ️ About Game</span>
            </button>
          ` : ''}
        </div>

        <div class="kc-panel" id="shotsPanel">
          <div class="kc-shots-head">
            <div>
              <h2 class="kc-panel-title" style="margin:0 0 2px;">Screenshot Game</h2>
              <div class="kc-shots-counter" id="shotsCounter">1 / ${shots.length}</div>
            </div>
            <div class="kc-shots-arrows">
              <button class="kc-circle-btn" data-shots-scroll="-1" aria-label="Geser kiri">‹</button>
              <button class="kc-circle-btn" data-shots-scroll="1" aria-label="Geser kanan">›</button>
            </div>
          </div>
          <div class="kc-shots-rail" id="shotsRail">${shotsHtml}</div>
        </div>

        <!-- identitas Blogger: bottom nav WA + YouTube -->
        <div class="hermes-bottom-nav" style="margin-top:6px;">
          <a class="hermes-bottom-item" href="${HYDEA.whatsapp}" target="_blank" rel="noopener">
            <span class="emoji">💬</span>
            <span class="meta">Saluran Resmi</span>
          </a>
          <a class="hermes-bottom-item" href="${HYDEA.youtube}" target="_blank" rel="noopener">
            <span class="emoji">📺</span>
            <span class="meta">Tutorial Download</span>
          </a>
        </div>
      </div>

      <aside class="kc-detail-side">
        <div class="kc-dl-card">
          <div class="kc-dl-badges">
            ${isPrem
              ? '<span class="kc-inline-badge kc-inline-prem">👑 PREMIUM</span>'
              : '<span class="kc-inline-badge kc-inline-free">✓ GRATIS</span>'}
          </div>
          <h2 class="kc-dl-title">Download Game</h2>

          ${pw ? `
            <div class="kc-pw-box">
              <code>${escapeHtml(pw)}</code>
              <button type="button" class="hermes-copy-btn" data-copy="${escapeHtml(pw)}">Copy</button>
            </div>
          ` : ''}

          ${primary ? `
            <a class="kc-dl-btn" href="${escapeHtml(primary.url)}" target="_blank" rel="noopener">
              <span>⬇ ${escapeHtml(primary.label)}</span>
              <span class="kc-dl-btn-arrow">&rarr;</span>
            </a>
          ` : ''}

          ${mirrors.map(l => `
            <a class="kc-side-btn" href="${escapeHtml(l.url)}" target="_blank" rel="noopener" style="margin-top:10px;">
              <span>🔗 ${escapeHtml(l.label || 'Mirror')}</span>
              <span class="kc-side-btn-arrow">↗</span>
            </a>
          `).join('')}

          <p class="kc-dl-note">File dan petunjuk tersedia di halaman download.</p>
          <a class="kc-dl-guide" href="/cara.html">Panduan download ›</a>
        </div>

        <div class="kc-panel">
          <h2 class="kc-panel-title">Informasi Game</h2>
          <ul class="kc-info-list">
            <li class="kc-info-row">
              <span class="kc-info-key">Versi Game</span>
              <span class="kc-info-val">${version}</span>
            </li>
            <li class="kc-info-row">
              <span class="kc-info-key">Platform</span>
              <span class="kc-info-val"><span class="kc-info-plats">${platformIconsInfo(game)}</span></span>
            </li>
            <li class="kc-info-row">
              <span class="kc-info-key">Bahasa</span>
              <span class="kc-info-val">
                ${game.tl ? '<span class="kc-stat-lang">🇮🇩 Indonesia</span>' : escapeHtml(bahasa)}
              </span>
            </li>
            <li class="kc-info-row">
              <span class="kc-info-key">Ukuran File</span>
              <span class="kc-info-val">${size}</span>
            </li>
            <li class="kc-info-row">
              <span class="kc-info-key">Tahun Rilis</span>
              <span class="kc-info-val">${year}</span>
            </li>
            <li class="kc-info-row">
              <span class="kc-info-key">Studio</span>
              <span class="kc-info-val">${studio}</span>
            </li>
            <li class="kc-info-row">
              <span class="kc-info-key">Posting</span>
              <span class="kc-info-val">${escapeHtml(posting)}</span>
            </li>
            <li class="kc-info-row">
              <span class="kc-info-key">Status Game</span>
              <span class="kc-info-val">${escapeHtml(status)}</span>
            </li>
          </ul>
        </div>

        <div class="kc-detail-side-actions">
          <a class="kc-side-btn" href="${HYDEA.whatsapp}" target="_blank" rel="noopener">
            <span>🚩 Laporkan Masalah</span>
            <span class="kc-side-btn-arrow">›</span>
          </a>
          <button type="button" class="kc-side-btn" id="shareGameBtn">
            <span>↗ Bagikan Game</span>
            <span class="kc-side-btn-arrow">›</span>
          </button>
        </div>
      </aside>
    </div>

    ${about ? `
      <div class="hermes-modal" id="modalAbout" role="dialog" aria-modal="true">
        <div class="hermes-modal-card">
          <button type="button" class="hermes-modal-close" data-close>&times;</button>
          <h3>${title}</h3>
          <p>${about}</p>
        </div>
      </div>
    ` : ''}
  `;
}

/* ============================================================
   SUGGESTION — "Mungkin Kamu Suka"
   ============================================================ */
function buildSuggestions(allGames, current) {
  const curTags = (current.tags || []).map(t => String(t).toLowerCase());
  const curId = gameId(current);
  const others = allGames.filter(g => gameId(g) !== curId);

  const scored = others.map(g => {
    const gTags = (g.tags || []).map(t => String(t).toLowerCase());
    const overlap = gTags.filter(t => curTags.includes(t)).length;
    return { g, overlap };
  });

  scored.sort((a, b) => {
    if (b.overlap !== a.overlap) return b.overlap - a.overlap;
    return (b.g.dateAdded || '').localeCompare(a.g.dateAdded || '');
  });

  return scored.slice(0, 12).map(s => s.g);
}

function renderSuggestions(games, current) {
  const slot = document.getElementById('suggestSlot');
  if (!slot) return;
  const list = buildSuggestions(games, current);
  if (!list.length) return;

  slot.innerHTML = `
    <section class="kc-section kc-suggest-section">
      <div class="kc-section-head">
        <div>
          <h2 class="kc-section-title">Mungkin Kamu Suka</h2>
          <p class="kc-section-sub">Rekomendasi game dari hydea last of kitty</p>
        </div>
        <div class="kc-section-actions">
          <button class="kc-circle-btn" data-rail-scroll="suggestRail" data-dir="-1" aria-label="Geser kiri">‹</button>
          <button class="kc-circle-btn" data-rail-scroll="suggestRail" data-dir="1" aria-label="Geser kanan">›</button>
        </div>
      </div>
      <div class="kc-rail" id="suggestRail">${list.map(buildRailCard).join('')}</div>
    </section>
  `;
  if (typeof bindRailButtons === 'function') bindRailButtons();
}

/* ============================================================
   INIT DETAIL
   ============================================================ */
async function initDetailPage() {
  const slug = getQueryParam('slug');
  const root = document.getElementById('detailRoot');
  if (!root) return;

  if (!slug) {
    root.innerHTML = '<div class="kc-empty">Missing game slug.</div>';
    return;
  }

  try {
    const games = await loadGames();
    const game = games.find(g => gameId(g) === slug);
    if (!game) {
      root.innerHTML = '<div class="kc-empty">Game not found.</div>';
      return;
    }

    saveRecentGame(gameId(game));

    /* metadata */
    document.title = `${game.title} — hydea last of kitty`;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogImg = document.querySelector('meta[property="og:image"]');
    const twImg = document.querySelector('meta[name="twitter:image"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogTitle) ogTitle.setAttribute('content', game.title);
    if (ogDesc) ogDesc.setAttribute('content', 'hydea last of kitty - Akses Resmi');
    if (ogImg && game.cover) ogImg.setAttribute('content', game.cover);
    if (twImg && game.cover) twImg.setAttribute('content', game.cover);

    root.innerHTML = buildDetailPage(game);

    /* copy password */
    root.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy));
    });

    /* modal about */
    root.querySelectorAll('[data-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = document.getElementById(btn.getAttribute('data-modal'));
        if (modal) modal.classList.add('is-open');
      });
    });
    root.querySelectorAll('.hermes-modal').forEach(modal => {
      modal.addEventListener('click', e => {
        if (e.target === modal || e.target.hasAttribute('data-close')) {
          modal.classList.remove('is-open');
        }
      });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        root.querySelectorAll('.hermes-modal.is-open').forEach(m => m.classList.remove('is-open'));
      }
    });

    /* goto screenshots */
    const goto = document.getElementById('gotoShots');
    const shotsPanel = document.getElementById('shotsPanel');
    if (goto && shotsPanel) {
      goto.addEventListener('click', () => {
        shotsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    /* shots carousel */
    const rail = document.getElementById('shotsRail');
    const counter = document.getElementById('shotsCounter');
    if (rail) {
      const shots = rail.querySelectorAll('.kc-shot');
      const total = shots.length;
      function updateCounter() {
        if (!counter || !shots.length) return;
        const first = shots[0];
        const w = first.offsetWidth + 12;
        const idx = Math.min(total, Math.max(1, Math.round(rail.scrollLeft / w) + 1));
        counter.textContent = `${idx} / ${total}`;
      }
      rail.addEventListener('scroll', updateCounter, { passive: true });
      root.querySelectorAll('[data-shots-scroll]').forEach(btn => {
        btn.addEventListener('click', () => {
          const dir = parseInt(btn.dataset.shotsScroll, 10) || 1;
          const w = (shots[0] ? shots[0].offsetWidth : 400) + 12;
          rail.scrollBy({ left: dir * w, behavior: 'smooth' });
        });
      });
      updateCounter();
    }

    /* share */
    const shareBtn = document.getElementById('shareGameBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const url = window.location.href;
        const shareData = { title: game.title, text: `${game.title} — hydea last of kitty`, url };
        if (navigator.share) {
          try { await navigator.share(shareData); return; } catch (e) {}
        }
        copyText(url);
      });
    }

    /* suggestions */
    renderSuggestions(games, game);

  } catch (err) {
    console.error(err);
    root.innerHTML = '<div class="kc-empty">Failed to load game.</div>';
  }
}

document.addEventListener('DOMContentLoaded', initDetailPage);
