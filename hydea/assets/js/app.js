/* ============================================================
   HYDEA — app.js (v14)
   + sticky download bar di detail mobile
   ============================================================ */

const HYDEA = {
  dataUrl: '/games.json',
  brand: 'hydea last of kitty',
  whatsapp: 'https://whatsapp.com/channel/0029VbEN26C1dAw9WSQqkh3o',
  youtube: 'https://youtube.com/shorts/ffDz8Ny_WS4?si=saoiK-9pvM3xG_rD',
  ageCancelRedirect: 'https://www.google.com/',
};

/* ---------- Safety: pastikan meta viewport selalu ada ---------- */
(function ensureViewport() {
  let m = document.querySelector('meta[name="viewport"]');
  if (!m) {
    m = document.createElement('meta');
    m.name = 'viewport';
    document.head.appendChild(m);
  }
  m.setAttribute('content', 'width=device-width, initial-scale=1.0');
})();

/* ---------- Inject style: header/tabs/tombol bulat (koycash) ---------- */
(function injectTopBarStyle() {
  if (document.getElementById('kc-top-style')) return;
  const style = document.createElement('style');
  style.id = 'kc-top-style';
  style.textContent = `
/* ============================================================
   SAFETY: no horizontal overflow
   ============================================================ */
html { overflow-x: hidden; }
body { max-width: 100vw; overflow-x: clip; width: 100%; }
*, *::before, *::after { box-sizing: border-box; }
img { max-width: 100%; height: auto; }
.kc-main, .kc-search-layout, .kc-search-results, .kc-section { max-width: 100%; }
.kc-card, .kc-dense-card, .kc-search-grid .kc-card, a.hermes-card-link { min-width: 0; }
.kc-dense-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
@media (min-width: 640px)  { .kc-dense-grid { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; } }
@media (min-width: 900px)  { .kc-dense-grid { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; } }
@media (min-width: 1200px) { .kc-dense-grid { grid-template-columns: repeat(6, minmax(0, 1fr)) !important; } }
.kc-dense-media, .kc-card-media, .kc-search-grid .kc-card-media { min-width: 0; max-width: 100%; }
.kc-dense-media img, .kc-card-media img, .kc-search-grid .kc-card-media img { max-width: 100%; }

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

.kc-list-hero{
  display:flex!important;gap:30px!important;padding:30px!important;
  margin-bottom:46px!important;border-radius:18px!important;
  background:linear-gradient(135deg,rgba(0,0,30,.75),rgba(0,0,15,.65))!important;
  border:1px solid rgba(237,255,69,.18)!important;
  backdrop-filter:blur(8px)!important;overflow:hidden!important;
}
.kc-list-hero-head{flex:0 0 340px!important;display:flex!important;flex-direction:column!important;min-width:0!important}
.kc-list-hero-title-row{
  display:flex!important;justify-content:space-between!important;align-items:flex-start!important;
  gap:12px!important;margin-bottom:12px!important;
}
.kc-list-hero-title{
  font-family:'Playfair Display',serif!important;font-style:italic!important;font-weight:900!important;
  font-size:44px!important;line-height:1!important;margin:0!important;color:#f5f5f5!important;
  letter-spacing:-.02em!important;text-shadow:0 2px 12px rgba(0,0,0,.8)!important;
}
.kc-list-hero-see-all{padding:11px 20px!important;font-size:11px!important;flex-shrink:0!important}
.kc-list-hero-sub{
  font-family:'Courier Prime',monospace!important;font-size:11px!important;line-height:1.7!important;
  letter-spacing:.1em!important;color:rgba(245,245,245,.65)!important;margin:0 0 12px!important;
  font-weight:700!important;text-transform:uppercase!important;
}
.kc-list-hero-pill{
  display:inline-block!important;padding:4px 12px!important;margin:0 0 14px!important;
  border:1px solid rgba(237,255,69,.4)!important;border-radius:999px!important;
  background:rgba(237,255,69,.08)!important;color:#edff45!important;
  font-family:'Courier Prime',monospace!important;font-size:10px!important;font-weight:700!important;
  letter-spacing:.1em!important;width:fit-content!important;
}
.kc-list-hero-actions{display:flex!important;align-items:center!important;gap:10px!important;margin-top:auto!important;padding-top:8px!important}
.kc-list-hero-actions .kc-circle-btn{width:34px!important;height:34px!important;font-size:16px!important}
.kc-list-hero-right{flex:1!important;min-width:0!important;display:flex!important;align-items:center!important}
.kc-list-hero-right .kc-rail{padding:4px 0!important}
.kc-list-hero-right .kc-card{width:200px!important}

.kc-section{margin-bottom:46px!important}
.kc-section-head{margin-bottom:20px!important}
.kc-section-title{font-size:30px!important}
.kc-section-sub{font-size:11px!important}
.kc-section-actions{gap:10px!important}
.kc-section-actions .kc-pill-btn{padding:10px 18px!important;font-size:11px!important}
.kc-section-actions .kc-circle-btn{width:32px!important;height:32px!important}
.kc-rail{gap:16px!important}
.kc-rail .kc-card{width:200px!important}
.kc-card-title{font-size:13px!important}
.kc-card-meta{font-size:9px!important}

.kc-premium-banner{padding:24px 28px!important;margin-bottom:46px!important;border-radius:14px!important}
.kc-premium-left strong{font-size:14px!important}
.kc-premium-left span{font-size:11px!important}
.kc-premium-link{font-size:11px!important}
.kc-footer{padding:34px 0 16px!important;margin-top:50px!important}
.kc-footer-logo{font-size:22px!important}
.kc-footer-links{gap:20px!important}
.kc-footer-links a{font-size:10px!important}

.kc-detail-top{height:72px!important;padding:0 28px!important}
.kc-detail-brand{font-size:32px!important}
.kc-back-btn,.kc-home-btn{
  height:40px!important;padding:0 18px!important;border-radius:999px!important;
  border:1px solid rgba(237,255,69,.35)!important;background:rgba(0,0,15,.85)!important;
  box-shadow:0 0 14px rgba(237,255,69,.12)!important;font-size:10px!important;
}
.kc-back-btn:hover,.kc-home-btn:hover{border-color:#edff45!important;box-shadow:0 0 20px rgba(237,255,69,.4)!important}
.kc-detail-main{padding-top:100px!important;max-width:1400px!important}

/* Sticky download bar — desktop sembunyikan */
.kc-sticky-dl{display:none!important}

.kc-search-head{margin-bottom:28px!important}
.kc-search-eyebrow{display:inline-block!important;font-family:'Courier Prime',monospace!important;font-size:9px!important;font-weight:700!important;letter-spacing:.2em!important;text-transform:uppercase!important;color:#edff45!important;margin-bottom:10px!important}
.kc-search-title{font-family:'Playfair Display',serif!important;font-style:italic!important;font-weight:900!important;font-size:32px!important;line-height:1.05!important;margin:0 0 6px!important;color:#f5f5f5!important;letter-spacing:-.02em!important;text-shadow:0 2px 12px rgba(0,0,0,.8)!important}
.kc-search-sub{font-family:'Courier Prime',monospace!important;font-size:11px!important;letter-spacing:.04em!important;color:rgba(245,245,245,.6)!important;margin:0 0 18px!important}

.kc-search-row{display:flex!important;align-items:center!important;gap:10px!important;padding:6px 6px 6px 14px!important;border:1px solid rgba(237,255,69,.3)!important;border-radius:10px!important;background:rgba(0,0,30,.75)!important;margin-bottom:14px!important;width:100%!important;box-sizing:border-box!important}
.kc-search-icon{display:inline-flex!important;align-items:center!important;justify-content:center!important;color:rgba(245,245,245,.55)!important;flex-shrink:0!important;width:20px!important;height:20px!important}
.kc-search-icon svg{width:16px!important;height:16px!important;max-width:16px!important;max-height:16px!important;display:block!important}
.kc-search-row .kc-search-input{flex:1 1 auto!important;min-width:0!important;background:transparent!important;border:none!important;padding:12px 4px!important;color:#f5f5f5!important;font-family:'Courier Prime',monospace!important;font-size:13px!important;outline:none!important}
.kc-search-row .kc-search-input::placeholder{color:rgba(245,245,245,.35)!important}
.kc-search-submit{display:inline-flex!important;align-items:center!important;gap:6px!important;padding:11px 18px!important;border-radius:6px!important;background:#edff45!important;color:#0000f2!important;border:1px solid #edff45!important;font-family:'Courier Prime',monospace!important;font-size:11px!important;font-weight:700!important;letter-spacing:.08em!important;text-transform:uppercase!important;cursor:pointer!important;white-space:nowrap!important;flex-shrink:0!important;transition:all .2s ease!important}
.kc-search-submit:hover{background:#f2ff7a!important;box-shadow:0 0 18px rgba(237,255,69,.5)!important}
.kc-btn-arrow{font-size:13px!important}

.kc-quick-tags{display:flex!important;align-items:center!important;gap:10px!important;flex-wrap:wrap!important}
.kc-quick-label{font-family:'Courier Prime',monospace!important;font-size:10px!important;letter-spacing:.08em!important;color:rgba(245,245,245,.5)!important;text-transform:uppercase!important}
.kc-quick-pills{display:flex!important;flex-wrap:wrap!important;gap:6px!important}
.kc-quick-pill{padding:6px 14px!important;border-radius:8px!important;border:1px solid rgba(245,245,245,.18)!important;background:rgba(0,0,30,.5)!important;color:rgba(245,245,245,.78)!important;font-family:'Courier Prime',monospace!important;font-size:10px!important;font-weight:700!important;letter-spacing:.06em!important;cursor:pointer!important;transition:all .2s ease!important}
.kc-quick-pill:hover{border-color:#edff45!important;color:#edff45!important;background:rgba(237,255,69,.06)!important}

.kc-recent-search{display:none!important}

.kc-search-layout{display:grid!important;grid-template-columns:260px minmax(0,1fr)!important;gap:28px!important;align-items:start!important;width:100%!important}
.kc-filter-side{background:rgba(0,0,30,.55)!important;border:1px solid rgba(237,255,69,.16)!important;border-radius:12px!important;padding:16px!important;position:sticky!important;top:180px!important;width:100%!important;box-sizing:border-box!important}
.kc-filter-head{display:flex!important;align-items:center!important;gap:8px!important;padding-bottom:12px!important;margin-bottom:14px!important;border-bottom:1px solid rgba(237,255,69,.1)!important}
.kc-filter-icon{color:#edff45!important;font-size:12px!important}
.kc-filter-head strong{font-family:'Courier Prime',monospace!important;font-size:11px!important;font-weight:700!important;letter-spacing:.08em!important;color:#f5f5f5!important;text-transform:uppercase!important;flex:1!important}
.kc-filter-toggle{display:none!important;background:transparent!important;border:1px solid rgba(237,255,69,.3)!important;border-radius:6px!important;color:#edff45!important;width:26px!important;height:26px!important;cursor:pointer!important;font-size:12px!important;align-items:center!important;justify-content:center!important}
.kc-filter-body{display:block!important}
.kc-filter-group{margin-bottom:18px!important}
.kc-filter-group:last-child{margin-bottom:0!important}
.kc-filter-label{font-family:'Courier Prime',monospace!important;font-size:9px!important;font-weight:700!important;letter-spacing:.16em!important;color:rgba(245,245,245,.5)!important;text-transform:uppercase!important;margin-bottom:10px!important;padding-bottom:6px!important;border-bottom:1px dashed rgba(237,255,69,.08)!important}
.kc-check{display:flex!important;align-items:center!important;gap:8px!important;padding:6px 0!important;font-family:'Courier Prime',monospace!important;font-size:11px!important;letter-spacing:.03em!important;color:rgba(245,245,245,.78)!important;cursor:pointer!important;user-select:none!important}
.kc-check input{display:none!important}
.kc-check-box{width:16px!important;height:16px!important;border-radius:4px!important;border:1px solid rgba(237,255,69,.35)!important;background:rgba(0,0,20,.7)!important;position:relative!important;flex-shrink:0!important;display:inline-block!important;transition:all .2s ease!important}
.kc-check input:checked + .kc-check-box{background:#edff45!important;border-color:#edff45!important;box-shadow:0 0 10px rgba(237,255,69,.5)!important}
.kc-check input:checked + .kc-check-box::after{content:"✓"!important;position:absolute!important;top:-1px!important;left:2px!important;color:#0000f2!important;font-size:11px!important;font-weight:900!important;line-height:1!important}
.kc-check:hover{color:#edff45!important}

.kc-search-results{min-width:0!important;width:100%!important}
.kc-results-top{display:flex!important;justify-content:space-between!important;align-items:flex-end!important;gap:12px!important;margin-bottom:18px!important;padding-bottom:10px!important;border-bottom:1px solid rgba(237,255,69,.1)!important}
.kc-results-titles{min-width:0!important}
.kc-results-title{font-family:'Playfair Display',serif!important;font-style:italic!important;font-weight:900!important;font-size:22px!important;color:#f5f5f5!important;margin:0 0 4px!important;letter-spacing:-.01em!important}
.kc-results-sub{font-family:'Courier Prime',monospace!important;font-size:10px!important;letter-spacing:.08em!important;color:rgba(245,245,245,.55)!important;margin:0!important}
.kc-results-controls{display:flex!important;gap:10px!important;align-items:center!important;flex-shrink:0!important}
.kc-filter-btn{display:none!important}
.kc-sort{padding:8px 12px!important;border-radius:8px!important;border:1px solid rgba(237,255,69,.25)!important;background:rgba(0,0,30,.7)!important;color:#f5f5f5!important;font-family:'Courier Prime',monospace!important;font-size:10px!important;cursor:pointer!important;outline:none!important}
.kc-sort:hover{border-color:#edff45!important}

.kc-search-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:16px!important;width:100%!important}
.kc-search-grid .kc-card{width:100%!important;margin:0!important;flex:none!important;display:block!important;text-decoration:none!important;color:inherit!important}
.kc-search-grid .kc-card-media{width:100%!important;aspect-ratio:3/4!important;position:relative!important;overflow:hidden!important;border-radius:12px!important;border:1px solid rgba(237,255,69,.22)!important;background:#05052a!important}
.kc-search-grid .kc-card-media img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}
@media (min-width:1200px){
  .kc-search-grid{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:18px!important}
}

.kc-empty{grid-column:1/-1!important;display:flex!important;align-items:center!important;gap:14px!important;padding:16px 18px!important;border:1px solid rgba(237,255,69,.16)!important;border-radius:12px!important;background:rgba(0,0,30,.45)!important;font-family:'Courier Prime',monospace!important;font-size:11px!important;color:rgba(245,245,245,.75)!important}
.kc-hashtags{display:flex!important;flex-wrap:wrap!important;gap:6px!important;margin-top:30px!important;padding-top:20px!important;border-top:1px solid rgba(237,255,69,.1)!important}
.kc-hash-tag{padding:6px 12px!important;border-radius:8px!important;border:1px solid rgba(245,245,245,.15)!important;background:rgba(0,0,30,.5)!important;color:rgba(245,245,245,.7)!important;font-family:'Courier Prime',monospace!important;font-size:10px!important;font-weight:700!important;letter-spacing:.05em!important;cursor:pointer!important;transition:all .2s ease!important}
.kc-hash-tag:hover{border-color:#edff45!important;color:#edff45!important}

/* ============================================================
   MOBILE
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
  .kc-brand{
    justify-self:center!important;
    min-width:0!important;max-width:100%!important;
    overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;
    font-size:24px!important;padding:0 8px!important;
  }
  .kc-hamburger,.kc-icon-btn{width:38px!important;height:38px!important}
  .kc-hamburger svg,.kc-icon-btn svg{width:16px!important;height:16px!important}
  .kc-header-actions .kc-icon-btn[href="/notifikasi.html"]::after{top:6px!important;right:7px!important;width:6px!important;height:6px!important}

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
  .kc-tabs a{
    flex-direction:column!important;gap:5px!important;font-size:9px!important;
    letter-spacing:.08em!important;padding:0 2px!important;
    border-bottom:none!important;border-top:3px solid transparent!important;
    color:rgba(245,245,245,.65)!important;
    min-width:0!important;
  }
  .kc-tabs a svg{width:20px!important;height:20px!important}
  .kc-tabs a.active{
    color:#edff45!important;border-top-color:#edff45!important;
    background:linear-gradient(180deg,rgba(237,255,69,.25),rgba(237,255,69,.04))!important;
    text-shadow:0 0 10px rgba(237,255,69,.5)!important;
  }

  .kc-main{padding:80px 14px 100px!important;max-width:100%!important}
  main.kc-cari-page{padding:80px 14px 110px!important;max-width:100%!important}
  main.kc-donasi-page{padding:80px 14px 110px!important}
  .kc-footer{padding-bottom:96px!important}

  .kc-list-hero{
    flex-direction:column!important;padding:12px!important;gap:10px!important;
    margin-bottom:26px!important;border-radius:12px!important;
  }
  .kc-list-hero-head{flex:none!important;width:100%!important;display:flex!important;flex-direction:column!important}
  .kc-list-hero-title-row{display:flex!important;justify-content:space-between!important;align-items:center!important;gap:8px!important;margin-bottom:4px!important}
  .kc-list-hero-title{font-size:24px!important;margin:0!important}
  .kc-list-hero-see-all{padding:6px 12px!important;font-size:9px!important}
  .kc-list-hero-sub{font-size:9px!important;margin:0 0 6px!important}
  .kc-list-hero-pill{font-size:9px!important;padding:3px 9px!important;margin:0!important}
  .kc-list-hero-actions{display:none!important}
  .kc-list-hero-right{width:100%!important}

  .kc-rail{gap:6px!important;padding:2px 0 4px!important}
  .kc-rail .kc-card,
  .kc-list-hero-right .kc-card{
    width:80px!important;
    flex:0 0 80px!important;
  }
  .kc-card-media{border-radius:8px!important}
  .kc-card-title{font-size:8px!important;line-height:1.15!important;padding:0 2px!important}
  .kc-card-meta{font-size:5.5px!important;margin-top:3px!important;gap:2px!important}
  .kc-price{font-size:5.5px!important;padding:1px 4px!important;letter-spacing:.04em!important}
  .kc-badge-tl{font-size:5px!important;padding:1px 3px!important;top:14px!important;left:3px!important;border-radius:3px!important}
  .kc-badge-new{font-size:5px!important;padding:1px 3px!important;bottom:3px!important;left:3px!important;border-radius:3px!important}
  .kc-plats{gap:2px!important;top:14px!important;right:3px!important}
  .kc-plat{width:12px!important;height:12px!important;border-width:1px!important}
  .kc-plat img{width:8px!important;height:8px!important}
  .kc-wm{font-size:4.5px!important;padding:1px 2px!important;letter-spacing:.05em!important}
  .kc-card-bottom{left:3px!important;right:3px!important;bottom:3px!important;gap:2px!important}
  .kc-card-grad{background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,20,.95) 100%)!important}

  .kc-section{margin-bottom:26px!important}
  .kc-section-title{font-size:22px!important}
  .kc-section-actions .kc-circle-btn{display:none!important}
  .kc-section-actions .kc-pill-btn{padding:6px 12px!important;font-size:9px!important}
  .kc-section-badge{display:inline-block!important;margin-left:6px!important;font-size:8px!important;padding:1px 6px!important}

  .kc-dense-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
  .kc-dense-media .kc-wm{font-size:5px!important;padding:1px 2px!important}
  .kc-dense-media .kc-badge-tl{font-size:5px!important;top:12px!important;left:3px!important;padding:1px 3px!important}
  .kc-dense-media .kc-badge-new{font-size:5px!important;bottom:2px!important;left:3px!important;padding:1px 3px!important}
  .kc-dense-media .kc-plats{top:12px!important;right:3px!important;gap:2px!important}
  .kc-dense-media .kc-plat{width:11px!important;height:11px!important}
  .kc-dense-media .kc-plat img{width:7px!important;height:7px!important}
  .kc-dense-title{font-size:8px!important;left:3px!important;right:3px!important;bottom:3px!important}
  .kc-dense-below{margin-top:4px!important}
  .kc-dense-pill{font-size:5.5px!important;padding:1px 5px!important}
  .kc-dense-meta{font-size:6px!important}

  .kc-detail-top{
    left:0!important;right:0!important;transform:none!important;
    height:54px!important;padding:0 12px!important;
  }
  .kc-detail-brand{
    font-size:18px!important;min-width:0!important;
    overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;
  }
  .kc-back-btn,.kc-home-btn{height:34px!important;padding:0 10px!important;font-size:9px!important}

  /* Detail mobile — padding bottom lebih besar untuk sticky download */
  .kc-detail-main{padding-top:72px!important;padding-bottom:110px!important}
  .kc-detail-footer{padding-bottom:130px!important}

  /* ===== Sticky Download Bar (mobile) ===== */
  .kc-sticky-dl{
    display:flex!important;
    position:fixed!important;
    bottom:0!important;left:0!important;right:0!important;
    z-index:140!important;
    padding:12px 14px calc(12px + env(safe-area-inset-bottom,0px))!important;
    background:rgba(0,0,12,.98)!important;
    border-top:1px solid rgba(237,255,69,.28)!important;
    box-shadow:0 -14px 34px rgba(0,0,0,.65)!important;
    align-items:center!important;
    gap:12px!important;
    backdrop-filter:blur(12px)!important;
    -webkit-backdrop-filter:blur(12px)!important;
  }
  .kc-sticky-info{flex-shrink:0!important;min-width:60px!important}
  .kc-sticky-label{
    font-family:'Courier Prime',monospace!important;
    font-size:7px!important;letter-spacing:.14em!important;
    text-transform:uppercase!important;
    color:rgba(245,245,245,.55)!important;
    font-weight:700!important;margin-bottom:3px!important;line-height:1!important;
  }
  .kc-sticky-ver{
    font-family:'Oswald',sans-serif!important;
    font-size:13px!important;font-weight:700!important;
    color:var(--white)!important;letter-spacing:.04em!important;
    line-height:1!important;
  }
  .kc-sticky-btn{
    flex:1!important;min-width:0!important;
    display:inline-flex!important;align-items:center!important;
    justify-content:flex-start!important;gap:8px!important;
    padding:13px 16px!important;
    border-radius:10px!important;
    background:var(--neon)!important;
    color:var(--bg-blue)!important;
    font-family:'Courier Prime',monospace!important;
    font-size:12px!important;font-weight:700!important;
    letter-spacing:.08em!important;text-transform:uppercase!important;
    text-decoration:none!important;
    border:2px solid var(--neon)!important;
    box-shadow:0 8px 22px rgba(237,255,69,.38)!important;
    transition:all .2s ease!important;
  }
  .kc-sticky-btn:active{background:#f2ff7a!important}
  .kc-sticky-ic{font-size:15px!important;line-height:1!important}
  .kc-sticky-arrow{margin-left:auto!important;font-size:16px!important;line-height:1!important}

  /* Search mobile */
  .kc-search-eyebrow{font-size:8px!important;margin-bottom:8px!important}
  .kc-search-title{font-size:26px!important}
  .kc-search-sub{font-size:10px!important;margin-bottom:14px!important}

  .kc-search-row{padding:6px 6px 6px 14px!important;gap:8px!important;flex-wrap:nowrap!important;border-radius:12px!important;background:rgba(0,0,20,.9)!important}
  .kc-search-icon{width:18px!important;height:18px!important}
  .kc-search-icon svg{width:18px!important;height:18px!important;max-width:18px!important;max-height:18px!important}
  .kc-search-row .kc-search-input{font-size:13px!important;padding:12px 2px!important}
  .kc-search-submit{width:46px!important;height:46px!important;min-width:46px!important;padding:0!important;border-radius:10px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}
  .kc-btn-txt{display:none!important}
  .kc-btn-arrow{font-size:18px!important}

  .kc-quick-tags{flex-direction:row!important;align-items:center!important;gap:8px!important;flex-wrap:nowrap!important;overflow:hidden!important}
  .kc-quick-label{flex-shrink:0!important;font-size:10px!important}
  .kc-quick-pills{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:6px!important;scrollbar-width:none!important;padding-bottom:6px!important;border-bottom:1px solid rgba(237,255,69,.12)!important}
  .kc-quick-pills::-webkit-scrollbar{display:none!important}
  .kc-quick-pill{flex-shrink:0!important;padding:10px 16px!important;font-size:11px!important;border-radius:10px!important}

  .kc-recent-search.has-items{display:block!important;margin-top:14px!important;padding-top:14px!important;border-top:1px solid rgba(237,255,69,.12)!important}
  .kc-recent-head{display:flex!important;justify-content:space-between!important;align-items:center!important;margin-bottom:10px!important}
  .kc-recent-label{font-family:'Courier Prime',monospace!important;font-size:11px!important;letter-spacing:.04em!important;color:rgba(245,245,245,.7)!important}
  .kc-recent-clear{background:transparent!important;border:none!important;color:#edff45!important;font-family:'Courier Prime',monospace!important;font-size:11px!important;font-weight:700!important;letter-spacing:.06em!important;cursor:pointer!important}
  .kc-recent-pills{display:flex!important;flex-wrap:wrap!important;gap:8px!important}
  .kc-recent-pill{padding:11px 16px!important;border-radius:10px!important;border:1px solid rgba(245,245,245,.18)!important;background:rgba(0,0,30,.6)!important;color:rgba(245,245,245,.85)!important;font-family:'Courier Prime',monospace!important;font-size:11px!important;cursor:pointer!important}
  .kc-recent-pill:hover{border-color:#edff45!important;color:#edff45!important}

  .kc-search-layout{display:flex!important;flex-direction:column!important;gap:14px!important}

  .kc-filter-side{display:none!important}
  .kc-filter-side.open{
    display:block!important;
    position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;
    z-index:180!important;max-height:78vh!important;overflow-y:auto!important;
    border-radius:18px 18px 0 0!important;
    background:rgba(0,0,15,.98)!important;
    border:1px solid rgba(237,255,69,.25)!important;border-bottom:none!important;
    box-shadow:0 -24px 60px rgba(0,0,0,.7)!important;
    padding:18px 18px calc(18px + env(safe-area-inset-bottom,0px))!important;
  }
  .kc-filter-toggle{display:inline-flex!important}

  .kc-results-top{flex-direction:column-reverse!important;align-items:stretch!important;gap:12px!important;margin-bottom:14px!important;border-bottom:none!important;padding-bottom:0!important}
  .kc-results-titles{padding-bottom:10px!important;border-bottom:1px solid rgba(237,255,69,.1)!important}
  .kc-results-title{font-size:24px!important}
  .kc-results-controls{display:flex!important;gap:10px!important;align-items:center!important}
  .kc-filter-btn{display:inline-flex!important;align-items:center!important;gap:8px!important;padding:12px 16px!important;border-radius:12px!important;border:1px solid rgba(237,255,69,.3)!important;background:rgba(0,0,30,.7)!important;color:#f5f5f5!important;font-family:'Courier Prime',monospace!important;font-size:11px!important;font-weight:700!important;letter-spacing:.06em!important;cursor:pointer!important;flex-shrink:0!important}
  .kc-filter-btn svg{width:14px!important;height:14px!important}
  .kc-results-controls .kc-sort{flex:1!important;min-width:0!important;height:46px!important;font-size:12px!important;border-radius:12px!important;padding:0 14px!important}

  .kc-search-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
  .kc-search-grid .kc-card-title{font-size:10px!important}
  .kc-search-grid .kc-card-meta{font-size:7px!important}
  .kc-search-grid .kc-card-media{border-radius:10px!important}
}

@media (max-width:400px){
  .kc-brand{font-size:20px!important;padding:0 4px!important}
  .kc-hamburger,.kc-icon-btn{width:34px!important;height:34px!important}
  .kc-header-actions{gap:6px!important}
  .kc-tabs a{font-size:8px!important}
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
  .kc-header,.kc-tabs,.kc-list-hero,.kc-wm,.kc-price,.kc-price-prem,.kc-price-free,
  .kc-badge-tl,.kc-badge-new,.kc-plat,.kc-filter-side,.kc-search-row,.kc-quick-pill,
  .kc-recent-pill,.hermes-modal,.hermes-modal-card,.kc-side-btn,.kc-dl-card,.kc-dl-btn,
  .kc-guide-nav,.kc-guide-panel,.kc-acc-item,.kc-empty,.kc-search-input{
    backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  }
  .kc-header{background:rgba(0,0,15,.97)!important}
  .kc-tabs{background:rgba(0,0,12,.98)!important}
  .kc-list-hero{background:rgba(0,0,15,.9)!important}
  .kc-wm{background:rgba(0,0,20,.8)!important}
  .kc-price-prem,.kc-price-free{background:rgba(0,0,20,.85)!important}
  .kc-badge-tl{background:#edff45!important}
  .kc-plat{background:rgba(0,0,15,.95)!important}
}
@media (max-width:768px){
  .kc-plat img,.kc-plat-android img,.kc-plat-windows img,
  .kc-stat-plat img,.kc-info-plat img,
  .kc-stat-plat.kc-plat-android img,.kc-stat-plat.kc-plat-windows img,
  .kc-info-plat.kc-plat-android img,.kc-info-plat.kc-plat-windows img{filter:none!important}
}
@media (max-width:768px){
  .kc-card-media{box-shadow:0 2px 6px rgba(0,0,0,.35)!important}
  .kc-dense-media{box-shadow:none!important}
  .kc-tabs{box-shadow:0 -6px 14px rgba(0,0,0,.4)!important}
  .kc-price{text-shadow:none!important}
  .kc-card-title{text-shadow:0 1px 3px rgba(0,0,0,.85)!important}
}
@media (max-width:768px){
  .kc-brand em,.hermes-brand em,.hermes-agegate-brand em,
  .kc-donate-hero h1 em,.kc-footer-logo em,.kc-drawer-brand em,.kc-detail-brand em{
    animation:none!important;text-shadow:0 0 10px rgba(237,255,69,.55)!important;
  }
  .kc-mascot,.kc-list-hero-mascot svg,.kc-donate-side svg{animation:none!important}
  .hermes-label-dot{animation:none!important}
}
@media (hover: none){
  .kc-card-media,.kc-card,a.hermes-card-link .hermes-image-protect,.kc-dense-media,.kc-dense-card,
  .kc-pill-btn,.kc-circle-btn,.kc-hamburger,.kc-icon-btn,.kc-quick-pill,.kc-hash-tag,
  .kc-price,.kc-badge-tl,.kc-plat{transition:none!important}
}
.hermes-bg{background-attachment:scroll!important}
@media (max-width:768px){ .hermes-bg::after{display:none!important} }
.kc-dense-card,.kc-search-grid .kc-card{content-visibility:auto;contain-intrinsic-size:auto 280px}
@media (max-width:768px){
  .kc-dense-card,.kc-search-grid .kc-card{contain-intrinsic-size:auto 165px}
  .kc-card,.kc-dense-card{contain:layout paint style}
  .kc-rail{overscroll-behavior-x:contain}
}
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}
`;
  document.head.appendChild(style);
})();

/* ---------- Async decoding images ---------- */
(function asyncDecodeImages() {
  function mark(img) {
    if (img && img.tagName === 'IMG' && !img.decoding) img.decoding = 'async';
  }
  function scan(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.tagName === 'IMG') mark(node);
    else if (node.querySelectorAll) node.querySelectorAll('img').forEach(mark);
  }
  const mo = new MutationObserver(muts => {
    for (const m of muts) for (const n of m.addedNodes) scan(n);
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('img').forEach(mark);
    mo.observe(document.body, { childList: true, subtree: true });
  });
})();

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
  try {
    return JSON.parse(localStorage.getItem('hydea_recent') || '[]');
  } catch (e) {
    return [];
  }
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