/* ============================================================
   HYDEA — chrome.js (v3)
   Header + tabs + drawer + footer
   Brand: full "hydea last of kitty" desktop · short "Hydea" mobile
   ============================================================ */
(function () {
  if (document.body.dataset.chrome === 'off') return;
  const page = document.body.dataset.page || '';

  const tabs = [
    { href: '/index.html',    label: 'HOME',     icon: 'home',    page: 'home' },
    { href: '/premium.html',  label: 'PREMIUM',  icon: 'crown',   page: 'premium' },
    { href: '/top-game.html', label: 'TOP GAME', icon: 'trophy',  page: 'top-game' },
    { href: '/bantuan.html',  label: 'BANTUAN',  icon: 'headset', page: 'bantuan' },
    { href: '/donasi.html',   label: 'DONASI',   icon: 'heart',   page: 'donasi' },
  ];

  const icons = {
    menu:    '<path d="M3 6h18M3 12h18M3 18h18"/>',
    home:    '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    crown:   '<path d="M3 18h18L19 7l-4.5 4L12 5l-2.5 6L5 7z"/>',
    trophy:  '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="4" height="6" rx="1"/><rect x="18" y="14" width="4" height="6" rx="1"/><path d="M20 20a3 3 0 0 1-3 3h-3"/>',
    heart:   '<path d="M12 21s-7-4.5-9.5-8.5C.7 9.5 3 5 7 5c2 0 3.5 1 5 3 1.5-2 3-3 5-3 4 0 6.3 4.5 4.5 7.5C19 16.5 12 21 12 21z"/>',
    search:  '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    bell:    '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  };

  /* Brand CSS — full on desktop, short "Hydea" on mobile */
  if (!document.getElementById('kc-brand-style')) {
    const bs = document.createElement('style');
    bs.id = 'kc-brand-style';
    bs.textContent = `
.kc-brand-short{display:none!important}
@media (max-width:768px){
  .kc-brand-full{display:none!important}
  .kc-brand-short{display:inline!important;font-weight:900!important;font-style:italic!important;letter-spacing:-.01em!important}
}
`;
    document.head.appendChild(bs);
  }

  const header = document.createElement('header');
  header.className = 'kc-header';
  header.innerHTML = `
    <button class="kc-hamburger" id="drawerOpen" aria-label="Menu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">${icons.menu}</svg>
    </button>
    <a class="kc-brand" href="/index.html"><span class="kc-brand-full">hydea last of <em>kitty</em></span><span class="kc-brand-short">Hydea</span></a>
    <div class="kc-header-actions">
      <a class="kc-icon-btn" href="/notifikasi.html" aria-label="Notifikasi">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons.bell}</svg>
      </a>
      <a class="kc-icon-btn" href="/cari.html" aria-label="Cari">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons.search}</svg>
      </a>
    </div>
  `;

  const tabsEl = document.createElement('nav');
  tabsEl.className = 'kc-tabs';
  tabsEl.innerHTML = tabs.map(t => `
    <a href="${t.href}" class="${t.page === page ? 'active' : ''}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[t.icon]}</svg>
      ${t.label}
    </a>
  `).join('');

  const overlay = document.createElement('div');
  overlay.className = 'kc-drawer-overlay';
  overlay.id = 'drawerOverlay';

  const drawer = document.createElement('aside');
  drawer.className = 'kc-drawer';
  drawer.id = 'drawer';
  drawer.innerHTML = `
    <div class="kc-drawer-head">
      <span class="kc-drawer-brand">hydea last of <em>kitty</em></span>
      <button class="kc-drawer-close" id="drawerClose" aria-label="Tutup">✕</button>
    </div>
    <div class="kc-drawer-mini-nav">
      <a href="/index.html">Home</a>
      <a href="/premium.html">Premium</a>
      <a href="/top-game.html">Top Game</a>
    </div>
    <a class="kc-drawer-card" href="/request.html">
      <span>🎮</span><span>REQUEST GAME</span><span class="kc-dc-arrow">›</span>
    </a>
    <a class="kc-drawer-card" href="/cara.html">
      <span>⬇️</span><span>LANGKAH DOWNLOAD</span><span class="kc-dc-arrow">›</span>
    </a>
    <a class="kc-drawer-card" href="/bantuan.html">
      <span>🎧</span><span>BANTUAN</span><span class="kc-dc-arrow">›</span>
    </a>
    <a class="kc-drawer-card" href="/tentang.html">
      <span>ℹ️</span><span>TENTANG</span><span class="kc-dc-arrow">›</span>
    </a>
    <a class="kc-drawer-card" href="/donasi.html">
      <span>❤️</span><span>BANTU ADMIN<span class="kc-dc-sub">Bayar Server</span></span><span class="kc-dc-arrow">↗</span>
    </a>
  `;

  const footer = document.createElement('footer');
  footer.className = 'kc-footer';
  footer.innerHTML = `
    <div class="kc-footer-brand">
      <span class="kc-footer-logo">hydea last of <em>kitty</em></span>
      <span class="kc-footer-tag">Temukan game berikutnya di HYDEA</span>
    </div>
    <nav class="kc-footer-links">
      <a href="/request.html">Request Game</a>
      <a href="/bantuan.html">Bantuan</a>
      <a href="/cara.html">Cara Download</a>
      <a href="/tentang.html">Tentang</a>
    </nav>
    <div class="kc-footer-copy">© 2026 hydea last of kitty</div>
  `;

  const body = document.body;
  body.insertBefore(header, body.firstChild);
  header.insertAdjacentElement('afterend', tabsEl);
  tabsEl.insertAdjacentElement('afterend', overlay);
  overlay.insertAdjacentElement('afterend', drawer);

  const main = document.querySelector('.kc-main') || body;
  main.appendChild(footer);

  const openBtn = document.getElementById('drawerOpen');
  const closeBtn = document.getElementById('drawerClose');
  function open(){ drawer.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow='hidden'; }
  function close(){ drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow=''; }
  if (openBtn) openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();