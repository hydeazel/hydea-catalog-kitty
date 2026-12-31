/* ============================================================
   HYDEA — game.js (v12 — clean koycash 1:1 detail, no emoji)
   ============================================================ */

var G_ICON_ANDROID = 'https://cdn.photo2url.com/uploads/2026/12/aa1f4d1a-9833-4cf6-87f5-86cc9e5060e0.png';
var G_ICON_WINDOWS = 'https://cdn.photo2url.com/uploads/2026/12/3f977f09-153e-4e54-bf8b-b738e6cdcd6e.png';

/* ---------- SVG icons (no emoji) ---------- */
var SVG_CHEVRON_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
var SVG_CHEVRON_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
var SVG_CROWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18L19 7l-4.5 4L12 5l-2.5 6L5 7z"/></svg>';
var SVG_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
var SVG_IMAGE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>';
var SVG_GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
var SVG_DOWNLOAD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
var SVG_LINK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
var SVG_FLAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>';
var SVG_SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>';
var SVG_INFO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
var SVG_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
var SVG_PLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m10 9 5 3-5 3z"/></svg>';

function escUrl(u) {
  return String(u || '').replace(/"/g, '%22').replace(/'/g, '%27')
    .replace(/\)/g, '%29').replace(/\(/g, '%28');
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

/* ---------- Platform boxes (clean) ---------- */
function platformBoxes(game) {
  var platforms = Array.isArray(game.platforms) && game.platforms.length
    ? game.platforms : ['android'];
  return platforms.map(function(p) {
    var k = String(p).toLowerCase();
    if (k === 'android') {
      return '<span class="gd-os" title="Android"><img src="' + G_ICON_ANDROID + '" alt="Android"></span>';
    }
    if (k === 'pc' || k === 'windows') {
      return '<span class="gd-os" title="Windows"><img src="' + G_ICON_WINDOWS + '" alt="Windows"></span>';
    }
    if (k === 'joiplay') {
      return '<span class="gd-os gd-os-text" title="JoiPlay">JoiPlay</span>';
    }
    return '';
  }).join('');
}

/* ---------- Small related card (clean, no emoji) ---------- */
function buildRelatedCard(game) {
  var id = gameId(game);
  var href = '/game.html?slug=' + encodeURIComponent(id);
  var title = escapeHtml(game.title);
  var meta = escapeHtml(game.meta || '');
  var cover = escapeHtml(game.cover || '');
  var isPrem = (game.access || 'premium') === 'premium';
  var tlBadge = game.tl ? '<span class="kc-badge-tl">INDONESIA</span>' : '';
  var newBadge = (typeof isNewGame === 'function' && isNewGame(game))
    ? '<span class="kc-badge-new">NEW</span>' : '';
  var pill = isPrem
    ? '<span class="gd-price-pill is-prem">' + SVG_CROWN + ' PREMIUM</span>'
    : '<span class="gd-price-pill is-free">' + SVG_CHECK + ' FREE</span>';

  return '' +
    '<a class="gd-related-card" href="' + href + '">' +
      '<div class="gd-related-media">' +
        '<img src="' + cover + '" alt="' + title + '" loading="lazy" draggable="false" oncontextmenu="return false;">' +
        tlBadge + newBadge +
        '<div class="gd-related-grad"></div>' +
        '<div class="gd-related-pill">' + pill + '</div>' +
      '</div>' +
      '<div class="gd-related-title">' + title + '</div>' +
      '<div class="gd-related-meta">' + meta + '</div>' +
    '</a>';
}

/* ---------- Main detail builder ---------- */
function buildDetailPage(game) {
  var title = escapeHtml(game.title);
  var meta = escapeHtml(game.meta || '');
  var cover = escapeHtml(game.cover || '');
  var about = escapeHtml(game.about || '');
  var pw = game.pw || '';
  var isPrem = (game.access || 'premium') === 'premium';
  var shots = getScreenshots(game);

  var tags = game.tags || [];
  var chips = tags.slice(0, 4).map(function(t) {
    return '<a class="gd-genre" href="/cari.html?tag=' + encodeURIComponent(t) + '">' + escapeHtml(t) + '</a>';
  }).join('');
  var moreCount = tags.length > 4
    ? '<span class="gd-genre is-more">+' + (tags.length - 4) + ' genre</span>' : '';

  var accessPill = isPrem
    ? '<span class="gd-badge gd-badge-premium">' + SVG_CROWN + ' PREMIUM</span>'
    : '<span class="gd-badge gd-badge-free">' + SVG_CHECK + ' FREE / GRATIS</span>';
  var tlPill = game.tl ? '<span class="gd-badge gd-badge-status">TL Indonesia</span>' : '';

  var slides = shots.map(function(s, i) {
    return '<div class="gd-slide ' + (i === 0 ? 'is-active' : '') + '" style="background-image:url(&quot;' + escUrl(s) + '&quot;)"></div>';
  }).join('');

  var gallerySlides = shots.map(function(s, i) {
    return '<div class="gd-shot">' +
      '<img src="' + escapeHtml(s) + '" alt="' + title + ' screenshot ' + (i + 1) + '" loading="lazy" draggable="false" oncontextmenu="return false;">' +
      '<span class="gd-shot-tag">' + (i === 0 ? 'Cover' : 'Screenshot ' + i) + '</span>' +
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

  var langBlock = game.tl
    ? '<span class="gd-lang-pill">' + SVG_GLOBE + ' Indonesia</span>'
    : '<strong class="gd-meta-value">Original</strong>';

  var html = '';

  /* Breadcrumb */
  html += '<nav class="gd-breadcrumb" aria-label="Breadcrumb">';
  html += '<a href="/index.html">Home</a><span class="sep">›</span><span class="current">' + title + '</span>';
  html += '</nav>';

  /* Hero */
  html += '<section class="gd-hero">';
  html += '<div class="gd-hero-media">';
  html += slides;
  html += '<div class="gd-hero-shade"></div>';
  html += '<div class="gd-hero-nav">';
  html += '<button type="button" class="gd-nav-btn" data-hero-prev aria-label="Sebelumnya">' + SVG_CHEVRON_L + '</button>';
  html += '<span class="gd-hero-counter" id="gdHeroCounter">1 / ' + shots.length + '</span>';
  html += '<button type="button" class="gd-nav-btn" data-hero-next aria-label="Berikutnya">' + SVG_CHEVRON_R + '</button>';
  html += '</div>';
  html += '</div>';

  html += '<div class="gd-hero-info">';
  html += '<div class="gd-poster" oncontextmenu="return false;">';
  html += '<img src="' + cover + '" alt="' + title + '" draggable="false" oncontextmenu="return false;">';
  html += '</div>';
  html += '<div class="gd-title-block">';
  html += '<div class="gd-badge-row">' + accessPill + tlPill + '</div>';
  html += '<h1 class="gd-title">' + title + '</h1>';
  html += '<div class="gd-genres">' + chips + moreCount + '</div>';
  html += '<a class="gd-shot-link" href="#gdGallery" id="gdGotoShots">' + SVG_IMAGE + ' Lihat screenshot ' + SVG_CHEVRON_R + '</a>';
  html += '</div>';
  html += '</div>';
  html += '</section>';

  /* Meta strip */
  html += '<section class="gd-meta">';
  html += '<div class="gd-meta-cell"><span class="gd-meta-label">VERSI GAME</span><strong class="gd-meta-value">' + version + '</strong></div>';
  html += '<div class="gd-meta-cell"><span class="gd-meta-label">Bahasa</span>' + langBlock + '</div>';
  html += '<div class="gd-meta-cell"><span class="gd-meta-label">Ukuran Game</span><strong class="gd-meta-value">' + size + '</strong></div>';
  html += '<div class="gd-meta-cell"><span class="gd-meta-label">Platform</span><div class="gd-platforms">' + platformBoxes(game) + '</div></div>';
  html += '</section>';

  /* Content: main + sidebar */
  html += '<div class="gd-content">';

  /* MAIN COLUMN */
  html += '<div class="gd-main">';
  html += '<nav class="gd-tabs">';
  html += '<button type="button" class="gd-tab is-active" data-tab="gdAbout">Tentang</button>';
  html += '<button type="button" class="gd-tab" data-tab="gdGallery">Screenshot</button>';
  html += '<button type="button" class="gd-tab" data-tab="gdInfo">Informasi</button>';
  html += '</nav>';

  html += '<section class="gd-section" id="gdAbout">';
  html += '<h2 class="gd-section-title">Tentang Game</h2>';
  html += '<p class="gd-desc">' + (about || meta) + '</p>';
  if (about) {
    html += '<button type="button" class="gd-inline-btn" data-modal="modalAbout">' + SVG_INFO + ' About Game</button>';
  }
  html += '</section>';

  html += '<section class="gd-section" id="gdGallery">';
  html += '<div class="gd-section-head">';
  html += '<div><h2 class="gd-section-title">Screenshot Game</h2><p class="gd-section-sub">Geser kiri / kanan · Ketuk untuk memperbesar</p></div>';
  html += '<div class="gd-gallery-controls">';
  html += '<span class="gd-gallery-counter" id="gdShotsCounter">1 / ' + shots.length + '</span>';
  html += '<button type="button" class="gd-nav-btn" data-shots-scroll="-1" aria-label="Sebelumnya">' + SVG_CHEVRON_L + '</button>';
  html += '<button type="button" class="gd-nav-btn" data-shots-scroll="1" aria-label="Berikutnya">' + SVG_CHEVRON_R + '</button>';
  html += '</div></div>';
  html += '<div class="gd-gallery-rail" id="gdShotsRail">' + gallerySlides + '</div>';
  html += '</section>';

  html += '<section class="gd-section" id="gdInfo">';
  html += '<h2 class="gd-section-title">Informasi Game</h2>';
  html += '<ul class="gd-info-list">';
  html += '<li class="gd-info-row"><span class="gd-info-label">Versi Game</span><strong class="gd-info-value">' + version + '</strong></li>';
  html += '<li class="gd-info-row"><span class="gd-info-label">Platform</span><div class="gd-platforms">' + platformBoxes(game) + '</div></li>';
  html += '<li class="gd-info-row"><span class="gd-info-label">Bahasa</span>' + (game.tl ? '<span class="gd-lang-pill">' + SVG_GLOBE + ' Indonesia</span>' : '<strong class="gd-info-value">Original</strong>') + '</li>';
  html += '<li class="gd-info-row"><span class="gd-info-label">Ukuran File</span><strong class="gd-info-value">' + size + '</strong></li>';
  html += '<li class="gd-info-row"><span class="gd-info-label">Tahun Rilis</span><strong class="gd-info-value">' + year + '</strong></li>';
  html += '<li class="gd-info-row"><span class="gd-info-label">Studio</span><strong class="gd-info-value">' + studio + '</strong></li>';
  html += '<li class="gd-info-row"><span class="gd-info-label">Posting</span><strong class="gd-info-value">' + escapeHtml(posting) + '</strong></li>';
  html += '<li class="gd-info-row"><span class="gd-info-label">Status Game</span><strong class="gd-info-value">' + escapeHtml(status) + '</strong></li>';
  html += '</ul>';
  html += '</section>';

  /* Action rows */
  html += '<div class="gd-actions">';
  html += '<a class="gd-action-row" href="' + HYDEA.whatsapp + '" target="_blank" rel="noopener">' + SVG_FLAG + '<span>Laporkan Masalah</span>' + SVG_CHEVRON_R + '</a>';
  html += '<button type="button" class="gd-action-row" id="gdShareBtn">' + SVG_SHARE + '<span>Bagikan Game</span>' + SVG_CHEVRON_R + '</button>';
  html += '</div>';

  /* Identity links */
  html += '<div class="gd-identity-links">';
  html += '<a href="' + HYDEA.whatsapp + '" target="_blank" rel="noopener">' + SVG_CHAT + ' Saluran Resmi</a>';
  html += '<a href="' + HYDEA.youtube + '" target="_blank" rel="noopener">' + SVG_PLAY + ' Tutorial Download</a>';
  html += '</div>';

  html += '</div>'; /* /gd-main */

  /* SIDEBAR DOWNLOAD (desktop) */
  html += '<aside class="gd-side">';
  html += '<div class="gd-download-panel">';
  html += '<div class="gd-download-head">' + accessPill + '<h2>Download Game</h2></div>';

  if (pw) {
    html += '<div class="gd-pw-box"><code>' + escapeHtml(pw) + '</code>' +
      '<button type="button" class="gd-copy-btn" data-copy="' + escapeHtml(pw) + '">Copy</button></div>';
  }

  if (primary) {
    html += '<a class="gd-download-btn" href="' + escapeHtml(primary.url) + '" target="_blank" rel="noopener">' +
      SVG_DOWNLOAD + '<span>' + escapeHtml(primary.label) + '</span>' + SVG_CHEVRON_R +
    '</a>';
  }

  mirrors.forEach(function(l) {
    html += '<a class="gd-mirror-btn" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener">' +
      SVG_LINK + '<span>' + escapeHtml(l.label || 'Mirror') + '</span>' + SVG_CHEVRON_R +
    '</a>';
  });

  html += '<p class="gd-download-note">File dan petunjuk tersedia di halaman download.</p>';
  html += '<a class="gd-download-guide" href="/cara.html">Panduan download ' + SVG_CHEVRON_R + '</a>';
  html += '</div>';
  html += '</aside>';

  html += '</div>'; /* /gd-content */

  /* Modal About */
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

/* ---------- Sticky bottom download (mobile) ---------- */
function buildStickyDownload(game) {
  if (!game.link) return null;
  var version = escapeHtml(game.version || '—');
  var label = escapeHtml(game.linkLabel || 'Download Game');
  var bar = document.createElement('div');
  bar.className = 'gd-sticky';
  bar.id = 'gdSticky';
  bar.innerHTML =
    '<div class="gd-sticky-info">' +
      '<span class="gd-sticky-label">VERSI GAME</span>' +
      '<strong class="gd-sticky-version">' + version + '</strong>' +
    '</div>' +
    '<a class="gd-sticky-btn" href="' + escapeHtml(game.link) + '" target="_blank" rel="noopener">' +
      SVG_DOWNLOAD +
      '<span>' + label + '</span>' +
      SVG_CHEVRON_R +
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

  var cards = list.map(buildRelatedCard).join('');

  slot.innerHTML =
    '<section class="gd-related">' +
    '<div class="gd-related-head">' +
      '<div>' +
        '<h2 class="gd-related-title">Mungkin Kamu Suka</h2>' +
        '<p class="gd-related-sub">Rekomendasi game dari hydea last of kitty</p>' +
      '</div>' +
      '<div class="gd-related-nav">' +
        '<button class="gd-nav-btn" data-rail-scroll="gdSuggestRail" data-dir="-1" aria-label="Geser kiri">' + SVG_CHEVRON_L + '</button>' +
        '<button class="gd-nav-btn" data-rail-scroll="gdSuggestRail" data-dir="1" aria-label="Geser kanan">' + SVG_CHEVRON_R + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="gd-related-rail" id="gdSuggestRail">' + cards + '</div>' +
    '</section>';

  if (typeof bindRailButtons === 'function') bindRailButtons();
}

/* ---------- Init detail ---------- */
async function initDetailPage() {
  var slug = getQueryParam('slug');
  var root = document.getElementById('detailRoot');
  if (!root) return;

  if (!slug) {
    root.innerHTML = '<div class="gd-empty">Missing game slug.</div>';
    return;
  }

  try {
    var games = await loadGames();
    var game = null;
    for (var i = 0; i < games.length; i++) {
      if (gameId(games[i]) === slug) { game = games[i]; break; }
    }

    if (!game) {
      root.innerHTML = '<div class="gd-empty">Game not found.</div>';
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

    /* Sticky bar mobile */
    var oldBar = document.getElementById('gdSticky');
    if (oldBar) oldBar.remove();
    var stickyBar = buildStickyDownload(game);
    if (stickyBar) document.body.appendChild(stickyBar);

    /* Hero slider */
    var shots = getScreenshots(game);
    var slideEls = root.querySelectorAll('.gd-slide');
    var heroCounter = document.getElementById('gdHeroCounter');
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

    /* Tabs */
    root.querySelectorAll('.gd-tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        var targetId = tab.getAttribute('data-tab');
        var target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        root.querySelectorAll('.gd-tab').forEach(function(t) {
          t.classList.toggle('is-active', t === tab);
        });
      });
    });

    /* Copy pw */
    root.querySelectorAll('[data-copy]').forEach(function(btn) {
      btn.addEventListener('click', function() { copyText(btn.dataset.copy); });
    });

    /* Modal About */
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

    /* Goto gallery */
    var goto = document.getElementById('gdGotoShots');
    var gallerySec = document.getElementById('gdGallery');
    if (goto && gallerySec) {
      goto.addEventListener('click', function(e) {
        e.preventDefault();
        gallerySec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    /* Gallery carousel */
    var rail = document.getElementById('gdShotsRail');
    var counter = document.getElementById('gdShotsCounter');
    if (rail) {
      var slides = rail.querySelectorAll('.gd-shot');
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

    /* Share */
    var shareBtn = document.getElementById('gdShareBtn');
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
    root.innerHTML = '<div class="gd-empty">Failed to load game.</div>';
  }
}

/* ---------- Inject clean koycash detail CSS ---------- */
(function injectGdStyle() {
  if (document.getElementById('gd-style')) return;
  var style = document.createElement('style');
  style.id = 'gd-style';
  style.textContent = `
/* Hide koycash tabs/footer on detail — keep header only */
body.page-detail .kc-tabs,
body.page-detail .kc-footer,
body.page-detail .hermes-topnav { display: none !important; }

body.page-detail .kc-detail-main{
  max-width:1180px !important;
  margin:0 auto !important;
  padding:76px 16px 110px !important;
}
@media (min-width:769px){
  body.page-detail .kc-detail-main{
    padding:96px 24px 60px !important;
  }
}

.gd-breadcrumb{
  display:flex;align-items:center;gap:8px;
  font-family:'Oswald',sans-serif;
  font-size:13px;font-weight:500;
  color:rgba(245,245,245,.65);
  margin:10px 0 12px;
}
.gd-breadcrumb a{color:inherit;text-decoration:none}
.gd-breadcrumb a:hover{color:#edff45}
.gd-breadcrumb .sep{opacity:.5}
.gd-breadcrumb .current{color:#f5f5f5;font-weight:600}

/* ===== HERO: image 16:9 + poster overlap ===== */
.gd-hero{position:relative;margin-bottom:18px}
.gd-hero-media{
  position:relative;
  width:100%;
  aspect-ratio:16 / 9;
  overflow:hidden;
  background:#050018;
  border-radius:14px;
}
.gd-slide{
  position:absolute;inset:0;
  background-size:cover;background-position:center;
  opacity:0;transition:opacity .45s ease;
}
.gd-slide.is-active{opacity:1}
.gd-hero-shade{
  position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(0,0,0,.18) 0%,rgba(0,0,0,0) 30%,rgba(5,0,24,.35) 70%,rgba(5,0,24,.92) 100%);
  pointer-events:none;
}
.gd-hero-nav{
  position:absolute;top:12px;right:12px;z-index:3;
  display:flex;align-items:center;gap:6px;
}
.gd-nav-btn{
  width:36px;height:36px;border-radius:8px;
  background:rgba(0,0,10,.72);
  border:1px solid rgba(255,255,255,.15);
  color:#f5f5f5;
  display:inline-flex;align-items:center;justify-content:center;
  cursor:pointer;padding:0;
  transition:all .2s ease;
}
.gd-nav-btn svg{width:17px;height:17px;display:block}
.gd-nav-btn:hover{border-color:#edff45;color:#edff45}
.gd-hero-counter{
  height:36px;padding:0 11px;border-radius:8px;
  background:rgba(0,0,10,.72);
  border:1px solid rgba(255,255,255,.15);
  display:inline-flex;align-items:center;
  font-family:'Oswald',sans-serif;font-size:13px;font-weight:600;color:#f5f5f5;
}

.gd-hero-info{
  position:relative;z-index:2;
  display:flex;align-items:flex-start;gap:14px;
  margin-top:-40px;
  padding:0;
}
.gd-poster{
  width:88px;aspect-ratio:3 / 4;flex-shrink:0;
  border-radius:8px;overflow:hidden;
  border:2px solid rgba(255,255,255,.9);
  background:#050018;
  box-shadow:0 8px 20px rgba(0,0,0,.55);
}
.gd-poster img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}

.gd-title-block{flex:1;min-width:0;padding-top:44px}
.gd-badge-row{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}
.gd-badge{
  display:inline-flex;align-items:center;gap:5px;
  padding:4px 10px;border-radius:5px;
  font-family:'Oswald',sans-serif;font-size:11px;font-weight:700;
  letter-spacing:.06em;text-transform:uppercase;line-height:1.2;
}
.gd-badge svg{width:12px;height:12px;display:block}
.gd-badge-premium{
  background:rgba(237,255,69,.12);
  border:1px solid rgba(237,255,69,.6);
  color:#edff45;
}
.gd-badge-free{
  background:rgba(61,220,132,.12);
  border:1px solid rgba(61,220,132,.6);
  color:#3ddc84;
}
.gd-badge-status{
  background:rgba(61,220,132,.14);
  border:1px solid rgba(61,220,132,.4);
  color:#3ddc84;
  font-weight:600;text-transform:none;letter-spacing:0;
}
.gd-title{
  font-family:'Oswald','Segoe UI',sans-serif;
  font-style:normal;font-weight:700;
  font-size:27px;line-height:1.15;
  color:#ffffff;margin:0 0 8px;
  letter-spacing:-.01em;
  text-shadow:0 2px 10px rgba(0,0,0,.65);
}
.gd-genres{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:9px}
.gd-genre{
  padding:5px 10px;border-radius:6px;
  border:1px solid rgba(255,255,255,.22);
  background:rgba(10,0,25,.55);
  color:#f5f5f5;font-family:'Oswald',sans-serif;
  font-size:11px;font-weight:500;
  text-decoration:none;line-height:1.2;
  transition:all .2s ease;
}
a.gd-genre:hover{border-color:#edff45;color:#edff45}
.gd-genre.is-more{border-color:rgba(237,255,69,.55);color:#edff45;background:rgba(237,255,69,.08)}
.gd-shot-link{
  display:inline-flex;align-items:center;gap:6px;
  color:#f5f5f5;font-family:'Oswald',sans-serif;
  font-size:12px;font-weight:500;text-decoration:none;
  opacity:.95;
}
.gd-shot-link svg{width:15px;height:15px;display:block}
.gd-shot-link:hover{color:#edff45}

/* ===== META STRIP 2x2 ===== */
.gd-meta{
  display:grid;grid-template-columns:1fr 1fr;
  background:rgba(0,0,25,.55);
  border-top:1px solid rgba(255,255,255,.1);
  border-bottom:1px solid rgba(255,255,255,.1);
  margin:0 -16px 18px;
}
.gd-meta-cell{
  padding:15px 16px;
  border-right:1px solid rgba(255,255,255,.1);
  border-bottom:1px solid rgba(255,255,255,.1);
  min-width:0;
}
.gd-meta-cell:nth-child(2n){border-right:none}
.gd-meta-cell:nth-last-child(-n+2){border-bottom:none}
.gd-meta-label{
  display:block;
  font-family:'Oswald',sans-serif;font-size:11px;font-weight:600;
  letter-spacing:.08em;text-transform:uppercase;
  color:rgba(245,245,245,.55);
  margin-bottom:8px;
}
.gd-meta-value{
  font-family:'Oswald',sans-serif;font-size:20px;font-weight:700;
  color:#f5f5f5;letter-spacing:.01em;
}
.gd-lang-pill{
  display:inline-flex;align-items:center;gap:6px;
  padding:7px 13px;border-radius:6px;
  background:#edff45;color:#050018;
  font-family:'Oswald',sans-serif;font-size:13px;font-weight:700;
  text-transform:uppercase;letter-spacing:.04em;
}
.gd-lang-pill svg{width:14px;height:14px;display:block}
.gd-platforms{display:flex;gap:8px;flex-wrap:wrap}
.gd-os{
  width:40px;height:40px;border-radius:8px;
  border:1px solid rgba(255,255,255,.18);
  background:rgba(255,255,255,.04);
  display:inline-flex;align-items:center;justify-content:center;
  padding:0;overflow:hidden;
}
.gd-os img{width:20px;height:20px;object-fit:contain;display:block}
.gd-os.gd-os-text{width:auto;padding:0 10px;font-family:'Oswald',sans-serif;font-size:10px;font-weight:700;color:#f5f5f5}

/* ===== CONTENT ===== */
.gd-content{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:22px;align-items:start}

.gd-tabs{
  display:flex;gap:4px;
  background:rgba(0,0,20,.55);
  border:1px solid rgba(255,255,255,.1);
  border-radius:8px;padding:4px;
  margin-bottom:16px;
}
.gd-tab{
  flex:1;padding:11px 10px;
  background:transparent;border:none;border-radius:6px;
  color:rgba(245,245,245,.65);
  font-family:'Oswald',sans-serif;font-size:13px;font-weight:600;
  letter-spacing:.05em;text-transform:uppercase;
  cursor:pointer;transition:all .2s ease;
}
.gd-tab:hover{color:#edff45}
.gd-tab.is-active{background:rgba(237,255,69,.14);color:#edff45}

.gd-section{
  padding:16px 0 20px;
  border-bottom:1px solid rgba(255,255,255,.08);
}
.gd-section-head{
  display:flex;justify-content:space-between;align-items:flex-end;
  gap:12px;margin-bottom:12px;
}
.gd-section-title{
  font-family:'Oswald',sans-serif;font-size:20px;font-weight:700;
  margin:0 0 4px;color:#f5f5f5;letter-spacing:-.01em;
}
.gd-section-sub{
  font-family:'Oswald',sans-serif;font-size:11px;font-weight:400;
  letter-spacing:.03em;color:rgba(245,245,245,.55);margin:0;
}
.gd-desc{
  font-family:'Courier Prime',monospace;font-size:12px;line-height:1.85;
  letter-spacing:.02em;color:rgba(245,245,245,.8);
  white-space:pre-line;margin:0;
}
.gd-inline-btn{
  display:inline-flex;align-items:center;gap:6px;
  margin-top:10px;padding:7px 12px;
  background:transparent;border:1px solid rgba(255,255,255,.2);
  border-radius:6px;color:rgba(245,245,245,.85);
  font-family:'Oswald',sans-serif;font-size:11px;font-weight:600;
  letter-spacing:.05em;text-transform:uppercase;cursor:pointer;
}
.gd-inline-btn svg{width:13px;height:13px}
.gd-inline-btn:hover{border-color:#edff45;color:#edff45}

/* Gallery */
.gd-gallery-controls{display:flex;gap:6px;align-items:center;flex-shrink:0}
.gd-gallery-counter{
  font-family:'Oswald',sans-serif;font-size:12px;font-weight:600;
  color:rgba(245,245,245,.7);
}
.gd-gallery-rail{
  display:flex;gap:12px;overflow-x:auto;
  scroll-behavior:smooth;scrollbar-width:none;
  padding-bottom:4px;
}
.gd-gallery-rail::-webkit-scrollbar{display:none}
.gd-shot{
  flex:0 0 auto;width:82%;max-width:520px;
  aspect-ratio:16 / 9;border-radius:8px;overflow:hidden;
  border:1px solid rgba(255,255,255,.14);
  background:#050018;position:relative;
}
.gd-shot img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}
.gd-shot-tag{
  position:absolute;left:6px;bottom:6px;
  padding:2px 7px;border-radius:4px;
  background:rgba(0,0,15,.8);
  border:1px solid rgba(255,255,255,.15);
  color:#edff45;font-family:'Oswald',sans-serif;
  font-size:8px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;
}

/* Info list */
.gd-info-list{list-style:none;margin:0;padding:0}
.gd-info-row{
  display:flex;justify-content:space-between;align-items:center;
  gap:12px;padding:11px 0;
  border-bottom:1px solid rgba(255,255,255,.08);
}
.gd-info-row:last-child{border-bottom:none;padding-bottom:0}
.gd-info-label{
  font-family:'Oswald',sans-serif;font-size:12px;font-weight:500;
  color:rgba(245,245,245,.55);flex-shrink:0;
}
.gd-info-value{
  font-family:'Oswald',sans-serif;font-size:13px;font-weight:600;
  color:#f5f5f5;text-align:right;
}

/* Actions */
.gd-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0 14px}
.gd-action-row{
  display:flex;align-items:center;gap:8px;
  padding:12px 14px;
  background:rgba(0,0,20,.45);
  border:1px solid rgba(255,255,255,.14);
  border-radius:6px;
  color:#f5f5f5;
  font-family:'Oswald',sans-serif;font-size:12px;font-weight:500;
  letter-spacing:.03em;text-decoration:none;cursor:pointer;
  transition:all .2s ease;
}
.gd-action-row svg{width:15px;height:15px;display:block;flex-shrink:0}
.gd-action-row span{flex:1;text-align:left}
.gd-action-row svg:last-child{width:14px;height:14px;opacity:.7;margin-left:auto;flex-shrink:0}
.gd-action-row:hover{border-color:#edff45;color:#edff45}

/* Identity links */
.gd-identity-links{
  display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px;
}
.gd-identity-links a{
  display:inline-flex;align-items:center;gap:6px;
  padding:8px 12px;border-radius:6px;
  border:1px solid rgba(255,255,255,.12);
  background:rgba(0,0,20,.4);
  color:rgba(245,245,245,.85);
  font-family:'Oswald',sans-serif;font-size:11px;font-weight:500;
  text-decoration:none;
}
.gd-identity-links a svg{width:13px;height:13px}
.gd-identity-links a:hover{border-color:#edff45;color:#edff45}

/* Sidebar download */
.gd-side{min-width:0}
.gd-download-panel{
  background:rgba(0,0,25,.6);
  border:1px solid rgba(255,255,255,.12);
  border-radius:10px;
  padding:18px;
  position:sticky;top:96px;
}
.gd-download-head{padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid rgba(255,255,255,.08)}
.gd-download-head h2{
  font-family:'Oswald',sans-serif;font-size:20px;font-weight:700;
  margin:8px 0 0;color:#f5f5f5;
}
.gd-download-btn{
  display:flex;align-items:center;gap:8px;
  width:100%;padding:13px 14px;margin-bottom:10px;
  background:#edff45;color:#050018;
  border:1px solid #edff45;border-radius:6px;
  font-family:'Oswald',sans-serif;font-size:14px;font-weight:700;
  letter-spacing:.02em;text-decoration:none;
  transition:all .2s ease;
}
.gd-download-btn svg{width:16px;height:16px;flex-shrink:0}
.gd-download-btn span{flex:1}
.gd-download-btn svg:last-child{width:15px;height:15px;margin-left:auto}
.gd-download-btn:hover{background:#f4ff7d}
.gd-mirror-btn{
  display:flex;align-items:center;gap:8px;
  width:100%;padding:10px 12px;margin-bottom:8px;
  background:rgba(0,0,20,.5);
  border:1px solid rgba(255,255,255,.14);
  border-radius:6px;
  color:#f5f5f5;font-family:'Oswald',sans-serif;
  font-size:12px;font-weight:500;text-decoration:none;
}
.gd-mirror-btn svg{width:14px;height:14px;flex-shrink:0}
.gd-mirror-btn svg:last-child{width:13px;height:13px;margin-left:auto;opacity:.7}
.gd-mirror-btn:hover{border-color:#edff45;color:#edff45}
.gd-download-note{
  font-family:'Courier Prime',monospace;font-size:10px;line-height:1.6;
  color:rgba(245,245,245,.55);margin:10px 0 8px;
}
.gd-download-guide{
  display:inline-flex;align-items:center;gap:4px;
  font-family:'Oswald',sans-serif;font-size:11px;font-weight:600;
  letter-spacing:.04em;text-transform:uppercase;
  color:#edff45;text-decoration:none;
}
.gd-download-guide svg{width:13px;height:13px}

/* Password box */
.gd-pw-box{
  display:flex;align-items:center;justify-content:space-between;
  gap:8px;padding:10px 12px;margin-bottom:12px;
  border:1px dashed rgba(237,255,69,.4);
  border-radius:6px;background:rgba(0,0,20,.5);
}
.gd-pw-box code{font-family:'Courier Prime',monospace;font-size:13px;color:#edff45;word-break:break-all}
.gd-copy-btn{
  padding:6px 10px;border-radius:5px;
  background:#edff45;color:#050018;border:1px solid #edff45;
  font-family:'Oswald',sans-serif;font-size:10px;font-weight:700;
  text-transform:uppercase;cursor:pointer;
}

/* Related */
.gd-related{margin-top:26px;margin-bottom:30px}
.gd-related-head{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin-bottom:12px}
.gd-related-title{
  font-family:'Oswald',sans-serif;font-size:22px;font-weight:700;
  margin:0 0 3px;color:#f5f5f5;
}
.gd-related-sub{font-family:'Oswald',sans-serif;font-size:11px;color:rgba(245,245,245,.55);margin:0}
.gd-related-nav{display:flex;gap:6px;flex-shrink:0}
.gd-related-rail{
  display:flex;gap:10px;overflow-x:auto;
  scrollbar-width:none;padding-bottom:4px;
}
.gd-related-rail::-webkit-scrollbar{display:none}
.gd-related-card{
  flex:0 0 auto;width:118px;text-decoration:none;color:inherit;
  display:block;
}
.gd-related-media{
  position:relative;width:100%;aspect-ratio:3 / 4;
  border-radius:8px;overflow:hidden;
  border:1px solid rgba(255,255,255,.12);
  background:#050018;
}
.gd-related-media img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}
.gd-related-grad{
  position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,.85) 100%);
  pointer-events:none;
}
.gd-related-pill{
  position:absolute;left:4px;right:4px;bottom:4px;z-index:2;
  display:flex;justify-content:center;
}
.gd-price-pill{
  display:inline-flex;align-items:center;gap:3px;
  padding:2px 6px;border-radius:3px;
  font-family:'Oswald',sans-serif;font-size:7px;font-weight:700;
  text-transform:uppercase;letter-spacing:.04em;
  border:1px solid;line-height:1.3;
  background:rgba(0,0,15,.8);
}
.gd-price-pill svg{width:8px;height:8px;display:block}
.gd-price-pill.is-prem{color:#edff45;border-color:rgba(237,255,69,.55)}
.gd-price-pill.is-free{color:#3ddc84;border-color:rgba(61,220,132,.55)}
.gd-related-title{
  margin-top:6px;font-family:'Oswald',sans-serif;font-size:11px;font-weight:600;
  color:#f5f5f5;line-height:1.3;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;
}
.gd-related-meta{
  margin-top:2px;font-family:'Oswald',sans-serif;font-size:8px;
  color:rgba(245,245,245,.55);text-transform:uppercase;letter-spacing:.03em;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}

/* Sticky mobile hidden desktop */
.gd-sticky{display:none}

/* ===== MOBILE ===== */
@media (max-width:768px){
  body.page-detail .kc-detail-main{
    padding:76px 16px 108px !important;
    max-width:100% !important;
  }
  .gd-breadcrumb{font-size:12px;margin:8px 0 10px}

  .gd-hero-media{
    margin-left:-16px;margin-right:-16px;
    width:calc(100% + 32px);
    border-radius:0;
    aspect-ratio:16 / 9;
  }
  .gd-hero-nav{top:10px;right:10px;gap:5px}
  .gd-nav-btn{width:32px;height:32px;border-radius:7px}
  .gd-nav-btn svg{width:15px;height:15px}
  .gd-hero-counter{height:32px;padding:0 9px;font-size:12px;border-radius:7px}

  .gd-hero-info{margin-top:-38px;gap:12px}
  .gd-poster{width:78px;border-radius:7px}
  .gd-title-block{padding-top:40px}
  .gd-badge{font-size:9px;padding:3px 8px;border-radius:4px;gap:4px}
  .gd-badge svg{width:10px;height:10px}
  .gd-title{font-size:20px;margin-bottom:7px}
  .gd-genres{gap:5px;margin-bottom:8px}
  .gd-genre{font-size:9px;padding:4px 8px;border-radius:5px}
  .gd-shot-link{font-size:11px}

  .gd-meta{margin:14px -16px 16px}
  .gd-meta-cell{padding:13px 16px}
  .gd-meta-label{font-size:10px;margin-bottom:6px}
  .gd-meta-value{font-size:18px}
  .gd-lang-pill{font-size:11px;padding:6px 11px;border-radius:6px;gap:5px}
  .gd-lang-pill svg{width:13px;height:13px}
  .gd-platforms{gap:6px}
  .gd-os{width:34px;height:34px;border-radius:7px}
  .gd-os img{width:17px;height:17px}

  .gd-content{grid-template-columns:1fr;gap:0}
  .gd-side{display:none}
  .gd-tabs{margin-bottom:14px}
  .gd-tab{padding:10px 8px;font-size:11px}
  .gd-section{padding:14px 0 18px}
  .gd-section-title{font-size:18px}
  .gd-section-sub{font-size:10px}
  .gd-desc{font-size:11px;line-height:1.78}

  .gd-shot{width:85%}
  .gd-shot-tag{font-size:8px;padding:2px 6px}
  .gd-info-row{padding:10px 0}
  .gd-info-label{font-size:11px}
  .gd-info-value{font-size:12px}

  .gd-actions{grid-template-columns:1fr;gap:8px;margin:14px 0 12px}
  .gd-action-row{padding:12px 14px;font-size:12px}
  .gd-identity-links{gap:6px}
  .gd-identity-links a{font-size:10px;padding:7px 10px}

  .gd-related{margin-top:22px}
  .gd-related-title{font-size:20px}
  .gd-related-card{width:118px}
  .gd-related-title{font-size:11px}

  /* Sticky bottom */
  .gd-sticky{
    display:flex;
    position:fixed;left:0;right:0;bottom:0;z-index:140;
    padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));
    background:rgba(7,0,22,.98);
    border-top:1px solid rgba(255,255,255,.12);
    align-items:center;gap:12px;
    box-shadow:0 -10px 26px rgba(0,0,0,.55);
  }
  .gd-sticky-info{flex-shrink:0;min-width:68px}
  .gd-sticky-label{
    display:block;font-family:'Oswald',sans-serif;
    font-size:9px;font-weight:600;letter-spacing:.08em;
    text-transform:uppercase;color:rgba(245,245,245,.55);
    margin-bottom:3px;line-height:1;
  }
  .gd-sticky-version{
    display:block;font-family:'Oswald',sans-serif;
    font-size:16px;font-weight:700;color:#f5f5f5;line-height:1;
  }
  .gd-sticky-btn{
    flex:1;min-width:0;
    display:flex;align-items:center;gap:8px;
    padding:12px 14px;border-radius:8px;
    background:#edff45;color:#050018;
    border:1px solid #edff45;
    font-family:'Oswald',sans-serif;font-size:13px;font-weight:700;
    letter-spacing:.02em;text-decoration:none;
  }
  .gd-sticky-btn svg{width:16px;height:16px;flex-shrink:0}
  .gd-sticky-btn span{flex:1}
  .gd-sticky-btn svg:last-child{width:15px;height:15px;margin-left:auto}
}

@media (max-width:380px){
  .gd-title{font-size:18px}
  .gd-poster{width:70px}
  .gd-meta-value{font-size:16px}
}
`;
  document.head.appendChild(style);
})();

document.addEventListener('DOMContentLoaded', initDetailPage);