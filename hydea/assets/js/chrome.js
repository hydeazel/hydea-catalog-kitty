.kc-hero-big {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  min-height: 360px;
  margin-bottom: 30px;
  background-size: cover;
  background-position: center;
  border: 1px solid rgba(237,255,69,0.25);
  display: flex;
  align-items: flex-end;
}
.kc-hero-big-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(90deg, rgba(0,0,20,0.95) 0%, rgba(0,0,20,0.7) 45%, rgba(0,0,20,0.2) 100%);
}
.kc-hero-big-content {
  position: relative;
  z-index: 2;
  padding: 26px;
  max-width: 620px;
}
.kc-hero-big-label { ... neon pill ... }
.kc-hero-big-title { font-family Playfair italic 900, font-size 42px; }
.kc-hero-big-meta { Courier 10px neon uppercase; }
.kc-hero-big-actions { display flex gap 10px; margin: 14px 0; }
.kc-hero-btn-primary { background neon; color bg-blue; padding 10px 20px; font-weight bold; }
.kc-hero-btn-outline { border 1px solid neon; color neon; ... }
.kc-hero-big-tags { display flex gap 6px; flex-wrap; }
.kc-hero-tag { font-size 9px; padding 3px 10px; border 1px solid rgba; border-radius 999px; }
