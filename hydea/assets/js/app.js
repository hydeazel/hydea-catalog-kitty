/* ============================================================
   HYDEA — app.js (v17 — koycash 1:1 home & premium CSS)
   ============================================================ */

const HYDEA = {
  dataUrl: '/games.json',
  brand: 'hydea last of kitty',
  whatsapp: 'https://whatsapp.com/channel/0029VbEN26C1dAw9WSQqkh3o',
  youtube: 'https://youtube.com/shorts/ffDz8Ny_WS4?si=saoiK-9pvM3xG_rD',
  ageCancelRedirect: 'https://www.google.com/',
};

(function ensureViewport() {
  let m = document.querySelector('meta[name="viewport"]');
  if (!m) { m = document.createElement('meta'); m.name = 'viewport'; document.head.appendChild(m); }
  m.setAttribute('content', 'width=device-width, initial-scale=1.0');
})();

/* ---------- Inject style: header/tabs/tombol bulat (koycash) ---------- */
(function injectTopBarStyle() {
  if (document.getElementById('kc-top-style')) return;
  const style = document.createElement('style');
  style.id = 'kc-top-style';
  style.textContent = `
html { overflow-x: hidden; }
body { max-width: 100vw; overflow-x: clip; width: 100%; }
*, *::before, *::after { box-sizing: border-box; }
img { max-width: 100%; height: auto; }
.kc-main, .kc-search-layout, .kc-search-results, .kc-section { max-width: 100%; }
.kc-card, .kc-dense-card, .kc-search-grid .kc-card, a.hermes-card-link { min-width: 0; }

/* ============================================================
   DESKTOP
   ============================================================ */
.kc-main{max-width:1400px!important;padding:174px 28px 50px!important;margin:0 auto!important}
main.kc-cari-page{max-width:1400px!important;padding-top:174px!important;padding-left:28px!important;padding-right:28px!important}
main.kc-donasi-page{max-width:1400px!important;padding-top:174px!important;padding-left:28px!important;padding-right:28px!important}

.kc-header{
  left:50%!important;right:auto!important;transform:translateX(-50%)!important;
  width:min(1400px,100%)!important;height:72px!important;padding:0 28px!important;
  background:rgba(0,0,15,.62)!important;
  backdrop-filter:blur(14px)!important;-webkit-backdrop-filter:blur(14px)!important;
  border-bottom:1px solid rgba(237,255,69,.08)!important;
}
.kc-hamburger,.kc-icon-btn{
  position:relative!important;width:44px!important;height:44px!important;border-radius:50%!important;
  background:rgba(0,0,15,.85)!important;border:1px solid rgba(237,255,69,.35)!important;
  color:rgba(245,245,245,.92)!important;
  box-shadow:0 0 0 1px rgba(237,255,69,.06),0 0 14px rgba(237,255,69,.12)!important;
  display:inline-flex!important;align-items:center!important;justify-content:center!important;
  transition:background .2s ease,border-color .2s ease,color .2s ease,box-shadow .2s ease!important;
}
.kc-hamburger svg,.kc-icon-btn svg{width:19px!important;height:19px!important;display:block!important}
.kc-hamburger:hover,.kc-icon-btn:hover{
  background:rgba(237,255,69,.1)!important;border-color:#edff45!important;
  color:#edff45!important;box-shadow:0 0 20px rgba(237,255,69,.4)!important;
}
.kc-header-actions .kc-icon-btn[href="/notifikasi.html"]::after{
  content:""!important;position:absolute!important;top:8px!important;right:9px!important;
  width:8px!important;height:8px!important;border-radius:50%!important;background:#edff45!important;
  border:1px solid rgba(0,0,15,.95)!important;
  box-shadow:0 0 8px #edff45,0 0 2px rgba(255,255,255,.8)!important;pointer-events:none!important;
}
.kc-header-actions{gap:12px!important}
.kc-brand{font-size:36px!important;letter-spacing:-0.01em!important}

.kc-tabs{
  top:72px!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;
  width:min(1000px,calc(100% - 80px))!important;height:82px!important;
  display:flex!important;justify-content:space-between!important;
  background:rgba(0,0,12,.95)!important;
  clip-path:polygon(0 0,100% 0,calc(100% - 44px) 100%,44px 100%)!important;
  overflow:hidden!important;box-shadow:0 18px 40px rgba(0,0,0,.55)!important;
}
.kc-tabs a{
  flex:1!important;display:flex!important;flex-direction:column!important;
  align-items:center!important;justify-content:center!important;gap:8px!important;
  font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:700!important;
  letter-spacing:.16em!important;padding:0 8px!important;
  border-bottom:3px solid transparent!important;color:rgba(245,245,245,.7)!important;
}
.kc-tabs a svg{width:20px!important;height:20px!important}
.kc-tabs a:hover{color:#edff45!important}
.kc-tabs a.active{
  color:#edff45!important;border-bottom-color:#edff45!important;
  background:linear-gradient(180deg,rgba(237,255,69,.26),rgba(237,255,69,.03))!important;
  text-shadow:0 0 12px rgba(237,255,69,.55)!important;
}

/* ============================================================
   HERO "List Game" — NO BOX (koycash style)
   ============================================================ */
.kc-list-hero{
  display:flex!important;flex-direction:column!important;gap:16px!important;
  padding:0!important;margin-bottom:36px!important;
  background:transparent!important;border:none!important;
  backdrop-filter:none!important;overflow:visible!important;
}
.kc-list-hero-head{flex:0 0 auto!important;width:100%!important;display:flex!important;flex-direction:column!important}
.kc-list-hero-title-row{
  display:flex!important;justify-content:space-between!important;align-items:flex-start!important;
  gap:12px!important;margin-bottom:8px!important;
}
.kc-list-hero-title{
  font-family:'Oswald',sans-serif!important;font-style:normal!important;font-weight:700!important;
  font-size:36px!important;line-height:1!important;margin:0!important;color:#ffffff!important;
  letter-spacing:.005em!important;text-shadow:0 2px 10px rgba(0,0,0,.7)!important;
}
.kc-list-hero-sub{
  font-family:'Oswald',sans-serif!important;font-size:14px!important;line-height:1.5!important;
  color:rgba(245,245,245,.72)!important;margin:0 0 10px!important;
  font-weight:400!important;letter-spacing:.01em!important;
}
.kc-list-hero-diamond{
  display:inline-flex!important;align-items:center!important;gap:8px!important;
  color:rgba(245,245,245,.85)!important;
  font-family:'Oswald',sans-serif!important;font-size:13px!important;font-weight:500!important;
  margin:0!important;padding:0!important;
}
.kc-list-hero-diamond svg{width:14px!important;height:14px!important;color:#ffd166!important;flex-shrink:0!important}
.kc-list-hero-pill{display:none!important}
.kc-list-hero-actions{display:none!important}
.kc-list-hero-right{width:100%!important;flex:0 0 auto!important;display:block!important}
.kc-list-hero-right .kc-rail{padding:0!important}

/* "Lihat Semua" pill */
.kc-section-actions .kc-pill-btn,
.kc-list-hero-see-all{
  padding:8px 18px!important;
  border-radius:999px!important;
  border:1px solid rgba(255,255,255,.25)!important;
  background:transparent!important;
  color:#f5f5f5!important;
  font-family:'Oswald',sans-serif!important;
  font-size:12px!important;font-weight:500!important;
  letter-spacing:.03em!important;
  text-transform:none!important;
  transition:all .2s ease!important;
}
.kc-section-actions .kc-pill-btn:hover,
.kc-list-hero-see-all:hover{
  border-color:#edff45!important;
  color:#edff45!important;
  background:rgba(237,255,69,.06)!important;
}

/* ============================================================
   SECTION (sans-serif title, crown icon on premium)
   ============================================================ */
.kc-section{margin-bottom:36px!important}
.kc-section-head{margin-bottom:14px!important;align-items:flex-end!important}
.kc-section-title-wrap{display:flex!important;align-items:center!important;gap:8px!important}
.kc-section-icon{display:inline-flex!important;align-items:center!important;justify-content:center!important;color:#f5d76e!important}
.kc-section-icon svg{width:22px!important;height:22px!important;display:block!important}
.kc-section-title{
  font-family:'Oswald',sans-serif!important;font-style:normal!important;font-weight:700!important;
  font-size:26px!important;line-height:1.1!important;
  color:#ffffff!important;letter-spacing:.005em!important;margin:0 0 4px!important;
}
.kc-section-sub{
  font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:400!important;
  color:rgba(245,245,245,.6)!important;margin:0!important;letter-spacing:.01em!important;
  text-transform:none!important;
}
.kc-section-actions{gap:8px!important}
.kc-section-actions .kc-circle-btn{
  width:30px!important;height:30px!important;
  border-radius:50%!important;font-size:14px!important;
}

/* ============================================================
   CARDS (koycash 1:1)
   ============================================================ */
.kc-rail{gap:14px!important}
.kc-rail .kc-card{width:175px!important}

.kc-card{text-decoration:none;color:inherit;display:block}
.kc-card-media{
  position:relative;width:100%;aspect-ratio:3 / 4.4!important;
  border-radius:14px!important;overflow:hidden!important;
  border:1px solid rgba(245,215,110,.28)!important;
  background:linear-gradient(180deg,#1a0a2e 0%,#050018 100%)!important;
  box-shadow:0 6px 16px rgba(0,0,0,.45)!important;
  transition:transform .2s ease,border-color .2s ease!important;
}
.kc-card-media:hover{border-color:#f5d76e!important;transform:translateY(-2px)!important}
.kc-card-media img{
  width:100%!important;height:100%!important;object-fit:cover!important;display:block!important;
  pointer-events:none;-webkit-user-drag:none;
}
.kc-wm{display:none!important}

.kc-card-grad{
  position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(180deg,transparent 35%,rgba(0,0,0,.4) 65%,rgba(0,0,0,.92) 100%)!important;
}

/* Title & meta (bottom-left, sans-serif) */
.kc-card-bottom{
  position:absolute;left:10px;right:10px;bottom:10px;z-index:3;
  display:flex!important;flex-direction:column!important;align-items:stretch!important;
  text-align:left!important;gap:3px!important;
}
.kc-card-title{
  font-family:'Oswald',sans-serif!important;font-style:normal!important;font-weight:700!important;
  font-size:13px!important;line-height:1.15!important;color:#ffffff!important;
  letter-spacing:.01em!important;text-align:left!important;
  text-shadow:0 2px 6px rgba(0,0,0,.95)!important;
  display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important;
}
.kc-card-sub{
  font-family:'Oswald',sans-serif!important;font-weight:400!important;
  font-size:9px!important;line-height:1.3!important;color:rgba(245,245,245,.7)!important;
  letter-spacing:.02em!important;text-transform:none!important;
  display:-webkit-box!important;-webkit-line-clamp:1!important;-webkit-box-orient:vertical!important;overflow:hidden!important;
  margin-bottom:6px!important;
}

/* INDONESIA pill top-left (pink/red koycash) */
.kc-badge-tl{
  position:absolute!important;top:8px!important;left:8px!important;z-index:4!important;
  background:linear-gradient(135deg,#ff4d6d 0%,#e6194b 100%)!important;
  color:#ffffff!important;
  font-family:'Oswald',sans-serif!important;font-size:8px!important;font-weight:800!important;
  letter-spacing:.05em!important;padding:3px 8px!important;border-radius:4px!important;
  box-shadow:0 2px 8px rgba(230,25,75,.55)!important;
  border:none!important;line-height:1.2!important;
  text-shadow:none!important;
}

/* Platform icons top-right */
.kc-plats{
  position:absolute!important;top:8px!important;right:8px!important;z-index:4!important;
  display:flex!important;gap:4px!important;
}
.kc-plat{
  width:20px!important;height:20px!important;border-radius:50%!important;
  background:rgba(0,0,0,.6)!important;
  border:1px solid rgba(255,255,255,.15)!important;
  display:inline-flex!important;align-items:center!important;justify-content:center!important;
  backdrop-filter:blur(4px)!important;
}
.kc-plat img{width:11px!important;height:11px!important;object-fit:contain!important}

/* NEW badge bottom-right (pink/red) */
.kc-badge-new{
  position:absolute!important;bottom:8px!important;right:8px!important;top:auto!important;left:auto!important;z-index:4!important;
  background:linear-gradient(135deg,#ff4d6d 0%,#e6194b 100%)!important;
  color:#ffffff!important;
  font-family:'Oswald',sans-serif!important;font-size:8px!important;font-weight:800!important;
  letter-spacing:.08em!important;padding:3px 7px!important;border-radius:4px!important;
  box-shadow:0 2px 8px rgba(230,25,75,.5)!important;
  border:none!important;line-height:1.2!important;
}

/* ============================================================
   PREMIUM GOLD SHINY PILL (koycash 1:1)
   ============================================================ */
.kc-price.kc-price-prem,
.kc-dense-pill.kc-dense-pill-prem{
  display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;
  padding:5px 14px!important;
  border-radius:999px!important;
  border:1px solid #f5d76e!important;
  background:linear-gradient(110deg,
    #8b6914 0%, #d4a23a 18%, #f5d76e 36%, #fff6c9 48%, #f5d76e 60%, #d4a23a 78%, #8b6914 100%)!important;
  background-size:200% 100%!important;
  color:#1a0f00!important;
  font-family:'Oswald',sans-serif!important;font-size:10px!important;font-weight:800!important;
  letter-spacing:.1em!important;text-transform:uppercase!important;
  text-shadow:0 1px 0 rgba(255,255,255,.45)!important;
  box-shadow:
    0 0 12px rgba(245,215,110,.55),
    inset 0 1px 0 rgba(255,255,255,.55),
    inset 0 -1px 0 rgba(139,105,20,.5)!important;
  animation:kc-gold-shine 3s linear infinite!important;
  margin-top:6px!important;
  align-self:center!important;
  line-height:1!important;
}
.kc-price.kc-price-prem svg,
.kc-dense-pill.kc-dense-pill-prem svg{
  width:10px!important;height:10px!important;color:#1a0f00!important;flex-shrink:0!important;
}
.kc-price.kc-price-free{
  display:inline-flex!important;align-items:center!important;justify-content:center!important;
  padding:5px 14px!important;border-radius:999px!important;
  border:1px solid rgba(61,220,132,.55)!important;
  background:rgba(61,220,132,.15)!important;
  color:#3ddc84!important;
  font-family:'Oswald',sans-serif!important;font-size:10px!important;font-weight:800!important;
  letter-spacing:.1em!important;text-transform:uppercase!important;
  margin-top:6px!important;align-self:center!important;line-height:1!important;
}
@keyframes kc-gold-shine{
  0%{background-position:100% 50%}
  100%{background-position:-100% 50%}
}

/* Card date below */
.kc-card-meta{
  margin-top:8px!important;
  font-family:'Oswald',sans-serif!important;font-size:11px!important;font-weight:500!important;
  color:rgba(255,149,0,.85)!important;
  text-transform:none!important;letter-spacing:.02em!important;
  display:flex!important;align-items:center!important;gap:5px!important;
}
.kc-card-meta svg{width:12px!important;height:12px!important;color:rgba(255,149,0,.9)!important;flex-shrink:0!important}

/* ============================================================
   PREMIUM BANNER (koycash style)
   ============================================================ */
.kc-prem-banner{
  position:relative;width:100%;min-height:200px;
  border-radius:16px;overflow:hidden;
  border:1px solid rgba(245,215,110,.35);
  background-size:cover;background-position:center;background-color:#100026;
  margin-bottom:20px;
  display:flex;align-items:flex-end;
  box-shadow:0 8px 24px rgba(0,0,0,.5);
}
.kc-prem-banner-shade{
  position:absolute;inset:0;
  background:linear-gradient(90deg,rgba(0,0,20,.85) 0%,rgba(0,0,20,.5) 50%,rgba(0,0,20,.2) 100%);
  pointer-events:none;
}
.kc-prem-banner-content{position:relative;z-index:2;padding:22px;max-width:520px}
.kc-prem-banner-title{
  font-family:'Oswald',sans-serif!important;font-style:normal!important;font-weight:700!important;
  font-size:28px!important;line-height:1.1!important;margin:0 0 6px!important;
  color:#ffffff!important;letter-spacing:.005em!important;
  text-shadow:0 2px 12px rgba(0,0,0,.85)!important;
}
.kc-prem-banner-meta{
  font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:400!important;
  color:rgba(245,245,245,.78)!important;margin:0 0 14px!important;letter-spacing:.02em!important;
}
.kc-prem-banner-actions{display:flex;flex-wrap:wrap;gap:8px}
.kc-prem-banner-btn{
  display:inline-flex!important;align-items:center!important;gap:7px!important;
  padding:10px 18px!important;border-radius:8px!important;
  font-family:'Oswald',sans-serif!important;font-size:11px!important;font-weight:700!important;
  letter-spacing:.1em!important;text-transform:uppercase!important;
  text-decoration:none!important;transition:all .2s ease!important;
  cursor:pointer!important;
}
.kc-prem-banner-btn svg{width:13px!important;height:13px!important;flex-shrink:0!important}
.kc-prem-banner-btn-primary{
  background:#edff45!important;
  border:1px solid #edff45!important;
  color:#1a0f00!important;
  box-shadow:0 4px 14px rgba(237,255,69,.35)!important;
}
.kc-prem-banner-btn-primary:hover{background:#f4ff7d!important}
.kc-prem-banner-btn-ghost{
  background:rgba(0,0,20,.6)!important;
  border:1px solid rgba(245,215,110,.5)!important;
  color:#f5d76e!important;
}
.kc-prem-banner-btn-ghost:hover{
  background:rgba(245,215,110,.1)!important;
  border-color:#f5d76e!important;
}

/* ============================================================
   PREMIUM FILTER TABS
   ============================================================ */
.kc-prem-tabs{
  display:flex!important;gap:8px!important;
  overflow-x:auto!important;scrollbar-width:none!important;
  margin-bottom:22px!important;padding-bottom:4px!important;
}
.kc-prem-tabs::-webkit-scrollbar{display:none!important}
.kc-prem-tab{
  flex-shrink:0!important;
  padding:10px 18px!important;
  border-radius:12px!important;
  border:1px solid rgba(245,215,110,.4)!important;
  background:rgba(20,10,40,.6)!important;
  color:rgba(245,245,245,.85)!important;
  font-family:'Oswald',sans-serif!important;font-size:13px!important;font-weight:500!important;
  letter-spacing:.02em!important;cursor:pointer!important;
  white-space:nowrap!important;
  transition:all .2s ease!important;
}
.kc-prem-tab:hover,
.kc-prem-tab.is-active{
  border-color:#f5d76e!important;
  color:#f5d76e!important;
  background:rgba(245,215,110,.12)!important;
}

/* ============================================================
   DENSE CARD (premium page style — gold border, padlock pill top)
   ============================================================ */
.kc-dense-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}
@media (min-width:640px){.kc-dense-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}}
@media (min-width:900px){.kc-dense-grid{grid-template-columns:repeat(5,minmax(0,1fr))!important}}
@media (min-width:1200px){.kc-dense-grid{grid-template-columns:repeat(6,minmax(0,1fr))!important}}

.kc-dense-card{display:block;text-decoration:none;color:inherit;min-width:0}
.kc-dense-media{
  position:relative;width:100%;aspect-ratio:3 / 4.4!important;
  border-radius:14px!important;overflow:hidden!important;
  border:1px solid rgba(245,215,110,.5)!important;
  background:linear-gradient(180deg,#1a0a2e 0%,#050018 100%)!important;
  box-shadow:0 6px 16px rgba(0,0,0,.5),inset 0 0 0 1px rgba(245,215,110,.15)!important;
  transition:all .2s ease!important;
}
.kc-dense-card:hover .kc-dense-media{border-color:#f5d76e!important;box-shadow:0 8px 20px rgba(0,0,0,.6),0 0 18px rgba(245,215,110,.35)!important;transform:translateY(-2px)!important}
.kc-dense-media img{
  width:100%!important;height:100%!important;object-fit:cover!important;display:block!important;
  pointer-events:none;-webkit-user-drag:none;
}
.kc-dense-pill-wrap{
  position:absolute!important;top:8px!important;left:50%!important;transform:translateX(-50%)!important;z-index:4!important;
}
.kc-dense-pill{
  display:inline-flex!important;align-items:center!important;gap:4px!important;
  padding:4px 10px!important;border-radius:999px!important;
  font-family:'Oswald',sans-serif!important;font-size:9px!important;font-weight:800!important;
  letter-spacing:.08em!important;text-transform:uppercase!important;line-height:1!important;
  white-space:nowrap!important;
}
.kc-dense-pill svg{width:9px!important;height:9px!important;flex-shrink:0!important}
.kc-dense-pill.kc-dense-pill-free{
  background:rgba(61,220,132,.15)!important;
  border:1px solid rgba(61,220,132,.55)!important;
  color:#3ddc84!important;
}
.kc-dense-pill.kc-dense-pill-prem{margin-top:0!important;animation:kc-gold-shine 3s linear infinite!important}

.kc-dense-bottom{
  position:absolute!important;left:8px!important;right:8px!important;bottom:8px!important;z-index:3!important;
  text-align:left!important;
}
.kc-dense-title{
  font-family:'Oswald',sans-serif!important;font-style:normal!important;font-weight:700!important;
  font-size:12px!important;line-height:1.15!important;color:#ffffff!important;
  letter-spacing:.01em!important;text-align:left!important;
  text-shadow:0 2px 6px rgba(0,0,0,.95)!important;
  display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important;
}
.kc-dense-meta{
  font-family:'Oswald',sans-serif!important;font-weight:400!important;
  font-size:8px!important;line-height:1.3!important;color:rgba(245,245,245,.7)!important;
  letter-spacing:.02em!important;text-transform:none!important;
  display:-webkit-box!important;-webkit-line-clamp:1!important;-webkit-box-orient:vertical!important;overflow:hidden!important;
  margin-top:2px!important;
}

/* ============================================================
   DETAIL PAGE (desktop)
   ============================================================ */
.kc-detail-top{height:72px!important;padding:0 28px!important}
.kc-detail-brand{font-size:32px!important}
.kc-back-btn,.kc-home-btn{
  height:40px!important;padding:0 18px!important;border-radius:999px!important;
  border:1px solid rgba(237,255,69,.35)!important;background:rgba(0,0,15,.85)!important;
  box-shadow:0 0 14px rgba(237,255,69,.12)!important;font-size:10px!important;
}
.kc-detail-main{padding-top:100px!important;max-width:1400px!important}

/* ============================================================
   SEARCH PAGE
   ============================================================ */
.kc-search-layout{display:grid!important;grid-template-columns:260px minmax(0,1fr)!important;gap:28px!important;align-items:start!important}
.kc-filter-side{background:rgba(0,0,30,.55)!important;border:1px solid rgba(237,255,69,.16)!important;border-radius:12px!important;padding:16px!important;position:sticky!important;top:180px!important;width:100%!important;box-sizing:border-box!important}
.kc-search-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:16px!important}
@media (min-width:1200px){.kc-search-grid{grid-template-columns:repeat(5,minmax(0,1fr))!important}}

.kc-empty{grid-column:1/-1!important;display:flex!important;align-items:center!important;gap:14px!important;padding:16px 18px!important;border:1px solid rgba(237,255,69,.16)!important;border-radius:12px!important;background:rgba(0,0,30,.45)!important;font-family:'Courier Prime',monospace!important;font-size:11px!important;color:rgba(245,245,245,.75)!important}

/* ============================================================
   MOBILE (≤768px)
   ============================================================ */
@media (max-width:768px){
  .kc-header{
    left:0!important;right:0!important;top:0!important;
    transform:none!important;width:100%!important;max-width:100vw!important;
    height:60px!important;padding:0 14px!important;
    grid-template-columns:auto minmax(0,1fr) auto!important;
    background:rgba(0,0,15,.78)!important;
  }
  .kc-hamburger{justify-self:start!important}
  .kc-header-actions{justify-self:end!important;gap:8px!important}
  .kc-brand{justify-self:center!important;min-width:0!important;max-width:100%!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;font-size:24px!important;padding:0 8px!important}
  .kc-hamburger,.kc-icon-btn{width:38px!important;height:38px!important}
  .kc-hamburger svg,.kc-icon-btn svg{width:16px!important;height:16px!important}

  .kc-tabs{
    top:auto!important;bottom:0!important;left:0!important;right:0!important;
    transform:none!important;width:100%!important;max-width:100vw!important;height:72px!important;
    clip-path:none!important;border-radius:0!important;
    background:rgba(0,0,12,.97)!important;
    border-top:1px solid rgba(237,255,69,.18)!important;border-bottom:none!important;
    box-shadow:0 -12px 30px rgba(0,0,0,.55)!important;
    padding-bottom:env(safe-area-inset-bottom,0px)!important;
    z-index:150!important;overflow:hidden!important;
  }
  .kc-tabs a{flex-direction:column!important;gap:5px!important;font-size:9px!important;letter-spacing:.08em!important;padding:0 2px!important;border-bottom:none!important;border-top:3px solid transparent!important;color:rgba(245,245,245,.65)!important;min-width:0!important}
  .kc-tabs a svg{width:20px!important;height:20px!important}
  .kc-tabs a.active{color:#edff45!important;border-top-color:#edff45!important;background:linear-gradient(180deg,rgba(237,255,69,.25),rgba(237,255,69,.04))!important;text-shadow:0 0 10px rgba(237,255,69,.5)!important}

  .kc-main{padding:80px 14px 100px!important;max-width:100%!important}
  main.kc-cari-page{padding:80px 14px 110px!important;max-width:100%!important}
  main.kc-donasi-page{padding:80px 14px 110px!important}
  .kc-footer{padding-bottom:96px!important}

  /* HERO mobile (koycash style) */
  .kc-list-hero{padding:0!important;gap:12px!important;margin-bottom:22px!important}
  .kc-list-hero-title{font-size:28px!important}
  .kc-list-hero-sub{font-size:12px!important;margin-bottom:6px!important}
  .kc-list-hero-diamond{font-size:11px!important;gap:6px!important}
  .kc-list-hero-diamond svg{width:12px!important;height:12px!important}
  .kc-list-hero-see-all{padding:7px 14px!important;font-size:11px!important}

  /* Rail mobile — 4 cards */
  .kc-rail{gap:8px!important;padding:2px 0 4px!important}
  .kc-rail .kc-card,
  .kc-list-hero-right .kc-card{
    width:104px!important;flex:0 0 104px!important;
  }
  .kc-card-media{border-radius:10px!important;aspect-ratio:3 / 4.4!important}
  .kc-card-bottom{left:6px!important;right:6px!important;bottom:6px!important;gap:2px!important}
  .kc-card-title{font-size:10px!important;line-height:1.15!important}
  .kc-card-sub{font-size:7.5px!important;margin-bottom:4px!important}
  .kc-price.kc-price-prem,.kc-price.kc-price-free{padding:3px 9px!important;font-size:7.5px!important;margin-top:3px!important}
  .kc-price.kc-price-prem svg{width:8px!important;height:8px!important}
  .kc-badge-tl{top:6px!important;left:6px!important;font-size:7px!important;padding:2px 6px!important}
  .kc-badge-new{bottom:6px!important;right:6px!important;font-size:7px!important;padding:2px 5px!important}
  .kc-plats{top:6px!important;right:6px!important;gap:3px!important}
  .kc-plat{width:16px!important;height:16px!important}
  .kc-plat img{width:9px!important;height:9px!important}
  .kc-card-meta{font-size:9px!important;margin-top:5px!important}
  .kc-card-meta svg{width:10px!important;height:10px!important}

  /* Section titles mobile */
  .kc-section{margin-bottom:26px!important}
  .kc-section-title{font-size:20px!important}
  .kc-section-sub{font-size:11px!important}
  .kc-section-icon svg{width:18px!important;height:18px!important}
  .kc-section-actions .kc-circle-btn{display:none!important}
  .kc-section-actions .kc-pill-btn{padding:6px 12px!important;font-size:11px!important}

  /* Premium banner mobile */
  .kc-prem-banner{min-height:170px!important;border-radius:14px!important}
  .kc-prem-banner-content{padding:16px}
  .kc-prem-banner-title{font-size:22px!important}
  .kc-prem-banner-meta{font-size:11px!important;margin-bottom:10px!important}
  .kc-prem-banner-btn{padding:8px 14px!important;font-size:10px!important;border-radius:6px!important}

  /* Filter tabs mobile */
  .kc-prem-tabs{margin-bottom:16px!important;gap:6px!important}
  .kc-prem-tab{padding:8px 14px!important;font-size:12px!important;border-radius:10px!important}

  /* Dense grid mobile — 3 kolom */
  .kc-dense-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
  .kc-dense-media{border-radius:10px!important}
  .kc-dense-pill-wrap{top:5px!important}
  .kc-dense-pill{padding:2px 7px!important;font-size:7.5px!important}
  .kc-dense-pill svg{width:7px!important;height:7px!important}
  .kc-dense-bottom{left:6px!important;right:6px!important;bottom:6px!important}
  .kc-dense-title{font-size:10px!important}
  .kc-dense-meta{font-size:7.5px!important}

  /* Search mobile */
  .kc-search-layout{display:flex!important;flex-direction:column!important;gap:14px!important}
  .kc-search-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
  .kc-filter-side{display:none!important}
}
`;
  document.head.appendChild(style);
})();

/* ---------- Inject PERF style ---------- */
(function injectPerfStyle() {
  if (document.getElementById('kc-perf-style')) return;
  const style = document.createElement('style');
  style.id = 'kc-perf-style';
  style.textContent = `
@media (max-width:768px){
  .kc-header,.kc-tabs,.kc-wm,.kc-price,.kc-badge-tl,.kc-badge-new,.kc-plat,
  .hermes-modal,.hermes-modal-card,.kc-search-input{
    backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  }
  .kc-header{background:rgba(0,0,15,.97)!important}
  .kc-tabs{background:rgba(0,0,12,.98)!important}
  .kc-plat img,.kc-plat-android img,.kc-plat-windows img{filter:none!important}
  .kc-card-media{box-shadow:0 3px 8px rgba(0,0,0,.4)!important}
  .kc-dense-media{box-shadow:0 3px 8px rgba(0,0,0,.4)!important}
  .kc-tabs{box-shadow:0 -6px 14px rgba(0,0,0,.4)!important}
  .kc-price{text-shadow:none!important}
  .kc-card-title{text-shadow:0 1px 3px rgba(0,0,0,.85)!important}
}
@media (max-width:768px){
  .kc-brand em,.hermes-brand em,.hermes-agegate-brand em,
  .kc-donate-hero h1 em,.kc-footer-logo em,.kc-drawer-brand em,.kc-detail-brand em{
    animation:none!important;text-shadow:0 0 10px rgba(237,255,69,.55)!important;
  }
  .hermes-label-dot{animation:none!important}
}
@media (hover: none){
  .kc-card-media,.kc-card,.kc-dense-media,.kc-dense-card,
  .kc-pill-btn,.kc-circle-btn,.kc-hamburger,.kc-icon-btn,
  .kc-price,.kc-badge-tl,.kc-plat,.kc-prem-tab,.kc-prem-banner-btn{transition:none!important}
}
.hermes-bg{background-attachment:scroll!important}
@media (max-width:768px){.hermes-bg::after{display:none!important}}
.kc-dense-card,.kc-search-grid .kc-card{content-visibility:auto;contain-intrinsic-size:auto 280px}
@media (max-width:768px){
  .kc-dense-card,.kc-search-grid .kc-card{contain-intrinsic-size:auto 165px}
  .kc-card,.kc-dense-card{contain:layout paint style}
  .kc-rail{overscroll-behavior-x:contain}
}
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
  .kc-price.kc-price-prem,.kc-dense-pill.kc-dense-pill-prem{animation:none!important}
}
`;
  document.head.appendChild(style);
})();

(function asyncDecodeImages() {
  function mark(img) { if (img && img.tagName === 'IMG' && !img.decoding) img.decoding = 'async'; }
  function scan(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.tagName === 'IMG') mark(node);
    else if (node.querySelectorAll) node.querySelectorAll('img').forEach(mark);
  }
  const mo = new MutationObserver(muts => { for (const m of muts) for (const n of m.addedNodes) scan(n); });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('img').forEach(mark);
    mo.observe(document.body, { childList: true, subtree: true });
  });
})();

/* ============================================================
   Helpers
   ============================================================ */
function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  });
  (Array.isArray(children) ? children : [children]).forEach(c => {
    if (c == null) return;
    el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  });
  return el;
}

function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

async function loadGames() {
  const res = await fetch(HYDEA.dataUrl, { cache: 'no-cache' });
  if (!res.ok) throw new Error('Failed to load games.json');
  const data = await res.json();
  return Array.isArray(data) ? data : (data.games || []);
}

function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function slugify(s) {
  return String(s || '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function gameId(g) {
  return g.slug || slugify(g.title);
}

function copyText(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => toast('Copied!'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast('Copied!');
  }
}

function toast(msg) {
  const t = h('div', {
    style: 'position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:#edff45;color:#0000f2;padding:12px 24px;font-family:Courier Prime,monospace;font-weight:700;font-size:12px;letter-spacing:0.15em;text-transform:uppercase;z-index:99999999;box-shadow:0 10px 30px rgba(0,0,0,0.5);'
  }, msg);
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2000);
}

function initAgeGate() {
  if (!document.body.classList.contains('page-detail')) return;
  if (document.getElementById('hermesAgeGate')) return;

  const gate = h('div', {
    class: 'hermes-agegate',
    id: 'hermesAgeGate',
    html: `
      <div class="hermes-agegate-inner">
        <div class="hermes-agegate-brand">
          hydea<br>last of <em>kitty</em>
        </div>
        <p class="hermes-agegate-text">
          SITUS INI MENGANDUNG KONTEN DEWASA.<br>
          KAMU HARUS BERUSIA 18+ UNTUK MELANJUTKAN.
        </p>
        <div class="hermes-agegate-btns">
          <button type="button" class="hermes-agegate-btn ok" id="hermesAgeOk"
            onclick="var g=document.getElementById('hermesAgeGate');if(g){g.classList.add('is-hidden');g.style.display='none';document.body.style.overflow='';}">OK</button>
          <button type="button" class="hermes-agegate-btn cancel" id="hermesAgeCancel"
            onclick="window.location.href='https://www.google.com/';">CANCEL</button>
        </div>
      </div>
    `
  });

  document.body.appendChild(gate);
  document.body.style.overflow = 'hidden';
}

document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t) return;
  if (t.id === 'hermesAgeOk' || (t.closest && t.closest('#hermesAgeOk'))) {
    var g = document.getElementById('hermesAgeGate');
    if (g) {
      g.classList.add('is-hidden');
      g.style.display = 'none';
      document.body.style.overflow = '';
    }
  }
  if (t.id === 'hermesAgeCancel' || (t.closest && t.closest('#hermesAgeCancel'))) {
    window.location.href = 'https://www.google.com/';
  }
}, true);

function initTopNav() {
  const nav = document.querySelector('.hermes-topnav');
  if (!nav) return;
  const current = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
  });
}

function saveRecentGame(id) {
  try {
    let recent = JSON.parse(localStorage.getItem('hydea_recent') || '[]');
    recent = recent.filter(x => x !== id);
    recent.unshift(id);
    recent = recent.slice(0, 4);
    localStorage.setItem('hydea_recent', JSON.stringify(recent));
  } catch (e) {}
}

function loadRecentCodes() {
  try { return JSON.parse(localStorage.getItem('hydea_recent') || '[]'); }
  catch (e) { return []; }
}

async function initStats() {
  const totalEl = document.getElementById('statTotal');
  const tlEl = document.getElementById('statTL');
  const freeEl = document.getElementById('statFree');
  if (!totalEl && !tlEl && !freeEl) return;

  try {
    const games = await loadGames();
    if (totalEl) totalEl.textContent = games.length;
    if (tlEl) tlEl.textContent = games.filter(g => g.tl).length;
    if (freeEl) freeEl.textContent = games.filter(g => (g.access || 'premium') === 'free').length;
  } catch (err) {
    console.error(err);
  }
}

document.addEventListener('contextmenu', function (e) {
  if (e.target.tagName === 'IMG' || (e.target.closest && e.target.closest('.hermes-image-protect'))) {
    e.preventDefault();
  }
});

document.addEventListener('dragstart', function (e) {
  if (e.target.tagName === 'IMG') e.preventDefault();
});

document.addEventListener('DOMContentLoaded', () => {
  initAgeGate();
  initTopNav();
  initStats();
});

/* ---------- Inject search page CSS (missing from v17) ---------- */
(function injectSearchStyle() {
  if (document.getElementById('kc-search-style')) return;
  var style = document.createElement('style');
  style.id = 'kc-search-style';
  style.textContent = `
/* ===== SEARCH PAGE — header ===== */
.kc-search-head{margin-bottom:28px!important}
.kc-search-eyebrow{display:inline-block!important;font-family:'Oswald',sans-serif!important;font-size:11px!important;font-weight:600!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:rgba(245,245,245,.85)!important;margin-bottom:10px!important}
.kc-search-title{font-family:'Oswald',sans-serif!important;font-style:normal!important;font-weight:700!important;font-size:32px!important;line-height:1.1!important;margin:0 0 8px!important;color:#ffffff!important;letter-spacing:.005em!important;text-shadow:0 2px 12px rgba(0,0,0,.8)!important}
.kc-search-sub{font-family:'Oswald',sans-serif!important;font-size:13px!important;font-weight:400!important;letter-spacing:.01em!important;color:rgba(245,245,245,.7)!important;margin:0 0 18px!important}

/* ===== SEARCH BAR ===== */
.kc-search-row{display:flex!important;align-items:center!important;gap:10px!important;padding:6px 6px 6px 14px!important;border:1px solid rgba(255,255,255,.18)!important;border-radius:12px!important;background:rgba(10,5,30,.85)!important;margin-bottom:14px!important;width:100%!important;box-sizing:border-box!important}
.kc-search-icon{display:inline-flex!important;align-items:center!important;justify-content:center!important;color:rgba(245,245,245,.55)!important;flex-shrink:0!important;width:20px!important;height:20px!important}
.kc-search-icon svg{width:16px!important;height:16px!important;max-width:16px!important;max-height:16px!important;display:block!important}
.kc-search-row .kc-search-input{flex:1 1 auto!important;min-width:0!important;background:transparent!important;border:none!important;padding:12px 4px!important;color:#f5f5f5!important;font-family:'Oswald',sans-serif!important;font-size:14px!important;outline:none!important}
.kc-search-row .kc-search-input::placeholder{color:rgba(245,245,245,.35)!important}
.kc-search-submit{display:inline-flex!important;align-items:center!important;gap:6px!important;padding:11px 18px!important;border-radius:8px!important;background:#edff45!important;color:#050018!important;border:1px solid #edff45!important;font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:700!important;letter-spacing:.06em!important;text-transform:uppercase!important;cursor:pointer!important;white-space:nowrap!important;flex-shrink:0!important;transition:all .2s ease!important}
.kc-search-submit:hover{background:#f2ff7a!important}
.kc-btn-arrow{font-size:13px!important}

/* ===== QUICK TAGS ===== */
.kc-quick-tags{display:flex!important;align-items:center!important;gap:10px!important;flex-wrap:wrap!important}
.kc-quick-label{font-family:'Oswald',sans-serif!important;font-size:12px!important;letter-spacing:.04em!important;color:rgba(245,245,245,.6)!important;text-transform:capitalize!important}
.kc-quick-pills{display:flex!important;flex-wrap:wrap!important;gap:6px!important}
.kc-quick-pill{padding:7px 14px!important;border-radius:10px!important;border:1px solid rgba(245,215,110,.35)!important;background:rgba(20,10,40,.55)!important;color:rgba(245,245,245,.85)!important;font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:500!important;letter-spacing:.02em!important;cursor:pointer!important;transition:all .2s ease!important}
.kc-quick-pill:hover{border-color:#f5d76e!important;color:#f5d76e!important;background:rgba(245,215,110,.08)!important}

/* Recent search — hidden desktop */
.kc-recent-search{display:none!important}

/* ===== LAYOUT ===== */
.kc-search-layout{display:grid!important;grid-template-columns:260px minmax(0,1fr)!important;gap:28px!important;align-items:start!important;width:100%!important}
.kc-filter-side{background:rgba(0,0,30,.55)!important;border:1px solid rgba(237,255,69,.16)!important;border-radius:12px!important;padding:16px!important;position:sticky!important;top:180px!important;width:100%!important;box-sizing:border-box!important}
.kc-filter-head{display:flex!important;align-items:center!important;gap:8px!important;padding-bottom:12px!important;margin-bottom:14px!important;border-bottom:1px solid rgba(237,255,69,.1)!important}
.kc-filter-icon{color:#edff45!important;font-size:12px!important}
.kc-filter-head strong{font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:600!important;letter-spacing:.08em!important;color:#f5f5f5!important;text-transform:uppercase!important;flex:1!important}
.kc-filter-toggle{display:none!important;background:transparent!important;border:1px solid rgba(237,255,69,.3)!important;border-radius:6px!important;color:#edff45!important;width:26px!important;height:26px!important;cursor:pointer!important;font-size:12px!important;align-items:center!important;justify-content:center!important}
.kc-filter-body{display:block!important}
.kc-filter-group{margin-bottom:18px!important}
.kc-filter-group:last-child{margin-bottom:0!important}
.kc-filter-label{font-family:'Oswald',sans-serif!important;font-size:10px!important;font-weight:600!important;letter-spacing:.14em!important;color:rgba(245,245,245,.55)!important;text-transform:uppercase!important;margin-bottom:10px!important;padding-bottom:6px!important;border-bottom:1px dashed rgba(237,255,69,.08)!important}
.kc-check{display:flex!important;align-items:center!important;gap:8px!important;padding:6px 0!important;font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:400!important;letter-spacing:.02em!important;color:rgba(245,245,245,.8)!important;cursor:pointer!important;user-select:none!important}
.kc-check input{display:none!important}
.kc-check-box{width:16px!important;height:16px!important;border-radius:4px!important;border:1px solid rgba(237,255,69,.35)!important;background:rgba(0,0,20,.7)!important;position:relative!important;flex-shrink:0!important;display:inline-block!important;transition:all .2s ease!important}
.kc-check input:checked + .kc-check-box{background:#edff45!important;border-color:#edff45!important}
.kc-check input:checked + .kc-check-box::after{content:"✓"!important;position:absolute!important;top:-1px!important;left:2px!important;color:#0000f2!important;font-size:11px!important;font-weight:900!important;line-height:1!important}
.kc-check:hover{color:#edff45!important}

/* ===== RESULTS ===== */
.kc-search-results{min-width:0!important;width:100%!important}
.kc-results-top{display:flex!important;justify-content:space-between!important;align-items:flex-end!important;gap:12px!important;margin-bottom:18px!important;padding-bottom:10px!important;border-bottom:1px solid rgba(237,255,69,.1)!important}
.kc-results-titles{min-width:0!important}
.kc-results-title{font-family:'Oswald',sans-serif!important;font-weight:700!important;font-size:22px!important;color:#f5f5f5!important;margin:0 0 4px!important;letter-spacing:.005em!important}
.kc-results-sub{font-family:'Oswald',sans-serif!important;font-size:12px!important;letter-spacing:.02em!important;color:rgba(245,245,245,.55)!important;margin:0!important}
.kc-results-controls{display:flex!important;gap:10px!important;align-items:center!important;flex-shrink:0!important}
.kc-filter-btn{display:none!important}
.kc-sort{padding:9px 14px!important;border-radius:8px!important;border:1px solid rgba(255,255,255,.18)!important;background:rgba(20,10,40,.7)!important;color:#f5f5f5!important;font-family:'Oswald',sans-serif!important;font-size:12px!important;cursor:pointer!important;outline:none!important}
.kc-sort:hover{border-color:#edff45!important}

/* ===== GRID ===== */
.kc-search-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:16px!important;width:100%!important}
.kc-search-grid .kc-card{width:100%!important;margin:0!important;flex:none!important;display:block!important;text-decoration:none!important;color:inherit!important}
.kc-search-grid .kc-card-media{width:100%!important;aspect-ratio:3 / 4.4!important;position:relative!important;overflow:hidden!important;border-radius:12px!important;border:1px solid rgba(245,215,110,.28)!important;background:#05052a!important}
.kc-search-grid .kc-card-media img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}
@media (min-width:1200px){
  .kc-search-grid{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:18px!important}
}

/* ===== HASHTAGS ===== */
.kc-hashtags{display:flex!important;flex-wrap:wrap!important;gap:6px!important;margin-top:30px!important;padding-top:20px!important;border-top:1px solid rgba(237,255,69,.1)!important}
.kc-hash-tag{padding:7px 12px!important;border-radius:8px!important;border:1px solid rgba(245,215,110,.3)!important;background:rgba(20,10,40,.5)!important;color:rgba(245,245,245,.75)!important;font-family:'Oswald',sans-serif!important;font-size:11px!important;font-weight:500!important;letter-spacing:.02em!important;cursor:pointer!important;transition:all .2s ease!important}
.kc-hash-tag:hover{border-color:#f5d76e!important;color:#f5d76e!important}

/* ===== MOBILE ===== */
@media (max-width:768px){
  .kc-search-eyebrow{font-size:11px!important;margin-bottom:8px!important;font-weight:600!important}
  .kc-search-title{font-size:28px!important;line-height:1.15!important}
  .kc-search-sub{font-size:13px!important;margin-bottom:14px!important}

  .kc-search-row{padding:6px 6px 6px 14px!important;gap:8px!important;flex-wrap:nowrap!important;border-radius:12px!important;background:rgba(10,5,30,.9)!important}
  .kc-search-icon{width:18px!important;height:18px!important}
  .kc-search-icon svg{width:18px!important;height:18px!important;max-width:18px!important;max-height:18px!important}
  .kc-search-row .kc-search-input{font-size:14px!important;padding:12px 2px!important}
  .kc-search-submit{width:46px!important;height:46px!important;min-width:46px!important;padding:0!important;border-radius:10px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}
  .kc-btn-txt{display:none!important}
  .kc-btn-arrow{font-size:18px!important}

  .kc-quick-tags{flex-direction:row!important;align-items:center!important;gap:8px!important;flex-wrap:nowrap!important;overflow:hidden!important}
  .kc-quick-label{flex-shrink:0!important;font-size:12px!important}
  .kc-quick-pills{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:6px!important;scrollbar-width:none!important;padding-bottom:6px!important;border-bottom:1px solid rgba(237,255,69,.12)!important}
  .kc-quick-pills::-webkit-scrollbar{display:none!important}
  .kc-quick-pill{flex-shrink:0!important;padding:8px 14px!important;font-size:12px!important;border-radius:10px!important}

  .kc-recent-search.has-items{display:block!important;margin-top:14px!important;padding-top:14px!important;border-top:1px solid rgba(237,255,69,.12)!important}
  .kc-recent-head{display:flex!important;justify-content:space-between!important;align-items:center!important;margin-bottom:10px!important}
  .kc-recent-label{font-family:'Oswald',sans-serif!important;font-size:12px!important;letter-spacing:.02em!important;color:rgba(245,245,245,.75)!important;display:flex!important;align-items:center!important;gap:6px!important}
  .kc-recent-clear{background:transparent!important;border:none!important;color:#edff45!important;font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:600!important;letter-spacing:.04em!important;cursor:pointer!important}
  .kc-recent-pills{display:flex!important;flex-wrap:wrap!important;gap:8px!important}
  .kc-recent-pill{padding:10px 16px!important;border-radius:10px!important;border:1px solid rgba(255,255,255,.18)!important;background:rgba(20,10,40,.6)!important;color:rgba(245,245,245,.85)!important;font-family:'Oswald',sans-serif!important;font-size:12px!important;cursor:pointer!important}
  .kc-recent-pill:hover{border-color:#edff45!important;color:#edff45!important}

  .kc-search-layout{display:flex!important;flex-direction:column!important;gap:14px!important}

  .kc-filter-side{display:none!important}
  .kc-filter-side.open{display:block!important;position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;z-index:180!important;max-height:78vh!important;overflow-y:auto!important;border-radius:18px 18px 0 0!important;background:rgba(0,0,15,.98)!important;border:1px solid rgba(237,255,69,.25)!important;border-bottom:none!important;box-shadow:0 -24px 60px rgba(0,0,0,.7)!important;padding:18px 18px calc(18px + env(safe-area-inset-bottom,0px))!important}
  .kc-filter-toggle{display:inline-flex!important}

  .kc-results-top{flex-direction:column-reverse!important;align-items:stretch!important;gap:12px!important;margin-bottom:14px!important;border-bottom:none!important;padding-bottom:0!important}
  .kc-results-titles{padding-bottom:10px!important;border-bottom:1px solid rgba(237,255,69,.1)!important}
  .kc-results-title{font-size:24px!important}
  .kc-results-controls{display:flex!important;gap:10px!important;align-items:center!important}
  .kc-filter-btn{display:inline-flex!important;align-items:center!important;gap:8px!important;padding:12px 16px!important;border-radius:12px!important;border:1px solid rgba(255,255,255,.18)!important;background:rgba(20,10,40,.7)!important;color:#f5f5f5!important;font-family:'Oswald',sans-serif!important;font-size:12px!important;font-weight:500!important;letter-spacing:.02em!important;cursor:pointer!important;flex-shrink:0!important}
  .kc-filter-btn svg{width:14px!important;height:14px!important}
  .kc-results-controls .kc-sort{flex:1!important;min-width:0!important;height:44px!important;font-size:13px!important;border-radius:12px!important;padding:0 14px!important}

  .kc-search-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
  .kc-search-grid .kc-card-title{font-size:10px!important}
  .kc-search-grid .kc-card-sub{font-size:7px!important}
  .kc-search-grid .kc-card-media{border-radius:10px!important}
  .kc-search-grid .kc-card-meta{font-size:8px!important}
  .kc-search-grid .kc-badge-tl{font-size:7px!important;padding:2px 5px!important}
  .kc-search-grid .kc-badge-new{font-size:7px!important;padding:1px 4px!important}
  .kc-search-grid .kc-price{padding:2px 6px!important;font-size:6.5px!important}
}
`;
  document.head.appendChild(style);
})();