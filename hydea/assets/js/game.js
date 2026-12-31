/* ============================================================
   HYDEA — game.js (v10)
   + sticky download bar mobile
   ============================================================ */

function escUrl(u) {
  return String(u || '').replace(/"/g, '%22').replace(/'/g, '%27')
    .replace(/\)/g, '%29').replace(/\(/g, '%28');
}

var G_ICON_ANDROID = 'https://cdn.photo2url.com/uploads/2026/12/aa1f4d1a-9833-4cf6-87f5-86cc9e5060e0.png';
var G_ICON_WINDOWS = 'https://cdn.photo2url.com/uploads/2026/12/3f977f09-153e-4e54-bf8b-b738e6cdcd6e.png';

function platformIconsDetail(game) {
  var platforms = Array.isArray(game.platforms) && game.platforms.length
    ? game.platforms : ['android'];
  return platforms.map(function(p) {
    var k = String(p).toLowerCase();
    if (k === 'android') {
      return '<span class="kc-stat-plat kc-plat-android" title="Android"><img src="' + G_ICON_ANDROID + '" alt="Android" style="width:12px;height:12px;"></span>';
    }
    if (k === 'pc' || k === 'windows') {
      return '<span class="kc-stat-plat kc-plat-windows" title="PC"><img src="' + G_ICON_WINDOWS + '" alt="PC" style="width:12px;height:12px;"></span>';
    }
    if (k === 'joiplay') {
      return '<span class="kc-stat-plat" title="Joiplay">🎮</span>';
    }
    return '';
  }).join('');
}

function platformIconsInfo(game) {
  var platforms = Array.isArray(game.platforms) && game.platforms.length
    ? game.platforms : ['android'];
  return platforms.map(function(p) {
    var k = String(p).toLowerCase();
    if (k === 'android') {
      return '<span class="kc-info-plat kc-plat-android" title="Android"><img src="' + G_ICON_ANDROID + '" alt="Android" style="width:11px;height:11px;"></span>';
    }
    if (k === 'pc' || k === 'windows') {
      return '<span class="kc-info-plat kc-plat-windows" title="PC"><img src="' + G_ICON_WINDOWS + '" alt="PC" style="width:11px;height:11px;"></span>';
    }
    if (k === 'joiplay') {
      return '<span class="kc-info-plat" title="Joiplay">🎮</span>';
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

/* ---------- Detail builder ---------- */
function buildDetailPage(game) {
  var title = escapeHtml(game.title);
  var meta = escapeHtml(game.meta || '');
  var cover = escapeHtml(game.cover || '');
  var coverBg = escUrl(game.cover || '');
  var about = escapeHtml(game.about || '');
  var pw = game.pw || '';
  var isPrem = (game.access || 'premium') === 'premium';

  var tags = game.tags || [];
  var chips = tags.slice(0, 4)
    .map(function(t) {
      return '<a class="kc-genre-chip" href="/cari.html?tag=' + encodeURIComponent(t) + '">' + escapeHtml(t) + '</a>';
    }).join('');
  var moreCount = tags.length > 4
    ? '<span class="kc-genre-chip">+' + (tags.length - 4) + ' genre</span>' : '';

  var badges = [];
  badges.push(isPrem
    ? '<span class="kc-inline-badge kc-inline-prem">👑 PREMIUM</span>'
    : '<span class="kc-inline-badge kc-inline-free">✓ GRATIS</span>');
  if (game.tl) badges.push('<span class="kc-inline-badge kc-inline-tl">🇮🇩 TL Indonesia</span>');

  var shots = getScreenshots(game);
  var shotsHtml = shots.map(function(s, i) {
    return '<div class="kc-shot">' +
      '<img src="' + escapeHtml(s) + '" alt="' + title + ' screenshot ' + (i + 1) + '" loading="lazy" draggable="false" oncontextmenu="return false;">' +
      '<span class="kc-shot-tag">' + (i === 0 ? 'Cover' : 'Screenshot ' + i) + '</span>' +
    '</div>';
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
  var bahasa = game.tl ? 'Indonesia' : 'Original';

  var html = '';

  /* HERO */
  html += '<section class="kc-detail-hero">';
  html += '<div class="kc-detail-hero-bg" style="background-image:url(&quot;' + coverBg + '&quot;)"></div>';
  html += '<div class="kc-detail-hero-overlay"></div>';
  html += '<div class="kc-detail-hero-inner">';
  html += '<div class="kc-detail-poster" oncontextmenu="return false;">';
  html += '<div class="kc-wm">HYDEA LAST OF KITTY</div>';
  html += '<img src="' + cover + '" alt="' + title + '" draggable="false" oncontextmenu="return false;">';
  html += '</div>';
  html += '<div class="kc-detail-info">';
  html += '<div class="kc-detail-badges">' + badges.join('') + '</div>';
  html += '<h1 class="kc-detail-title">' + title + '</h1>';
  html += '<div class="kc-detail-genres">' + chips + moreCount + '</div>';
  html += '<button type="button" class="kc-shots-toggle" id="gotoShots">🖼 Lihat screenshot ›</button>';
  html += '</div></div></section>';

  /* STATS STRIP */
  html += '<div class="kc-stats-strip">';
  html += '<div class="kc-stat-cell"><div class="kc-stat-label">Versi Game</div><div class="kc-stat-value">' + version + '</div></div>';
  html += '<div class="kc-stat-cell"><div class="kc-stat-label">Bahasa</div><div class="kc-stat-value">' +
    (game.tl ? '<span class="kc-stat-lang">🇮🇩 Indonesia</span>' : escapeHtml(bahasa)) +
    '</div></div>';
  html += '<div class="kc-stat-cell"><div class="kc-stat-label">Ukuran Game</div><div class="kc-stat-value">' + size + '</div></div>';
  html += '<div class="kc-stat-cell"><div class="kc-stat-label">Platform</div><div class="kc-stat-value"><span class="kc-stat-plats">' + platformIconsDetail(game) + '</span></div></div>';
  html += '</div>';

  /* GRID */
  html += '<div class="kc-detail-grid">';

  /* LEFT */
  html += '<div class="kc-detail-left">';
  html += '<div class="kc-panel">';
  html += '<h2 class="kc-panel-title">Tentang Game</h2>';
  html += '<p class="kc-about-text">' + (about || meta) + '</p>';
  if (about) {
    html += '<button type="button" class="hermes-tutorial-btn" data-modal="modalAbout" style="margin-top:6px;"><span>ℹ️ About Game</span></button>';
  }
  html += '</div>';

  html += '<div class="kc-panel" id="shotsPanel">';
  html += '<div class="kc-shots-head"><div>';
  html += '<h2 class="kc-panel-title" style="margin:0 0 2px;">Screenshot Game</h2>';
  html += '<div class="kc-shots-counter" id="shotsCounter">1 / ' + shots.length + '</div>';
  html += '</div>';
  html += '<div class="kc-shots-arrows">';
  html += '<button class="kc-circle-btn" data-shots-scroll="-1" aria-label="Geser kiri">‹</button>';
  html += '<button class="kc-circle-btn" data-shots-scroll="1" aria-label="Geser kanan">›</button>';
  html += '</div></div>';
  html += '<div class="kc-shots-rail" id="shotsRail">' + shotsHtml + '</div>';
  html += '</div>';

  html += '<div class="hermes-bottom-nav" style="margin-top:6px;">';
  html += '<a class="hermes-bottom-item" href="' + HYDEA.whatsapp + '" target="_blank" rel="noopener"><span class="emoji">💬</span><span class="meta">Saluran Resmi</span></a>';
  html += '<a class="hermes-bottom-item" href="' + HYDEA.youtube + '" target="_blank" rel="noopener"><span class="emoji">📺</span><span class="meta">Tutorial Download</span></a>';
  html += '</div>';
  html += '</div>';

  /* SIDEBAR */
  html += '<aside class="kc-detail-side">';

  html += '<div class="kc-dl-card">';
  html += '<div class="kc-dl-badges">' +
    (isPrem ? '<span class="kc-inline-badge kc-inline-prem">👑 PREMIUM</span>' : '<span class="kc-inline-badge kc-inline-free">✓ GRATIS</span>') +
    '</div>';
  html += '<h2 class="kc-dl-title">Download Game</h2>';

  if (pw) {
    html += '<div class="kc-pw-box"><code>' + escapeHtml(pw) + '</code>' +
      '<button type="button" class="hermes-copy-btn" data-copy="' + escapeHtml(pw) + '">Copy</button></div>';
  }

  if (primary) {
    html += '<a class="kc-dl-btn" href="' + escapeHtml(primary.url) + '" target="_blank" rel="noopener">' +
      '<span>⬇ ' + escapeHtml(primary.label) + '</span>' +
      '<span class="kc-dl-btn-arrow">&rarr;</span></a>';
  }

  mirrors.forEach(function(l) {
    html += '<a class="kc-side-btn" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener" style="margin-top:10px;">' +
      '<span>🔗 ' + escapeHtml(l.label || 'Mirror') + '</span>' +
      '<span class="kc-side-btn-arrow">↗</span></a>';
  });

  html += '<p class="kc-dl-note">File dan petunjuk tersedia di halaman download.</p>';
  html += '<a class="kc-dl-guide" href="/cara.html">Panduan download ›</a>';
  html += '</div>';

  html += '<div class="kc-panel">';
  html += '<h2 class="kc-panel-title">Informasi Game</h2>';
  html += '<ul class="kc-info-list">';
  html += '<li class="kc-info-row"><span class="kc-info-key">Versi Game</span><span class="kc-info-val">' + version + '</span></li>';
  html += '<li class="kc-info-row"><span class="kc-info-key">Platform</span><span class="kc-info-val"><span class="kc-info-plats">' + platformIconsInfo(game) + '</span></span></li>';
  html += '<li class="kc-info-row"><span class="kc-info-key">Bahasa</span><span class="kc-info-val">' +
    (game.tl ? '<span class="kc-stat-lang">🇮🇩 Indonesia</span>' : escapeHtml(bahasa)) +
    '</span></li>';
  html += '<li class="kc-info-row"><span class="kc-info-key">Ukuran File</span><span class="kc-info-val">' + size + '</span></li>';
  html += '<li class="kc-info-row"><span class="kc-info-key">Tahun Rilis</span><span class="kc-info-val">' + year + '</span></li>';
  html += '<li class="kc-info-row"><span class="kc-info-key">Studio</span><span class="kc-info-val">' + studio + '</span></li>';
  html += '<li class="kc-info-row"><span class="kc-info-key">Posting</span><span class="kc-info-val">' + escapeHtml(posting) + '</span></li>';
  html += '<li class="kc-info-row"><span class="kc-info-key">Status Game</span><span class="kc-info-val">' + escapeHtml(status) + '</span></li>';
  html += '</ul></div>';

  html += '<div class="kc-detail-side-actions">';
  html += '<a class="kc-side-btn" href="' + HYDEA.whatsapp + '" target="_blank" rel="noopener"><span>🚩 Laporkan Masalah</span><span class="kc-side-btn-arrow">›</span></a>';
  html += '<button type="button" class="kc-side-btn" id="shareGameBtn"><span>↗ Bagikan Game</span><span class="kc-side-btn-arrow">›</span></button>';
  html += '</div>';

  html += '</aside>';
  html += '</div>';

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

/* ---------- Sticky download bar (mobile) ---------- */
function buildStickyDLBar(game) {
  if (!game.link) return null;
  var version = escapeHtml(game.version || '—');
  var label = escapeHtml(game.linkLabel || 'Download Game');
  var bar = document.createElement('div');
  bar.className = 'kc-sticky-dl';
  bar.id = 'kcStickyDL';
  bar.innerHTML =
    '<div class="kc-sticky-info">' +
      '<div class="kc-sticky-label">VERSI GAME</div>' +
      '<div class="kc-sticky-ver">' + version + '</div>' +
    '</div>' +
    '<a class="kc-sticky-btn" href="' + escapeHtml(game.link) + '" target="_blank" rel="noopener">' +
      '<span class="kc-sticky-ic">⬇</span>' +
      '<span>' + label + '</span>' +
      '<span class="kc-sticky-arrow">›</span>' +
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
    cards += (typeof buildRailCard === 'function')
      ? buildRailCard(list[i])
      : '';
  }

  slot.innerHTML =
    '<section class="kc-section kc-suggest-section">' +
    '<div class="kc-section-head"><div>' +
    '<h2 class="kc-section-title">Mungkin Kamu Suka</h2>' +
    '<p class="kc-section-sub">Rekomendasi game dari hydea last of kitty</p>' +
    '</div><div class="kc-section-actions">' +
    '<button class="kc-circle-btn" data-rail-scroll="suggestRail" data-dir="-1" aria-label="Geser kiri">‹</button>' +
    '<button class="kc-circle-btn" data-rail-scroll="suggestRail" data-dir="1" aria-label="Geser kanan">›</button>' +
    '</div></div>' +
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

    /* ==== Sticky Download Bar (append ke body) ==== */
    var oldBar = document.getElementById('kcStickyDL');
    if (oldBar) oldBar.remove();
    var stickyBar = buildStickyDLBar(game);
    if (stickyBar) document.body.appendChild(stickyBar);

    var copyBtns = root.querySelectorAll('[data-copy]');
    for (var c = 0; c < copyBtns.length; c++) {
      (function(btn) {
        btn.addEventListener('click', function() { copyText(btn.dataset.copy); });
      })(copyBtns[c]);
    }

    var modalBtns = root.querySelectorAll('[data-modal]');
    for (var m = 0; m < modalBtns.length; m++) {
      (function(btn) {
        btn.addEventListener('click', function() {
          var modal = document.getElementById(btn.getAttribute('data-modal'));
          if (modal) modal.classList.add('is-open');
        });
      })(modalBtns[m]);
    }

    var modals = root.querySelectorAll('.hermes-modal');
    for (var mm = 0; mm < modals.length; mm++) {
      (function(modal) {
        modal.addEventListener('click', function(e) {
          if (e.target === modal || e.target.hasAttribute('data-close')) {
            modal.classList.remove('is-open');
          }
        });
      })(modals[mm]);
    }

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        var open = root.querySelectorAll('.hermes-modal.is-open');
        for (var k = 0; k < open.length; k++) open[k].classList.remove('is-open');
      }
    });

    var goto = document.getElementById('gotoShots');
    var shotsPanel = document.getElementById('shotsPanel');
    if (goto && shotsPanel) {
      goto.addEventListener('click', function() {
        shotsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    var rail = document.getElementById('shotsRail');
    var counter = document.getElementById('shotsCounter');
    if (rail) {
      var shots = rail.querySelectorAll('.kc-shot');
      var total = shots.length;

      function updateCounter() {
        if (!counter || !shots.length) return;
        var first = shots[0];
        var w = first.offsetWidth + 12;
        var idx = Math.min(total, Math.max(1, Math.round(rail.scrollLeft / w) + 1));
        counter.textContent = idx + ' / ' + total;
      }

      rail.addEventListener('scroll', updateCounter, { passive: true });

      var shotBtns = root.querySelectorAll('[data-shots-scroll]');
      for (var sb = 0; sb < shotBtns.length; sb++) {
        (function(btn) {
          btn.addEventListener('click', function() {
            var dir = parseInt(btn.dataset.shotsScroll, 10) || 1;
            var w = (shots[0] ? shots[0].offsetWidth : 400) + 12;
            rail.scrollBy({ left: dir * w, behavior: 'smooth' });
          });
        })(shotBtns[sb]);
      }

      updateCounter();
    }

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