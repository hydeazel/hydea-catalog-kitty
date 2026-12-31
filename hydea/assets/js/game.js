/* ============================================================
   HYDEA — game.js (v11 — koycash 1:1 detail page)
   ============================================================ */

function escUrl(u) {
  return String(u || '').replace(/"/g, '%22').replace(/'/g, '%27')
    .replace(/\)/g, '%29').replace(/\(/g, '%28');
}

var G_ICON_ANDROID = 'https://cdn.photo2url.com/uploads/2026/12/aa1f4d1a-9833-4cf6-87f5-86cc9e5060e0.png';
var G_ICON_WINDOWS = 'https://cdn.photo2url.com/uploads/2026/12/3f977f09-153e-4e54-bf8b-b738e6cdcd6e.png';

var G_GLOBE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';

/* ---------- Platform icons (rounded square, koycash style) ---------- */
function platformIconsBox(game) {
  var platforms = Array.isArray(game.platforms) && game.platforms.length
    ? game.platforms : ['android'];
  return platforms.map(function(p) {
    var k = String(p).toLowerCase();
    if (k === 'android') {
      return '<span class="os-icon os-android" title="Android"><img src="' + G_ICON_ANDROID + '" alt="Android"></span>';
    }
    if (k === 'pc' || k === 'windows') {
      return '<span class="os-icon os-windows" title="Windows"><img src="' + G_ICON_WINDOWS + '" alt="Windows"></span>';
    }
    if (k === 'joiplay') {
      return '<span class="os-icon os-joiplay" title="Joiplay">🎮</span>';
    }
    return '';
  }).join('');
}

function formatPosting(g) {
  if (!g.dateAdded) return '—';
  var d = new Date(g.dateAdded + 'T00:00:00');
  if (isNaN(d)) return '—';
  var months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
}

function getScreenshots(game) {
  if (Array.isArray(game.screenshots) && game.screenshots.length) {
    return game.screenshots.filter(Boolean);
  }
  return game.cover ? [game.cover] : [];
}

/* ---------- Build detail page (koycash 1:1) ---------- */
function buildDetailPage(game) {
  var title = escapeHtml(game.title);
  var meta = escapeHtml(game.meta || '');
  var cover = escapeHtml(game.cover || '');
  var about = escapeHtml(game.about || '');
  var pw = game.pw || '';
  var isPrem = (game.access || 'premium') === 'premium';

  var tags = game.tags || [];
  var chips = tags.slice(0, 4)
    .map(function(t) {
      return '<a class="genre-chip" href="/cari.html?tag=' + encodeURIComponent(t) + '">' + escapeHtml(t) + '</a>';
    }).join('');
  var moreCount = tags.length > 4
    ? '<span class="genre-chip is-more">+' + (tags.length - 4) + ' genre</span>' : '';

  var badgeText = isPrem ? '👑 PREMIUM' : '✓ FREE / GRATIS';
  var badgeCls = isPrem ? 'is-premium' : 'is-free';
  var accessBadge = '<span class="access-badge ' + badgeCls + '">' + badgeText + '</span>';

  var shots = getScreenshots(game);
  var shotsHtml = shots.map(function(s, i) {
    return '<div class="gallery-slide">' +
      '<img src="' + escapeHtml(s) + '" alt="' + title + ' screenshot ' + (i + 1) + '" loading="lazy" draggable="false" oncontextmenu="return false;">' +
      '<span class="gallery-slide-tag">' + (i === 0 ? 'Cover' : 'Screenshot ' + i) + '</span>' +
    '</div>';
  }).join('');

  var slidesHtml = shots.map(function(s, i) {
    return '<div class="detail-slide ' + (i === 0 ? 'is-active' : '') + '" style="background-image:url(&quot;' + escUrl(s) + '&quot;)"></div>';
  }).join('');

  var primaryLabel = escapeHtml(game.linkLabel || 'Download Game');
  var primary = game.link ? { url: game.link, label: primaryLabel } : null;
  var mirrors = (game.links || []).filter(function(l) { return l && l.url; });

  var version = escapeHtml(game.version || '—');
  var size = escapeHtml(game.size || '—');
  var year = escapeHtml(game.year || '—');
  var studio = escapeHtml(game.studio || '—');
  var posting = formatPosting(game);
  var status = isPrem ? 'Premium' : 'Gratis / Free';

  var langPill = game.tl
    ? '<span class="lang-pill">' + G_GLOBE + ' Indonesia</span>'
    : '<strong class="meta-item-value">Original</strong>';

  var html = '';

  /* ==== BREADCRUMB ==== */
  html += '<nav class="breadcrumb" aria-label="Breadcrumb">';
  html += '<a href="/index.html">Home</a><span>›</span><span>' + title + '</span>';
  html += '</nav>';

  /* ==== HERO ==== */
  html += '<section class="detail-hero" data-detail-hero>';
  html += '<div class="detail-hero-slider">' + slidesHtml + '</div>';
  html += '<div class="detail-hero-overlay"></div>';
  html += '<div class="detail-hero-info">';
  html += '<div class="detail-identity">';
  html += '<div class="detail-poster" oncontextmenu="return false;">';
  html += '<div class="kc-wm">HYDEA LAST OF KITTY</div>';
  html += '<img src="' + cover + '" alt="' + title + '" draggable="false" oncontextmenu="return false;">';
  html += '<span class="detail-poster-index" id="heroCounter">1 / ' + shots.length + '</span>';
  html += '</div>';
  html += '<div class="detail-title-block">';
  html += accessBadge;
  html += '<h1 class="detail-title">' + title + '</h1>';
  html += '<div class="genre-group">' + chips + moreCount + '</div>';
  html += '<a class="detail-preview-link" href="#detail-gallery" id="gotoShots">🖼 Lihat screenshot ›</a>';
  html += '</div>';
  html += '</div>';
  html += '<div class="detail-slider-nav">';
  html += '<button type="button" class="detail-slider-btn" data-hero-prev aria-label="Sebelumnya">‹</button>';
  html += '<button type="button" class="detail-slider-btn" data-hero-next aria-label="Berikutnya">›</button>';
  html += '</div>';
  html += '</div>';
  html += '</section>';

  /* ==== META STRIP (2x2) ==== */
  html += '<section class="detail-meta-strip">';
  html += '<div class="meta-item">';
  html += '<span class="meta-item-label">Versi Game</span>';
  html += '<strong class="meta-item-value">' + version + '</strong>';
  html += '</div>';
  html += '<div class="meta-item">';
  html += '<span class="meta-item-label">Bahasa</span>';
  html += langPill;
  html += '</div>';
  html += '<div class="meta-item">';
  html += '<span class="meta-item-label">Ukuran Game</span>';
  html += '<strong class="meta-item-value">' + size + '</strong>';
  html += '</div>';
  html += '<div class="meta-item">';
  html += '<span class="meta-item-label">Platform</span>';
  html += '<div class="platform-links">' + platformIconsBox(game) + '</div>';
  html += '</div>';
  html += '</section>';

  /* ==== CONTENT: main + sidebar ==== */
  html += '<div class="detail-content">';

  /* LEFT (main column) */
  html += '<div class="detail-main-column">';

  /* Tab bar */
  html += '<nav class="detail-tab-bar">';
  html += '<button type="button" class="detail-tab is-active" data-tab="detail-about">Tentang</button>';
  html += '<button type="button" class="detail-tab" data-tab="detail-gallery">Screenshot</button>';
  html += '<button type="button" class="detail-tab" data-tab="detail-info">Informasi</button>';
  html += '</nav>';

  /* About section */
  html += '<section class="detail-section" id="detail-about">';
  html += '<div class="section-head"><div><h2 class="section-title">Tentang Game</h2></div></div>';
  html += '<p class="detail-desc">' + (about || meta) + '</p>';
  if (about) {
    html += '<button type="button" class="hermes-tutorial-btn" data-modal="modalAbout" style="margin-top:8px;"><span>ℹ️ About Game</span></button>';
  }
  html += '</section>';

  /* Gallery section */
  html += '<section class="detail-section" id="detail-gallery">';
  html += '<div class="section-head">';
  html += '<div>';
  html += '<h2 class="section-title">Screenshot Game</h2>';
  html += '<p class="section-sub">Geser kiri / kanan · Ketuk untuk memperbesar</p>';
  html += '</div>';
  html += '<div class="gallery-controls">';
  html += '<span class="gallery-counter" id="shotsCounter">1 / ' + shots.length + '</span>';
  html += '<button type="button" class="gallery-nav-btn" data-shots-scroll="-1" aria-label="Sebelumnya">‹</button>';
  html += '<button type="button" class="gallery-nav-btn" data-shots-scroll="1" aria-label="Berikutnya">›</button>';
  html += '</div>';
  html += '</div>';
  html += '<div class="detail-gallery-rail" id="shotsRail">' + shotsHtml + '</div>';
  html += '</section>';

  /* Info section */
  html += '<section class="detail-info" id="detail-info">';
  html += '<div class="section-head"><div><h2 class="section-title">Informasi Game</h2></div></div>';
  html += '<ul class="detail-info-list">';
  html += '<li class="detail-info-item"><span class="detail-info-label">Versi Game</span><strong class="detail-info-value">' + version + '</strong></li>';
  html += '<li class="detail-info-item"><span class="detail-info-label">Platform</span><div class="platform-links">' + platformIconsBox(game) + '</div></li>';
  html += '<li class="detail-info-item"><span class="detail-info-label">Bahasa</span>' + (game.tl ? '<span class="lang-pill">' + G_GLOBE + ' Indonesia</span>' : '<strong class="detail-info-value">Original</strong>') + '</li>';
  html += '<li class="detail-info-item"><span class="detail-info-label">Ukuran File</span><strong class="detail-info-value">' + size + '</strong></li>';
  html += '<li class="detail-info-item"><span class="detail-info-label">Tahun Rilis</span><strong class="detail-info-value">' + year + '</strong></li>';
  html += '<li class="detail-info-item"><span class="detail-info-label">Studio</span><strong class="detail-info-value">' + studio + '</strong></li>';
  html += '<li class="detail-info-item"><span class="detail-info-label">Posting</span><strong class="detail-info-value">' + escapeHtml(posting) + '</strong></li>';
  html += '<li class="detail-info-item"><span class="detail-info-label">Status Game</span><strong class="detail-info-value">' + escapeHtml(status) + '</strong></li>';
  html += '</ul>';
  html += '</section>';

  /* Action row */
  html += '<div class="detail-action-row">';
  html += '<a class="detail-action-btn" href="' + HYDEA.whatsapp + '" target="_blank" rel="noopener"><span>🚩 Laporkan Masalah</span><span class="detail-action-arrow">›</span></a>';
  html += '<button type="button" class="detail-action-btn" id="shareGameBtn"><span>↗ Bagikan Game</span><span class="detail-action-arrow">›</span></button>';
  html += '</div>';

  /* Bottom nav WA + YouTube (identity) */
  html += '<div class="hermes-bottom-nav" style="margin-top:14px;">';
  html += '<a class="hermes-bottom-item" href="' + HYDEA.whatsapp + '" target="_blank" rel="noopener"><span class="emoji">💬</span><span class="meta">Saluran Resmi</span></a>';
  html += '<a class="hermes-bottom-item" href="' + HYDEA.youtube + '" target="_blank" rel="noopener"><span class="emoji">📺</span><span class="meta">Tutorial Download</span></a>';
  html += '</div>';

  html += '</div>'; /* /detail-main-column */

  /* RIGHT (sidebar download card) */
  html += '<aside class="detail-download">';
  html += '<div class="download-head">';
  html += accessBadge;
  html += '<h2>Download Game</h2>';
  html += '</div>';

  if (pw) {
    html += '<div class="kc-pw-box"><code>' + escapeHtml(pw) + '</code>' +
      '<button type="button" class="hermes-copy-btn" data-copy="' + escapeHtml(pw) + '">Copy</button></div>';
  }

  if (primary) {
    html += '<a class="detail-download-btn" href="' + escapeHtml(primary.url) + '" target="_blank" rel="noopener">' +
      '<span>⬇ ' + escapeHtml(primary.label) + '</span>' +
      '<span class="download-arrow">›</span>' +
    '</a>';
  }

  mirrors.forEach(function(l) {
    html += '<a class="detail-side-btn" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener">' +
      '<span>🔗 ' + escapeHtml(l.label || 'Mirror') + '</span>' +
      '<span class="detail-side-arrow">›</span>' +
    '</a>';
  });

  html += '<p class="download-note">File dan petunjuk tersedia di halaman download.</p>';
  html += '<a class="download-guide" href="/cara.html">Panduan download ›</a>';
  html += '</aside>';

  html += '</div>'; /* /detail-content */

  /* Modal About (identity) */
  if (about) {
    html += '<div class="hermes-modal" id="modalAbout" role="dialog" aria-modal="true">' +
      '<div class="hermes-modal-card">' +
      '<button type="button" class="hermes-modal-close" data-close>&times;</button>' +
      '<h3>' + title + '</h3>' +
      '<p>' + about + '</p>' +
      '</div></div>';
  }

  return html;
}

/* ---------- Sticky download bar (mobile only) ---------- */
function buildStickyDownload(game) {
  if (!game.link) return null;
  var version = escapeHtml(game.version || '—');
  var label = escapeHtml(game.linkLabel || 'Download Game');
  var bar = document.createElement('div');
  bar.className = 'detail-sticky-download';
  bar.id = 'detailSticky';
  bar.innerHTML =
    '<div class="detail-sticky-info">' +
      '<span class="detail-sticky-label">VERSI GAME</span>' +
      '<strong class="detail-sticky-version">' + version + '</strong>' +
    '</div>' +
    '<a class="detail-sticky-btn" href="' + escapeHtml(game.link) + '" target="_blank" rel="noopener">' +
      '<span class="detail-sticky-ic">⬇</span>' +
      '<span>' + label + '</span>' +
      '<span class="detail-sticky-arrow">›</span>' +
    '</a>';
  return bar;
}

/* ---------- Suggestions ---------- */
function buildSuggestions(allGames, current) {
  var curTags = (current.tags || []).map(function(t) { return String(t).toLowerCase(); });
  var curId = gameId(current);
  var others = allGames.filter(function(g) { return gameId(g) !== curId; });

  var scored = others.map(function(g) {
    var gTags = (g.tags || []).map(function(t) { return String(t).toLowerCase(); });
    var overlap = gTags.filter(function(t) { return curTags.indexOf(t) !== -1; }).length;
    return { g: g, overlap: overlap };
  });

  scored.sort(function(a, b) {
    if (b.overlap !== a.overlap) return b.overlap - a.overlap;
    return (b.g.dateAdded || '').localeCompare(a.g.dateAdded || '');
  });

  return scored.slice(0, 12).map(function(s) { return s.g; });
}

function renderSuggestions(games, current) {
  var slot = document.getElementById('suggestSlot');
  if (!slot) return;
  var list = buildSuggestions(games, current);
  if (!list.length) return;

  var cards = '';
  for (var i = 0; i < list.length; i++) {
    cards += (typeof buildRailCard === 'function') ? buildRailCard(list[i]) : '';
  }

  slot.innerHTML =
    '<section class="detail-related">' +
    '<div class="detail-related-head">' +
      '<div>' +
        '<h2 class="detail-related-title">Mungkin Kamu Suka</h2>' +
        '<p class="detail-related-sub">Rekomendasi game dari hydea last of kitty</p>' +
      '</div>' +
      '<div class="detail-related-nav">' +
        '<button class="detail-related-nav-btn" data-rail-scroll="suggestRail" data-dir="-1" aria-label="Geser kiri">‹</button>' +
        '<button class="detail-related-nav-btn" data-rail-scroll="suggestRail" data-dir="1" aria-label="Geser kanan">›</button>' +
      '</div>' +
    '</div>' +
    '<div class="kc-rail" id="suggestRail">' + cards + '</div>' +
    '</section>';

  if (typeof bindRailButtons === 'function') bindRailButtons();
}

/* ---------- Init detail ---------- */
async function initDetailPage() {
  var slug = getQueryParam('slug');
  var root = document.getElementById('detailRoot');
  if (!root) return;

  if (!slug) {
    root.innerHTML = '<div class="kc-empty">Missing game slug.</div>';
    return;
  }

  try {
    var games = await loadGames();
    var game = null;
    for (var i = 0; i < games.length; i++) {
      if (gameId(games[i]) === slug) { game = games[i]; break; }
    }

    if (!game) {
      root.innerHTML = '<div class="kc-empty">Game not found.</div>';
      return;
    }

    saveRecentGame(gameId(game));

    document.title = game.title + ' — hydea last of kitty';
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogImg = document.querySelector('meta[property="og:image"]');
    var twImg = document.querySelector('meta[name="twitter:image"]');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogTitle) ogTitle.setAttribute('content', game.title);
    if (ogDesc) ogDesc.setAttribute('content', 'hydea last of kitty - Akses Resmi');
    if (ogImg && game.cover) ogImg.setAttribute('content', game.cover);
    if (twImg && game.cover) twImg.setAttribute('content', game.cover);

    root.innerHTML = buildDetailPage(game);

    /* ==== Sticky Download Bar (mobile) ==== */
    var oldBar = document.getElementById('detailSticky');
    if (oldBar) oldBar.remove();
    var stickyBar = buildStickyDownload(game);
    if (stickyBar) document.body.appendChild(stickyBar);

    /* ==== Hero slider ==== */
    var shots = getScreenshots(game);
    var slideEls = root.querySelectorAll('.detail-slide');
    var heroCounter = document.getElementById('heroCounter');
    var heroIdx = 0;

    function updateHero() {
      for (var j = 0; j < slideEls.length; j++) {
        slideEls[j].classList.toggle('is-active', j === heroIdx);
      }
      if (heroCounter) heroCounter.textContent = (heroIdx + 1) + ' / ' + shots.length;
    }

    root.querySelectorAll('[data-hero-prev]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        heroIdx = (heroIdx - 1 + shots.length) % shots.length;
        updateHero();
      });
    });
    root.querySelectorAll('[data-hero-next]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        heroIdx = (heroIdx + 1) % shots.length;
        updateHero();
      });
    });

    /* ==== Tabs ==== */
    root.querySelectorAll('.detail-tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        var targetId = tab.getAttribute('data-tab');
        var target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        root.querySelectorAll('.detail-tab').forEach(function(t) {
          t.classList.toggle('is-active', t === tab);
        });
      });
    });

    /* ==== Copy pw ==== */
    root.querySelectorAll('[data-copy]').forEach(function(btn) {
      btn.addEventListener('click', function() { copyText(btn.dataset.copy); });
    });

    /* ==== Modal About ==== */
    root.querySelectorAll('[data-modal]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var modal = document.getElementById(btn.getAttribute('data-modal'));
        if (modal) modal.classList.add('is-open');
      });
    });
    root.querySelectorAll('.hermes-modal').forEach(function(modal) {
      modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target.hasAttribute('data-close')) {
          modal.classList.remove('is-open');
        }
      });
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        root.querySelectorAll('.hermes-modal.is-open').forEach(function(m) { m.classList.remove('is-open'); });
      }
    });

    /* ==== Goto gallery ==== */
    var goto = document.getElementById('gotoShots');
    var gallerySec = document.getElementById('detail-gallery');
    if (goto && gallerySec) {
      goto.addEventListener('click', function(e) {
        e.preventDefault();
        gallerySec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    /* ==== Gallery carousel ==== */
    var rail = document.getElementById('shotsRail');
    var counter = document.getElementById('shotsCounter');
    if (rail) {
      var slides = rail.querySelectorAll('.gallery-slide');
      var total = slides.length;

      function updateCounter() {
        if (!counter || !slides.length) return;
        var first = slides[0];
        var w = first.offsetWidth + 12;
        var idx = Math.min(total, Math.max(1, Math.round(rail.scrollLeft / w) + 1));
        counter.textContent = idx + ' / ' + total;
      }

      rail.addEventListener('scroll', updateCounter, { passive: true });

      root.querySelectorAll('[data-shots-scroll]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var dir = parseInt(btn.dataset.shotsScroll, 10) || 1;
          var w = (slides[0] ? slides[0].offsetWidth : 400) + 12;
          rail.scrollBy({ left: dir * w, behavior: 'smooth' });
        });
      });

      updateCounter();
    }

    /* ==== Share ==== */
    var shareBtn = document.getElementById('shareGameBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', async function() {
        var url = window.location.href;
        var shareData = { title: game.title, text: game.title + ' — hydea last of kitty', url: url };
        if (navigator.share) {
          try { await navigator.share(shareData); return; } catch (e) {}
        }
        copyText(url);
      });
    }

    renderSuggestions(games, game);

  } catch (err) {
    console.error(err);
    root.innerHTML = '<div class="kc-empty">Failed to load game.</div>';
  }
}

document.addEventListener('DOMContentLoaded', initDetailPage);