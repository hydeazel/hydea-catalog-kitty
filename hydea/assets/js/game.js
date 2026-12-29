/* ============================================================
   HYDEA — game.js (v4 — badges platform + TL)
   ============================================================ */

/* ---------- Badge builder ---------- */
function buildBadges(game) {
  const badges = [];

  /* TL Indonesia — identity dari Blogger */
  if (game.tl) {
    badges.push('<div class="hermes-tl-badge">TL Indonesia</div>');
  }

  /* Platform (default: android) */
  const platforms = Array.isArray(game.platforms) ? game.platforms : ['android'];
  platforms.forEach(p => {
    const key = String(p).toLowerCase();
    if (key === 'android') {
      badges.push('<span class="hermes-badge hermes-badge-android"><span class="hermes-badge-icon">🤖</span>Android</span>');
    } else if (key === 'pc') {
      badges.push('<span class="hermes-badge hermes-badge-pc"><span class="hermes-badge-icon">💻</span>PC</span>');
    } else if (key === 'joiplay') {
      badges.push('<span class="hermes-badge hermes-badge-joiplay"><span class="hermes-badge-icon">🎮</span>Joiplay</span>');
    }
  });

  return badges.length ? `<div class="hermes-badges">${badges.join('')}</div>` : '';
}

/* ---------- Detail page builder ---------- */
function buildDetailPage(game) {
  const title = escapeHtml(game.title);
  const meta = escapeHtml(game.meta || '');
  const cover = escapeHtml(game.cover || '');
  const about = escapeHtml(game.about || '');
  const pw = game.pw || '';
  const primaryLabel = escapeHtml(game.linkLabel || 'Buka Link');

  const primary = game.link ? { url: game.link, label: primaryLabel } : null;
  const mirrors = (game.links || []).filter(l => l && l.url);

  return `
    <div class="hermes-container">

      <span class="hermes-label">
        <span class="hermes-label-dot"></span>
        Akses Resmi
      </span>

      ${buildBadges(game)}

      <div class="hermes-image-protect" oncontextmenu="return false;">
        <div class="hermes-watermark-bar">HYDEA LAST OF KITTY</div>
        <img
          src="${cover}"
          alt="${title} Cover"
          class="hermes-game-image"
          draggable="false"
          oncontextmenu="return false;"
          onmousedown="return false;"
          onselectstart="return false;"
        />
      </div>

      <h2 class="hermes-game-title">${title}</h2>
      <div class="hermes-game-meta">${meta}</div>

      ${pw ? `
        <div class="hermes-label" style="margin-top:8px;">
          <span class="hermes-label-dot"></span>
          Password
        </div>
        <div style="display:flex;gap:10px;align-items:center;justify-content:center;margin-bottom:16px;">
          <code style="font-family:'Courier Prime',monospace;font-size:14px;color:#edff45;background:rgba(0,0,30,0.85);padding:8px 12px;border:1px solid rgba(237,255,69,0.3);">${escapeHtml(pw)}</code>
          <button type="button" class="hermes-copy-btn" data-copy="${escapeHtml(pw)}">Copy</button>
        </div>
      ` : ''}

      ${primary ? `
        <a class="hermes-btn" href="${escapeHtml(primary.url)}" target="_blank" rel="noopener">
          <span>${escapeHtml(primary.label)}</span>
          <span class="hermes-btn-arrow">&rarr;</span>
        </a>
      ` : ''}

      ${mirrors.length ? mirrors.map(l => `
        <a class="hermes-tutorial-btn" href="${escapeHtml(l.url)}" target="_blank" rel="noopener" style="margin-top:10px;">
          <span>${escapeHtml(l.label || 'Mirror')}</span>
        </a>
      `).join('') : ''}

      ${about ? `
        <button type="button" class="hermes-tutorial-btn" data-modal="modalAbout">
          <span>ℹ️ About Game</span>
        </button>
      ` : ''}

      <div class="hermes-bottom-nav">
        <a class="hermes-bottom-item" href="${HYDEA.whatsapp}" target="_blank" rel="noopener">
          <span class="emoji">💬</span>
          <span class="meta">Saluran Resmi</span>
        </a>

        <a class="hermes-bottom-item" href="${HYDEA.youtube}" target="_blank" rel="noopener">
          <span class="emoji">📺</span>
          <span class="meta">Tutorial Download</span>
        </a>
      </div>

      <div class="hermes-footer">
        &copy; 2026 hydea last of kitty
      </div>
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

/* ---------- Detail page init ---------- */
async function initDetailPage() {
  const code = getQueryParam('code');
  const root = document.getElementById('detailRoot');
  if (!root) return;

  if (!code) {
    root.innerHTML = '<div class="hermes-empty">Missing game code.</div>';
    return;
  }

  try {
    const games = await loadGames();
    const game = games.find(g => g.code === code);
    if (!game) {
      root.innerHTML = '<div class="hermes-empty">Game not found.</div>';
      return;
    }

    saveRecentGame(game.code);

    /* Update metadata halaman */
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

    root.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy));
    });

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
  } catch (err) {
    console.error(err);
    root.innerHTML = '<div class="hermes-empty">Failed to load game.</div>';
  }
}

document.addEventListener('DOMContentLoaded', initDetailPage);
