import{r as h,j as w}from"./vendor-react-DqIFySmy.js";/*! Invitely — in-vitely.com | Copyright (c) 2026 Yusuf Bilge Özpolat, Ceren Ünlü. Tüm hakları saklıdır / All rights reserved. Bu dosyanın kopyalanması, değiştirilerek veya marka adı değiştirilerek yeniden yayınlanması yasaktır. Unauthorised copying or redeployment is prohibited. destek@in-vitely.com */const D=`\uFEFF<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title data-field="childJourneyTitleWithIcon">Can'ın İlk Yolculuğu ✈️</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Sans:wght@200;300;400&family=Special+Elite&display=swap" rel="stylesheet">
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
:root{
  --paper:#F2EDE4;
  --paper2:#E8E0D4;
  --paper3:#DDD4C4;
  --ink:#2C2416;
  --ink2:#4A3C28;
  --stamp:#8B4513;
  --stamp2:#A0522D;
  --red-stamp:#C0392B;
  --gold:#C9A96E;
  --gold2:#B5813A;
  --sage:#7A9E7E;
  --muted:#8A7460;
  --border:rgba(44,36,22,.15);
}
html{overflow-x:hidden;-webkit-text-size-adjust:100%;scroll-behavior:smooth}
html.intro-active{overflow:hidden}
body{
  background:var(--paper);color:var(--ink);
  font-family:'DM Sans',sans-serif;
  max-width:430px;margin:0 auto;
  overflow-x:hidden;
}


/* ══════════════════════════════════════
   INTRO SCREEN
══════════════════════════════════════ */
#intro{
  position:fixed;inset:0;z-index:9999;
  background:var(--ink2);
  display:flex;flex-direction:column;
  align-items:center;justify-content:center;
  overflow:hidden;
  cursor:pointer;
}
/* Köşe dekor çizgileri */
#intro::before,#intro::after{
  content:'';position:absolute;
  width:80px;height:80px;
  border-color:rgba(201,169,110,.4);border-style:solid;
}
#intro::before{top:20px;left:20px;border-width:2px 0 0 2px}
#intro::after{bottom:20px;right:20px;border-width:0 2px 2px 0}

/* Harita ızgara dokusu */
.intro-grid{
  position:absolute;inset:0;
  background-image:
    repeating-linear-gradient(0deg,transparent,transparent 28px,rgba(242,237,228,.04) 28px,rgba(242,237,228,.04) 29px),
    repeating-linear-gradient(90deg,transparent,transparent 28px,rgba(242,237,228,.04) 28px,rgba(242,237,228,.04) 29px);
  pointer-events:none;
}

/* Pasaport kitabı */

/* ── PASAPORT AÇILMA ── */
.intro-passport{
  cursor:pointer;
  transform-style:preserve-3d;
  perspective:600px;
  transition:transform .1s;
}
.intro-passport:active{transform:scale(.97)}

/* Kapak — sağa döner */
.pp-cover{
  position:absolute;inset:0;
  background:var(--ink);
  border-radius:4px 12px 12px 4px;
  transform-origin:left center;
  transform-style:preserve-3d;
  backface-visibility:hidden;
  transition:transform .7s cubic-bezier(.4,0,.2,1);
  z-index:3;
}
.pp-cover::before{
  content:'';position:absolute;left:0;top:0;bottom:0;width:12px;
  background:linear-gradient(90deg,rgba(201,169,110,.8),rgba(201,169,110,.2));
  border-radius:4px 0 0 4px;
}

/* İç sayfalar — kapak döndükçe ortaya çıkar */
.pp-inner{
  position:absolute;inset:2px;
  background:var(--paper);
  border-radius:2px 10px 10px 2px;
  display:flex;flex-direction:column;
  align-items:center;justify-content:center;
  gap:6px;padding:12px;
  z-index:1;overflow:hidden;
}
.pp-inner-line{
  height:1px;background:rgba(44,36,22,.1);
  width:100%;border-radius:1px;
}
.pp-inner-photo{
  width:44px;height:56px;
  background:var(--paper2);border:1px solid var(--border);
  overflow:hidden;flex-shrink:0;
}
.pp-inner-photo img{
  width:100%;height:100%;object-fit:cover;
  filter:sepia(.3);
}
.pp-inner-name{
  font-family:'Special Elite',monospace;font-size:8px;
  letter-spacing:1px;color:var(--muted);text-align:center;
  line-height:1.8;text-transform:uppercase;
}
.pp-inner-stamp{
  position:absolute;bottom:12px;right:8px;
  font-family:'Special Elite',monospace;font-size:8px;letter-spacing:1px;
  color:var(--red-stamp);border:1.5px solid var(--red-stamp);
  padding:2px 5px;transform:rotate(-12deg);opacity:.8;
}

/* Açık durum */
.intro-passport.open .pp-cover{
  transform:rotateY(-170deg);
}

/* Kapak dönerken içeride de bir şey görünsün */
.pp-cover-back{
  position:absolute;inset:0;
  background:var(--ink2);
  border-radius:4px 12px 12px 4px;
  backface-visibility:hidden;
  transform:rotateY(180deg);
  display:flex;align-items:center;justify-content:center;
}
.pp-cover-back span{
  font-family:'Special Elite',monospace;font-size:8px;
  letter-spacing:2px;color:rgba(242,237,228,.3);
  transform:rotate(180deg);text-transform:uppercase;
}

/* Pasaport açılınca intro alt metni değişir */
.intro-tap.tap2{
  animation:fadeUp .5s both;
}

.intro-passport{
  width:min(160px,45vw);height:min(220px,60vw);
  position:relative;
  box-shadow:
    -4px 0 0 rgba(201,169,110,.6),
    8px 8px 40px rgba(0,0,0,.5),
    0 0 0 1px rgba(201,169,110,.2);
  margin-bottom:32px;
  animation:passportAppear 1s .3s cubic-bezier(.34,1.2,.64,1) both;
}
@keyframes passportAppear{
  from{opacity:0;transform:translateY(40px) rotateY(-20deg) scale(.8)}
  to{opacity:1;transform:translateY(0) rotateY(0) scale(1)}
}
/* Sol cilt çizgisi */
.intro-passport::before{
  content:'';position:absolute;left:0;top:0;bottom:0;width:12px;
  background:linear-gradient(90deg,rgba(201,169,110,.8),rgba(201,169,110,.2));
  border-radius:4px 0 0 4px;
}
/* Pasaport kapak içeriği */
.intro-passport::after{
  content:'T.C.\\PASAPORT';
  position:absolute;bottom:20px;left:0;right:0;
  text-align:center;
  font-family:'Special Elite',monospace;
  font-size:9px;letter-spacing:3px;
  color:rgba(201,169,110,.6);
  text-transform:uppercase;
  line-height:1.8;
}
.pp-emblem{
  position:absolute;top:32px;left:0;right:0;
  text-align:center;font-size:32px;
  animation:emblemGlow 2s ease-in-out infinite;
}
@keyframes emblemGlow{
  0%,100%{filter:drop-shadow(0 0 4px rgba(201,169,110,.3))}
  50%{filter:drop-shadow(0 0 12px rgba(201,169,110,.8))}
}
.pp-lines{
  position:absolute;top:80px;left:20px;right:20px;
  display:flex;flex-direction:column;gap:8px;
}
.pp-line{height:1px;background:rgba(201,169,110,.2);border-radius:1px}
.pp-line:nth-child(1){width:70%}
.pp-line:nth-child(2){width:90%}
.pp-line:nth-child(3){width:60%}
.pp-photo-box{
  position:absolute;bottom:48px;right:16px;
  width:44px;height:56px;
  background:rgba(201,169,110,.08);
  border:1px solid rgba(201,169,110,.25);
}

/* Metin */
.intro-top-label{
  font-family:'Special Elite',monospace;font-size:9px;letter-spacing:6px;
  color:rgba(242,237,228,.35);text-transform:uppercase;margin-bottom:8px;
  animation:fadeUp .8s .8s both;
}
.intro-title{
  font-family:'Playfair Display',serif;font-weight:700;
  font-size:clamp(36px,10vw,52px);
  color:var(--paper);line-height:.9;letter-spacing:-1px;
  text-align:center;
  animation:fadeUp .9s 1s both;
}
.intro-title em{
  display:block;font-style:italic;font-weight:400;
  color:var(--gold);font-size:.65em;letter-spacing:2px;margin-top:6px;
}
.intro-subtitle{
  font-family:'Special Elite',monospace;font-size:10px;letter-spacing:3px;
  color:rgba(242,237,228,.4);text-transform:uppercase;margin-top:16px;
  animation:fadeUp .8s 1.2s both;
}

/* Tap hint */
.intro-tap{
  position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 32px);
  display:flex;flex-direction:column;align-items:center;gap:8px;
  animation:fadeUp .8s 1.8s both;
}
.intro-tap-txt{
  font-family:'Special Elite',monospace;font-size:9px;letter-spacing:4px;
  text-transform:uppercase;color:rgba(242,237,228,.45);
}
.intro-tap-plane{
  font-size:22px;
  animation:tapPlane 1.5s 2s ease-in-out infinite;
}
@keyframes tapPlane{
  0%,100%{transform:translateX(0) rotate(0deg)}
  50%{transform:translateX(8px) rotate(8deg)}
}

/* Köşe damgalar */
.intro-stamp-tl{
  position:absolute;top:52px;left:28px;
  font-family:'Special Elite',monospace;font-size:7px;letter-spacing:1px;
  color:rgba(192,57,43,.5);border:1.5px solid rgba(192,57,43,.3);
  padding:3px 7px;transform:rotate(-12deg);
}
.intro-stamp-br{
  position:absolute;bottom:100px;right:24px;
  font-family:'Special Elite',monospace;font-size:7px;letter-spacing:1px;
  color:rgba(201,169,110,.4);border:1.5px solid rgba(201,169,110,.25);
  padding:3px 7px;transform:rotate(8deg);
}

/* Çıkış animasyonu */
#intro.leaving{
  animation:introLeave .7s cubic-bezier(.7,0,1,1) forwards;
}
@keyframes introLeave{
  0%{opacity:1;transform:scale(1)}
  30%{transform:scale(1.04)}
  100%{opacity:0;transform:scale(.92) translateY(-20px)}
}

/* Uçak intro'dan çıkış izi */
.intro-exit-plane{
  position:fixed;z-index:10000;font-size:32px;pointer-events:none;
  animation:exitPlaneFly .9s cubic-bezier(.4,0,.2,1) forwards;
}
@keyframes exitPlaneFly{
  0%{left:50%;top:50%;transform:translate(-50%,-50%) rotate(0deg);opacity:1}
  100%{left:110%;top:-10%;transform:translate(0,0) rotate(-25deg);opacity:0}
}

@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}

/* ── MAP TEXTURE OVERLAY ── */
body::before{
  content:'';position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:
    repeating-linear-gradient(0deg,transparent,transparent 40px,rgba(44,36,22,.03) 40px,rgba(44,36,22,.03) 41px),
    repeating-linear-gradient(90deg,transparent,transparent 40px,rgba(44,36,22,.03) 40px,rgba(44,36,22,.03) 41px);
}

/* ── PROGRESS LINE ── */
.pbar{position:fixed;top:0;left:0;height:3px;width:0%;z-index:999;
  background:repeating-linear-gradient(90deg,var(--stamp) 0px,var(--stamp) 8px,transparent 8px,transparent 12px);
  transition:width .2s}

/* ── NAV ── */
.nav{
  position:fixed;bottom:calc(16px + env(safe-area-inset-bottom));
  left:50%;transform:translateX(-50%);z-index:900;
  background:rgba(44,36,22,.88);backdrop-filter:blur(12px);
  border:1px solid rgba(201,169,110,.3);border-radius:4px;
  padding:8px 16px;display:flex;gap:8px;align-items:center;
}
.nd{width:7px;height:7px;border-radius:50%;background:rgba(201,169,110,.25);
  border:none;cursor:pointer;transition:.3s;padding:0;position:relative}
.nd::after{content:'';position:absolute;inset:-10px;border-radius:50%}
.nd.on{background:var(--gold);transform:scale(1.4)}

/* ── REVEAL ── */
.rv{opacity:0;transform:translateY(24px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1)}
.rv.in{opacity:1;transform:none}
.rv.d1{transition-delay:.1s}.rv.d2{transition-delay:.2s}.rv.d3{transition-delay:.3s}
.rv.d4{transition-delay:.4s}.rv.d5{transition-delay:.5s}

section{width:100%;display:flex;flex-direction:column;align-items:center;position:relative;overflow:hidden}

/* ── STAMP decoration ── */
.stamp{
  display:inline-flex;flex-direction:column;align-items:center;justify-content:center;
  border:3px solid currentColor;padding:6px 10px;
  font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;
  position:relative;
}
.stamp::before{
  content:'';position:absolute;inset:2px;border:1px dashed currentColor;opacity:.5;
}
.stamp-red{color:var(--red-stamp);transform:rotate(-12deg)}
.stamp-brown{color:var(--stamp);transform:rotate(8deg)}

/* ══════════════════════════════════
   1. KAPAK — PASAPORT
══════════════════════════════════ */
#cover{
  min-height:100svh;background:var(--paper);padding:0;
  justify-content:flex-start;
}

/* Pasaport kapağı dokusu */
#cover::before{
  content:'';position:absolute;inset:0;
  background:
    radial-gradient(ellipse 120% 80% at 50% 0%, rgba(44,36,22,.08) 0%, transparent 60%),
    radial-gradient(ellipse 80% 60% at 80% 80%, rgba(139,69,19,.06) 0%, transparent 50%);
  pointer-events:none;z-index:0;
}

/* Pasaport üst şerit */
.cover-top-band{
  width:100%;background:var(--ink2);
  padding:calc(env(safe-area-inset-top,0px) + 16px) 24px 14px;
  display:flex;justify-content:space-between;align-items:center;
  position:relative;z-index:2;
}
.ctb-country{font-family:'Special Elite',monospace;font-size:9px;letter-spacing:4px;
  color:rgba(242,237,228,.6);text-transform:uppercase}
.ctb-crescent{font-size:20px;color:rgba(201,169,110,.8)}

/* Ana içerik */
.cover-body{
  position:relative;z-index:2;width:100%;padding:32px 24px 100px;
  display:flex;flex-direction:column;align-items:center;
}

/* Pasaport tipi rozet */
.passport-type{
  font-family:'Special Elite',monospace;font-size:10px;letter-spacing:5px;
  color:var(--muted);text-transform:uppercase;margin-bottom:8px;
  animation:fadeUp .8s .2s both;
}
/* Büyük serif başlık */
.cover-headline{
  font-family:'Playfair Display',serif;font-weight:700;
  font-size:clamp(42px,11vw,64px);color:var(--ink);
  line-height:.9;letter-spacing:-1px;text-align:center;
  animation:fadeUp .9s .4s both;
}
.cover-headline span{display:block;font-style:italic;font-weight:400;
  font-size:.55em;color:var(--stamp2);letter-spacing:2px;margin-top:6px}
.cover-subtitle{
  font-size:13px;font-weight:300;color:var(--muted);text-align:center;
  margin:16px 0 24px;line-height:1.6;
  animation:fadeUp .8s .6s both;
}

/* Polaroid fotoğraf — çerçeveli */
.cover-photo-frame{
  background:white;padding:12px 12px 44px;
  box-shadow:0 8px 32px rgba(44,36,22,.2), 4px 4px 0 rgba(44,36,22,.08);
  transform:rotate(-2deg);
  position:relative;width:min(220px,72vw);
  animation:fadeUp .9s .7s both;
  cursor:default;transition:transform .3s;
}
.cover-photo-frame:active{transform:rotate(0deg) scale(1.02)}
.cover-photo-img{width:100%;height:min(240px,55vw);overflow:hidden;background:var(--paper2);position:relative}
.cover-photo-img img{width:100%;height:100%;object-fit:cover;display:block;filter:sepia(.2) contrast(1.05)}
.cover-photo-img .ph-tap{
  position:absolute;inset:0;background:rgba(44,36,22,.45);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;
  opacity:0;transition:.2s;
}
.cover-photo-frame:active .ph-tap{opacity:1}
.cover-photo-img input[type=file]{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;font-size:0}
.cover-photo-label{
  position:absolute;bottom:8px;left:0;right:0;text-align:center;
  font-family:'Special Elite',monospace;font-size:11px;color:var(--muted);letter-spacing:1px;
}

/* Stamp overlay on photo */
.photo-stamp-1{position:absolute;top:-12px;right:-18px;z-index:3;
  color:var(--red-stamp);transform:rotate(15deg);font-size:8px;font-family:'Special Elite',monospace;
  border:2px solid var(--red-stamp);padding:4px 8px;opacity:.8}
.photo-stamp-2{position:absolute;bottom:-8px;left:-14px;z-index:3;
  color:var(--stamp);transform:rotate(-8deg);font-size:8px;font-family:'Special Elite',monospace;
  border:2px solid var(--stamp);padding:4px 8px;opacity:.75}

/* Dekor stamp bölgesi */
.cover-stamps{
  display:flex;gap:24px;align-items:center;margin-top:28px;
  animation:fadeUp .8s 1s both;
}
.deco-plane{font-size:24px;animation:planeFly 4s ease-in-out infinite}
@keyframes planeFly{
  0%,100%{transform:translateX(0) rotate(0deg)}
  50%{transform:translateX(8px) rotate(5deg)}
}

/* MRZ satırı (pasaport alt şerit) */
.mrz{
  position:absolute;bottom:60px;left:0;right:0;
  background:var(--paper3);padding:10px 24px;
  border-top:1px dashed var(--border);border-bottom:1px dashed var(--border);
  font-family:'Special Elite',monospace;font-size:8px;letter-spacing:2px;
  color:rgba(44,36,22,.35);text-align:center;line-height:1.8;
  animation:fadeUp .8s 1.2s both;overflow:hidden;
}

/* Scroll cue */
.scroll-cue{
  position:absolute;bottom:16px;left:50%;transform:translateX(-50%);
  display:flex;flex-direction:column;align-items:center;gap:6px;
  animation:fadeUp 1s 1.8s both;z-index:2;
}
.sc-txt{font-family:'Special Elite',monospace;font-size:8px;letter-spacing:3px;
  text-transform:uppercase;color:rgba(44,36,22,.35)}
.sc-arr{font-size:16px;color:var(--stamp2);animation:arrBounce 2s 2s infinite}
@keyframes arrBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}

/* ══════════════════════════════════
   2. DAVET MESAJI — BOARDING PASS
══════════════════════════════════ */
#invite{
  background:var(--paper);padding:72px 24px 80px;min-height:100svh;justify-content:center;
}
/* Perforated divider SVG */
.boarding-pass{
  width:100%;background:white;border-radius:4px;
  box-shadow:0 4px 24px rgba(44,36,22,.12);
  overflow:hidden;position:relative;
}
.bp-top{background:var(--ink2);padding:20px 24px;position:relative;overflow:hidden}
.bp-top::after{
  content:'✈ ✈ ✈ ✈ ✈ ✈ ✈ ✈ ✈ ✈ ✈ ✈';
  position:absolute;bottom:-2px;left:0;right:0;
  font-size:10px;color:rgba(255,255,255,.08);letter-spacing:8px;
  white-space:nowrap;overflow:hidden;
}
.bp-airline{font-family:'Special Elite',monospace;font-size:9px;letter-spacing:5px;
  color:rgba(242,237,228,.5);text-transform:uppercase;margin-bottom:8px}
.bp-flight{font-family:'Playfair Display',serif;font-weight:700;font-size:28px;
  color:white;line-height:1}
.bp-flight span{font-style:italic;font-weight:400;font-size:.7em;color:var(--gold)}
.bp-route{display:flex;align-items:center;gap:12px;margin-top:12px}
.bp-city{font-family:'Special Elite',monospace;font-size:18px;color:rgba(242,237,228,.9)}
.bp-city small{display:block;font-size:8px;letter-spacing:2px;color:rgba(242,237,228,.4);margin-top:2px}
.bp-plane{font-size:18px;flex:1;text-align:center;animation:planeFly 3s infinite}
/* Perforation */
.bp-perf{
  display:flex;align-items:center;margin:0 -1px;
  border-top:2px dashed var(--paper2);
}
.bp-perf-cut{width:20px;height:20px;border-radius:50%;background:var(--paper);flex-shrink:0;margin:-10px -1px}
.bp-perf-line{flex:1;height:0}
/* Bottom */
.bp-bottom{padding:20px 24px}
.bp-info-row{display:flex;gap:0;margin-bottom:16px;flex-wrap:wrap}
.bp-field{flex:1;min-width:80px;border-right:1px dashed var(--border);padding-right:12px;margin-right:12px}
.bp-field:last-child{border-right:none;padding-right:0;margin-right:0}
.bp-field-lbl{font-size:8px;letter-spacing:3px;text-transform:uppercase;color:var(--muted);margin-bottom:4px;font-weight:300}
.bp-field-val{font-family:'Playfair Display',serif;font-size:14px;color:var(--ink);line-height:1.2}
.bp-message{
  font-family:'Playfair Display',serif;font-style:italic;font-size:18px;
  color:var(--ink2);line-height:1.6;border-top:1px dashed var(--border);
  padding-top:16px;margin-top:4px;
}
.bp-message strong{font-style:normal;color:var(--stamp2);font-weight:700}
.bp-barcode{
  display:flex;gap:2px;align-items:flex-end;margin-top:16px;padding-top:16px;
  border-top:1px dashed var(--border);justify-content:center;
}
.bc-bar{background:var(--ink);border-radius:1px}

/* ══════════════════════════════════
   3. BÜYÜME TİMLİNE — ROTASI
══════════════════════════════════ */
#timeline{background:var(--paper2);padding:72px 0 80px}
.tl-header{padding:0 24px;margin-bottom:40px;width:100%}
.section-stamp{
  font-family:'Special Elite',monospace;font-size:9px;letter-spacing:4px;
  text-transform:uppercase;color:var(--stamp);margin-bottom:10px;display:flex;align-items:center;gap:8px;
}
.section-stamp::before{content:'✈';font-size:12px}
.section-title{font-family:'Playfair Display',serif;font-weight:700;
  font-size:36px;color:var(--ink);line-height:1}
.section-title em{font-style:italic;color:var(--stamp2)}

/* Rota çizgisi */
.tl-wrap{position:relative;padding:0 24px}
.tl-route{
  position:absolute;left:36px;top:0;bottom:0;width:2px;
  background:repeating-linear-gradient(180deg,var(--stamp2) 0px,var(--stamp2) 6px,transparent 6px,transparent 12px);
  opacity:.4;
}

.tl-item{
  display:flex;gap:10px;margin-bottom:32px;
  opacity:0;transform:translateX(-16px);
  transition:opacity .65s cubic-bezier(.16,1,.3,1),transform .65s cubic-bezier(.16,1,.3,1);
}
.tl-item.in{opacity:1;transform:none}
.tl-item.right{flex-direction:row-reverse;transform:translateX(16px)}
.tl-item.right.in{transform:none}

.tl-pin{
  width:26px;height:26px;border-radius:50%;background:var(--paper);
  border:2px solid var(--stamp2);display:flex;align-items:center;justify-content:center;
  flex-shrink:0;font-size:12px;margin-top:6px;z-index:1;position:relative;
}
.tl-photo-slot{
  flex:1;background:white;padding:8px 8px 28px;
  box-shadow:0 4px 16px rgba(44,36,22,.12);
  position:relative;cursor:pointer;transform:rotate(-1deg);transition:.3s;
}
.tl-item.right .tl-photo-slot{transform:rotate(1deg)}
.tl-photo-slot:active{transform:rotate(0deg) scale(.98)}
.tl-photo-slot img{width:100%;aspect-ratio:4/3;max-height:160px;object-fit:cover;display:block;filter:sepia(.15) contrast(1.03)}
.tl-photo-ph{
  width:100%;aspect-ratio:4/3;background:var(--paper2);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;
  border:2px dashed rgba(44,36,22,.15);cursor:pointer;position:relative;
}
.tl-photo-ph span{font-size:10px;letter-spacing:2px;color:var(--muted);font-family:'Special Elite',monospace}
.tl-photo-ph input,.tl-photo-slot input[type=file]{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;font-size:0}
.tl-photo-caption{position:absolute;bottom:4px;left:0;right:0;text-align:center;
  font-family:'Special Elite',monospace;font-size:9px;color:var(--muted);letter-spacing:1px}
/* Stamp on photo */
.tl-stamp{
  position:absolute;top:-8px;right:-8px;z-index:2;
  font-family:'Special Elite',monospace;font-size:7px;letter-spacing:1px;
  border:2px solid var(--stamp);color:var(--stamp);padding:3px 6px;
  transform:rotate(10deg);opacity:.8;background:white;
}
.tl-item.right .tl-stamp{left:-8px;right:auto;transform:rotate(-10deg)}

.tl-info{flex:1;padding-top:8px}
.tl-item.right .tl-info{text-align:right}
.tl-month{font-family:'Special Elite',monospace;font-size:9px;letter-spacing:3px;
  color:var(--stamp2);text-transform:uppercase;margin-bottom:6px}
.tl-milestone{font-family:'Playfair Display',serif;font-style:italic;font-size:16px;
  color:var(--ink2);line-height:1.4;margin-bottom:6px}
.tl-emoji-big{font-size:24px;display:block;margin-bottom:4px}

/* ══════════════════════════════════
   4. ZAMAN & YER — MAP CARD
══════════════════════════════════ */
#when{background:var(--paper);padding:clamp(48px,10svh,72px) 20px clamp(60px,12svh,80px);min-height:100svh;justify-content:center}
.map-card{
  width:100%;background:var(--paper2);
  border:1px solid var(--border);border-radius:2px;
  position:relative;overflow:hidden;
}
/* Map grid lines */
.map-card::before{
  content:'';position:absolute;inset:0;pointer-events:none;
  background-image:
    repeating-linear-gradient(0deg,transparent,transparent 24px,rgba(44,36,22,.06) 24px,rgba(44,36,22,.06) 25px),
    repeating-linear-gradient(90deg,transparent,transparent 24px,rgba(44,36,22,.06) 24px,rgba(44,36,22,.06) 25px);
}
.map-card-header{background:var(--ink2);padding:20px 24px;position:relative;z-index:1}
.mch-label{font-family:'Special Elite',monospace;font-size:8px;letter-spacing:5px;
  color:rgba(242,237,228,.45);text-transform:uppercase;margin-bottom:6px}
.mch-date{font-family:'Playfair Display',serif;font-weight:700;font-size:44px;
  color:white;line-height:.9;letter-spacing:-2px}
.mch-month{font-family:'Playfair Display',serif;font-style:italic;font-weight:400;
  font-size:20px;color:var(--gold)}
.map-card-body{padding:24px;position:relative;z-index:1}
.mc-row{display:flex;align-items:flex-start;gap:14px;margin-bottom:16px;padding-bottom:16px;
  border-bottom:1px dashed var(--border)}
.mc-row:last-child{border-bottom:none;margin-bottom:0;padding-bottom:0}
.mc-icon-box{
  width:36px;height:36px;border:1px solid var(--border);
  display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;
  background:var(--paper);
}
.mc-label{font-family:'Special Elite',monospace;font-size:8px;letter-spacing:3px;
  color:var(--muted);text-transform:uppercase;margin-bottom:4px}
.mc-val{font-family:'Playfair Display',serif;font-size:16px;color:var(--ink);line-height:1.2}
.mc-sub{font-size:12px;color:var(--muted);font-weight:300;margin-top:2px}
.map-btn-travel{
  display:flex;align-items:center;gap:10px;padding:12px 18px;
  background:var(--ink);color:var(--paper);border:none;border-radius:2px;
  font-family:'Special Elite',monospace;font-size:10px;letter-spacing:3px;
  text-transform:uppercase;cursor:pointer;text-decoration:none;
  transition:.2s;margin-top:4px;width:100%;justify-content:center;
}
.map-btn-travel:active{background:var(--stamp2)}

/* Countdown */
.cd-row{display:flex;gap:8px;width:100%;margin-top:8px}
.cd-box{flex:1;background:var(--paper3);border:1px solid var(--border);
  padding:14px 4px;text-align:center;position:relative}
.cd-box::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--stamp2)}
.cd-num{font-family:'Playfair Display',serif;font-weight:700;font-size:32px;
  color:var(--ink);display:block;line-height:1}
.cd-lbl{font-family:'Special Elite',monospace;font-size:8px;letter-spacing:2px;
  text-transform:uppercase;color:var(--muted);margin-top:4px;display:block}
.cd-header{font-family:'Special Elite',monospace;font-size:9px;letter-spacing:4px;
  color:var(--muted);text-transform:uppercase;text-align:center;margin-bottom:10px;width:100%}

/* ══════════════════════════════════
   5. RSVP — VIZE FORMU
══════════════════════════════════ */
#rsvp{background:var(--paper2);padding:clamp(48px,10svh,72px) 20px clamp(60px,12svh,80px);min-height:100svh;justify-content:center}
.visa-form{width:100%;background:white;border:1px solid var(--border);border-radius:2px;overflow:hidden}
.vf-header{background:var(--ink2);padding:20px 24px;position:relative}
.vf-header::before{
  content:'VİZE BAŞVURUSU';position:absolute;bottom:4px;right:16px;
  font-family:'Special Elite',monospace;font-size:8px;letter-spacing:3px;
  color:rgba(255,255,255,.1);
}
.vf-title{font-family:'Special Elite',monospace;font-size:10px;letter-spacing:5px;
  color:rgba(242,237,228,.5);text-transform:uppercase;margin-bottom:6px}
.vf-headline{font-family:'Playfair Display',serif;font-weight:700;font-size:28px;
  color:white;line-height:1}
.vf-headline em{font-style:italic;font-weight:400;color:var(--gold)}
.vf-body{padding:24px}
.vf-field{margin-bottom:20px}
.vf-label{font-family:'Special Elite',monospace;font-size:8px;letter-spacing:3px;
  text-transform:uppercase;color:var(--muted);margin-bottom:6px;display:block}
.vf-input,.vf-select,.vf-ta{
  width:100%;background:transparent;border:none;
  border-bottom:1.5px solid var(--border);padding:10px 0;
  font-family:'Playfair Display',serif;font-size:18px;font-weight:400;
  color:var(--ink);outline:none;transition:.2s;font-style:italic;
}
.vf-input::placeholder,.vf-ta::placeholder{color:rgba(44,36,22,.3)}
.vf-input:focus,.vf-select:focus,.vf-ta:focus{border-bottom-color:var(--stamp2)}
.vf-select{appearance:none;-webkit-appearance:none;cursor:pointer;font-style:normal;font-size:15px;font-family:'DM Sans',sans-serif}
.vf-ta{resize:none;height:52px;line-height:1.6}

/* Evet/Hayır — pasaport mühürü stili */
.stamp-row{display:flex;gap:12px;margin-bottom:20px}
.stamp-btn{
  flex:1;padding:14px;border:2px solid var(--border);background:var(--paper);
  cursor:pointer;font-family:'Special Elite',monospace;font-size:10px;letter-spacing:2px;
  text-transform:uppercase;color:var(--muted);transition:.25s;display:flex;flex-direction:column;
  align-items:center;gap:6px;border-radius:2px;
}
.stamp-btn .sb-ic{font-size:26px}
.stamp-btn.on{
  border-color:var(--stamp);background:var(--ink);color:var(--paper);
  box-shadow:inset 3px 3px 0 rgba(0,0,0,.2);
}
.vf-submit{
  width:100%;padding:16px;background:var(--ink);color:var(--paper);border:none;
  font-family:'Special Elite',monospace;font-size:12px;letter-spacing:4px;
  text-transform:uppercase;cursor:pointer;transition:.2s;position:relative;overflow:hidden;
}
.vf-submit::before{content:'✈';position:absolute;left:-20px;top:50%;transform:translateY(-50%);
  font-size:14px;transition:.4s}
.vf-submit:hover::before{left:16px}
.vf-submit:hover{padding-left:36px}
.vf-submit:active{background:var(--stamp2)}

.vf-ok{display:none;padding:32px 24px;text-align:center}
.vf-ok-stamp{
  width:100px;height:100px;border:4px solid var(--sage);border-radius:50%;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  margin:0 auto 16px;
  animation:stampApprove .5s cubic-bezier(.34,1.56,.64,1);
}
@keyframes stampApprove{from{opacity:0;transform:scale(2) rotate(-20deg)}to{opacity:1;transform:scale(1) rotate(-8deg)}}
.vf-ok-stamp span{font-family:'Special Elite',monospace;font-size:11px;letter-spacing:1px;
  color:var(--sage);text-align:center;line-height:1.4}
.vf-ok-title{font-family:'Playfair Display',serif;font-size:24px;font-style:italic;color:var(--ink)}
.vf-ok-sub{font-size:13px;color:var(--muted);margin-top:6px;font-weight:300}

/* ══════════════════════════════════
   6. HEDİYE — BAGAJ ETİKETİ
══════════════════════════════════ */
#gifts{background:var(--paper);padding:72px 24px 80px}
.luggage-tag{
  width:100%;background:white;margin-bottom:10px;
  border:1px solid var(--border);position:relative;
  display:flex;align-items:center;gap:14px;padding:16px 18px;
  transition:.2s;cursor:pointer;border-left:4px solid var(--stamp2);
}
.luggage-tag::before{
  content:'';position:absolute;right:10px;top:50%;transform:translateY(-50%);
  width:10px;height:10px;border-radius:50%;border:2px solid var(--border);background:var(--paper);
}
.luggage-tag:active:not(.taken){background:var(--paper);transform:scale(.99)}
.luggage-tag.taken{opacity:.4;cursor:default;border-left-color:var(--border)}
.lt-icon{font-size:22px;width:42px;height:42px;background:var(--paper2);
  display:flex;align-items:center;justify-content:center;border-radius:2px;flex-shrink:0}
.lt-info{flex:1;min-width:0}
.lt-name{font-family:'Playfair Display',serif;font-size:17px;color:var(--ink)}
.lt-desc{font-size:12px;color:var(--muted);font-weight:300;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lt-tag{font-family:'Special Elite',monospace;font-size:9px;letter-spacing:1px;
  padding:4px 10px;border:1px solid currentColor;flex-shrink:0}
.lt-tag.open{color:var(--sage)}
.lt-tag.done{color:var(--muted)}
.gifts-note{
  width:100%;background:var(--paper2);border:1px dashed var(--border);
  padding:14px 18px;margin-bottom:20px;text-align:center;
  font-family:'Special Elite',monospace;font-size:11px;letter-spacing:1px;color:var(--stamp2);
  line-height:1.8;
}

/* ══════════════════════════════════
   7. QUIZ — GÜMRÜK KARTI
══════════════════════════════════ */
#game{background:var(--paper2);padding:clamp(48px,10svh,72px) 20px clamp(60px,12svh,80px);min-height:100svh;justify-content:center}
.customs-card{width:100%;background:white;border:1px solid var(--border);overflow:hidden}
.cc-header{background:var(--ink2);padding:18px 24px}
.cc-sub{font-family:'Special Elite',monospace;font-size:8px;letter-spacing:5px;
  color:rgba(242,237,228,.4);text-transform:uppercase;margin-bottom:4px}
.cc-title{font-family:'Playfair Display',serif;font-weight:700;font-size:24px;color:white;line-height:1}
.cc-title em{font-style:italic;font-weight:400;color:var(--gold)}
.cc-body{padding:24px}
/* Quiz intro */
.qi-pills{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
.qi-pill{background:var(--paper2);border:1px solid var(--border);padding:5px 12px;
  font-family:'Special Elite',monospace;font-size:9px;letter-spacing:1px;color:var(--muted)}
.qi-btn,.qr-btn{
  width:100%;padding:14px;background:var(--ink);color:var(--paper);border:none;
  font-family:'Special Elite',monospace;font-size:11px;letter-spacing:4px;
  text-transform:uppercase;cursor:pointer;transition:.2s;
}
.qi-btn:active,.qr-btn:active{background:var(--stamp2)}
/* Progress */
.q-prog-row{display:flex;align-items:center;gap:10px;margin-bottom:20px}
.q-prog-bar{flex:1;height:3px;background:var(--paper2)}
.q-prog-fill{height:100%;background:var(--stamp2);transition:width .5s}
.q-prog-txt{font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;color:var(--muted)}
/* Stars */
.q-stars{display:flex;gap:6px;margin-bottom:20px}
.qstar{font-size:16px;transition:.3s;filter:grayscale(1);opacity:.3}
.qstar.lit{filter:none;opacity:1}
/* Question card */
.q-card{background:var(--paper);border:1px solid var(--border);padding:20px;position:relative}
.q-emoji{font-size:36px;display:block;text-align:center;margin-bottom:12px;animation:qBounce .5s both}
@keyframes qBounce{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
.q-lbl{font-family:'Special Elite',monospace;font-size:8px;letter-spacing:4px;color:var(--muted);text-align:center;margin-bottom:8px}
.q-text{font-family:'Playfair Display',serif;font-size:19px;color:var(--ink);
  text-align:center;line-height:1.4;margin-bottom:20px}
/* Options */
.q-opts{display:flex;flex-direction:column;gap:8px}
.q-opt{
  padding:12px 16px;border:1.5px solid var(--border);background:white;cursor:pointer;
  display:flex;align-items:center;gap:12px;transition:.2s;
  font-family:'Playfair Display',serif;font-size:15px;color:var(--ink);text-align:left;
}
.q-opt:active{background:var(--paper2)}
.q-opt.correct{background:#F0F8F0;border-color:var(--sage);border-left:3px solid var(--sage)}
.q-opt.wrong{background:#FFF0F0;border-color:#C0A0A0;border-left:3px solid #C09090}
.q-opt-letter{
  width:24px;height:24px;border:1px solid var(--border);
  display:flex;align-items:center;justify-content:center;
  font-family:'Special Elite',monospace;font-size:11px;color:var(--muted);flex-shrink:0;
}
.q-opt.correct .q-opt-letter{background:var(--sage);color:white;border-color:var(--sage)}
.q-opt.wrong .q-opt-letter{background:#C09090;color:white;border-color:#C09090}
/* Fact */
.q-fact{background:var(--paper2);border-left:3px solid var(--gold2);
  padding:12px 14px;margin-top:12px;display:none;
  font-family:'Playfair Display',serif;font-style:italic;font-size:14px;color:var(--ink2);line-height:1.6}
.q-fact.show{display:block}
/* Next btn */
.q-next{width:100%;margin-top:12px;padding:13px;background:var(--ink);color:var(--paper);border:none;
  font-family:'Special Elite',monospace;font-size:10px;letter-spacing:3px;
  text-transform:uppercase;cursor:pointer;display:none;transition:.2s}
.q-next.show{display:block}
.q-next:active{background:var(--stamp2)}
/* Feedback */
.q-feedback{
  position:absolute;top:10px;right:10px;
  font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;
  padding:4px 10px;border:2px solid currentColor;
  opacity:0;transition:.2s;text-transform:uppercase;
}
.q-feedback.show{opacity:1}
.q-feedback.ok{color:var(--sage);transform:rotate(-8deg)}
.q-feedback.no{color:var(--red-stamp);transform:rotate(8deg)}
/* Result */
.q-result{display:none;padding:24px;text-align:center}
.q-result.show{display:block}
.qr-passport{
  width:90px;height:90px;border:3px solid var(--stamp2);border-radius:50%;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  margin:0 auto 16px;
  animation:stampApprove .5s both;
}
.qr-passport span{font-family:'Special Elite',monospace;font-size:10px;letter-spacing:1px;
  color:var(--stamp2);text-align:center;line-height:1.4}
.qr-title{font-family:'Playfair Display',serif;font-size:28px;color:var(--ink);margin-bottom:6px}
.qr-title em{font-style:italic;color:var(--stamp2)}
.qr-score{font-family:'Playfair Display',serif;font-size:52px;font-weight:700;color:var(--ink);line-height:1}
.qr-msg{font-family:'Playfair Display',serif;font-style:italic;font-size:16px;color:var(--muted);margin:8px 0 20px;line-height:1.5}

/* ══════════════════════════════════
   8. ANI DUVARI — YOLCU DEFTERİ
══════════════════════════════════ */
#memory{background:var(--paper);padding:72px 24px 80px}
.journal-input{
  width:100%;background:white;border:1px solid var(--border);
  padding:20px 20px 16px;margin-bottom:24px;position:relative;
}
/* Ruled lines */
.journal-input::before{
  content:'';position:absolute;left:0;right:0;top:52px;bottom:16px;
  background:repeating-linear-gradient(0deg,transparent,transparent 27px,rgba(44,36,22,.06) 27px,rgba(44,36,22,.06) 28px);
  pointer-events:none;
}
.j-name{width:100%;background:transparent;border:none;border-bottom:1.5px solid var(--border);
  outline:none;font-family:'Special Elite',monospace;font-size:13px;letter-spacing:2px;
  color:var(--ink);padding:8px 0 8px 20px;margin-bottom:8px;
}
.j-name::placeholder{color:rgba(44,36,22,.3)}
/* Red left margin line */
.journal-input::after{
  content:'';position:absolute;left:12px;top:0;bottom:0;
  width:1px;background:rgba(192,57,43,.15);
}
.j-msg{width:100%;background:transparent;border:none;outline:none;resize:none;
  font-family:'Playfair Display',serif;font-style:italic;font-size:18px;
  color:var(--ink);line-height:1.8;height:72px;padding-left:12px;
}
.j-msg::placeholder{color:rgba(44,36,22,.25)}
.j-footer{display:flex;justify-content:space-between;align-items:center;
  padding-top:10px;border-top:1px dashed var(--border);margin-top:10px}
.j-cc{font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;color:rgba(44,36,22,.3)}
.j-send{
  background:var(--ink);color:var(--paper);border:none;padding:9px 18px;
  font-family:'Special Elite',monospace;font-size:9px;letter-spacing:3px;
  text-transform:uppercase;cursor:pointer;transition:.2s;
}
.j-send:active{background:var(--stamp2)}

/* Memory cards */
.mem-grid{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.mem-note{
  background:var(--paper2);padding:16px 14px;
  border:1px solid var(--border);position:relative;
  opacity:0;transform:translateY(8px);transition:.5s;
  border-top:3px solid var(--stamp2);
}
.mem-note:nth-child(3n+1){border-top-color:var(--stamp)}
.mem-note:nth-child(3n+2){border-top-color:var(--gold2)}
.mem-note:nth-child(3n){border-top-color:var(--sage)}
.mem-note.in{opacity:1;transform:none}
.mn-em{font-size:18px;display:block;margin-bottom:6px}
.mn-msg{font-family:'Playfair Display',serif;font-style:italic;font-size:13px;
  color:var(--ink);line-height:1.55;margin-bottom:8px}
.mn-who{font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;
  color:var(--muted);text-transform:uppercase}
.mn-who::before{content:'— '}
.mem-empty{grid-column:1/-1;text-align:center;padding:28px;
  font-family:'Playfair Display',serif;font-style:italic;font-size:17px;color:var(--muted)}

/* ══════════════════════════════════
   9. KAPANIŞ — GÜVENLI YOLCULUK
══════════════════════════════════ */
#closing{
  background:var(--ink2);padding:80px 24px calc(80px + env(safe-area-inset-bottom));
  min-height:70svh;justify-content:center;text-align:center;
}
#closing::before{
  content:'';position:absolute;inset:0;
  background-image:
    repeating-linear-gradient(0deg,transparent,transparent 30px,rgba(242,237,228,.03) 30px,rgba(242,237,228,.03) 31px),
    repeating-linear-gradient(90deg,transparent,transparent 30px,rgba(242,237,228,.03) 30px,rgba(242,237,228,.03) 31px);
  pointer-events:none;
}
.cl-inner{position:relative;z-index:1;width:100%}
.cl-orn{display:flex;align-items:center;gap:12px;margin:20px 0;justify-content:center}
.cl-line{flex:1;height:1px;background:repeating-linear-gradient(90deg,rgba(201,169,110,.3) 0px,rgba(201,169,110,.3) 4px,transparent 4px,transparent 8px)}
.cl-plane{font-size:16px;color:var(--gold);opacity:.7}
.cl-big{font-family:'Playfair Display',serif;font-weight:700;
  font-size:clamp(48px,12vw,72px);color:var(--paper);line-height:.9;letter-spacing:-2px}
.cl-big em{font-style:italic;font-weight:400;color:var(--gold)}
.cl-info{font-family:'Special Elite',monospace;font-size:9px;letter-spacing:3px;
  text-transform:uppercase;color:rgba(242,237,228,.3);line-height:3.5;margin-top:8px}
.cl-info span{display:block;color:rgba(242,237,228,.55);font-size:11px;letter-spacing:4px}


/* ── UÇAN UÇAK ── */
#flyPlane{
  position:fixed;z-index:850;pointer-events:none;
  font-size:28px;top:40%;left:-50px;
  transition:none;
  filter:drop-shadow(2px 2px 4px rgba(44,36,22,.3));
}
#flyPlane.flying{
  animation:planeAcross 2.5s cubic-bezier(.4,0,.2,1) forwards;
}
@keyframes planeAcross{
  0%{left:-60px;top:var(--plane-y,40%);opacity:1;transform:rotate(0deg)}
  80%{opacity:1}
  100%{left:calc(100vw + 60px);top:calc(var(--plane-y,40%) - 80px);opacity:0;transform:rotate(-8deg)}
}

/* ── DAMGA EFEKTİ ── */
.stamp-effect{
  position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  pointer-events:none;z-index:5;opacity:0;
}
.stamp-effect.stamping{animation:stampSlap .4s cubic-bezier(.2,2,.3,1) forwards}
@keyframes stampSlap{
  0%{opacity:0;transform:scale(2.5) rotate(-15deg)}
  40%{opacity:1;transform:scale(.85) rotate(-15deg)}
  60%{transform:scale(1.05) rotate(-15deg)}
  100%{opacity:1;transform:scale(1) rotate(-15deg)}
}
.stamp-img{
  width:120px;height:120px;border:4px solid var(--red-stamp);border-radius:4px;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:rgba(192,57,43,.08);
}
.stamp-img span{font-family:'Special Elite',monospace;font-size:10px;letter-spacing:2px;
  color:var(--red-stamp);text-align:center;line-height:1.6;text-transform:uppercase}

/* ── SCRATCH CARD ── */
.scratch-wrap{
  position:relative;width:100%;overflow:hidden;border-radius:2px;
  margin-top:16px;
}
.scratch-canvas{
  position:absolute;inset:0;cursor:crosshair;z-index:2;
  touch-action:none;
}
.scratch-reveal{
  background:var(--paper2);padding:20px;text-align:center;
  border:2px dashed var(--border);
  font-family:'Playfair Display',serif;font-style:italic;
}
.scratch-hint{
  width:100%;padding:14px;background:var(--ink2);text-align:center;
  font-family:'Special Elite',monospace;font-size:9px;letter-spacing:3px;
  color:rgba(242,237,228,.6);text-transform:uppercase;cursor:pointer;
  border:none;position:relative;overflow:hidden;
}

/* ── BOARDING PASS KOPAR ── */
.bp-wrapper{position:relative;width:100%}

/* Üst kısım — yırtılınca yukarı gider */
.bp-top-half{
  position:relative;z-index:2;
  transform-origin:bottom center;
  transition:transform .5s cubic-bezier(.4,0,.8,1), opacity .4s;
}
.bp-top-half.tearing{
  animation:topHalfTear .55s cubic-bezier(.4,0,1,1) forwards;
}
@keyframes topHalfTear{
  0%  {transform:translateY(0) rotate(0deg);opacity:1}
  30% {transform:translateY(-4px) rotate(-1.5deg);opacity:1}
  60% {transform:translateY(-18px) rotate(2deg);opacity:.8}
  100%{transform:translateY(-120px) rotate(-4deg);opacity:0}
}

/* Yırtılma çizgisi — kıpırdayan zigzag */
.bp-tear-line{
  position:relative;height:18px;cursor:pointer;
  display:flex;align-items:center;justify-content:center;
  background:var(--paper2);overflow:visible;z-index:3;
  animation:tearPulse 1.8s ease-in-out infinite;
}
.bp-tear-line:active{animation:none;transform:scaleY(1.4)}
@keyframes tearPulse{
  0%,100%{transform:scaleY(1)}
  50%{transform:scaleY(1.25)}
}
/* SVG zigzag */
.bp-tear-svg{width:100%;height:18px;display:block}

/* Makas ikonu ortada */
.bp-scissors{
  position:absolute;left:50%;top:50%;
  transform:translate(-50%,-50%);
  font-size:18px;z-index:4;
  background:var(--stamp2);border-radius:50%;
  width:36px;height:36px;display:flex;align-items:center;justify-content:center;
  box-shadow:0 2px 8px rgba(160,82,45,.4);
  animation:scissorsPulse 1.5s ease-in-out infinite;
}
@keyframes scissorsPulse{
  0%,100%{transform:translate(-50%,-50%) scale(1) rotate(0deg)}
  50%{transform:translate(-50%,-50%) scale(1.15) rotate(15deg)}
}

/* Torn edge effect — kapalıyken görünmez, yırtılınca */
.bp-torn-edge{
  width:100%;height:10px;overflow:hidden;
  display:none;position:relative;z-index:2;
}
.bp-torn-edge.show{display:block}
.bp-torn-edge svg{width:100%;height:10px}

/* Alt kısım — yırtılınca aşağı kayar */
.bp-bottom{
  display:none;position:relative;z-index:1;
}
.bp-bottom.revealed{
  display:block;
  animation:bottomReveal .6s .1s cubic-bezier(.34,1.3,.64,1) both;
}
@keyframes bottomReveal{
  0%{transform:translateY(12px);opacity:0}
  100%{transform:translateY(0);opacity:1}
}

/* Kopan bilet parçacıkları */
.tear-particle{
  position:fixed;z-index:9999;pointer-events:none;
  border-radius:1px;
  animation:particleFly var(--dur,.8s) ease-out forwards;
}
@keyframes particleFly{
  0%{opacity:1;transform:translate(0,0) rotate(0deg)}
  100%{opacity:0;transform:translate(var(--tx,20px),var(--ty,-60px)) rotate(var(--rot,180deg))}
}



/* ── ENVELOPE açılma ── */
.envelope-container{width:100%;perspective:800px}
.envelope-flap{
  width:100%;height:80px;position:relative;
  background:var(--ink2);
  clip-path:polygon(0 0,100% 0,50% 100%);
  transform-origin:top center;
  cursor:pointer;transition:transform .5s cubic-bezier(.34,1.2,.64,1);
  display:flex;align-items:flex-start;justify-content:center;padding-top:8px;
}
.envelope-flap.open{transform:rotateX(-180deg)}
.envelope-flap-hint{font-family:'Special Elite',monospace;font-size:8px;letter-spacing:3px;
  color:rgba(242,237,228,.45);text-transform:uppercase}
.envelope-body{
  width:100%;background:white;border:1px solid var(--border);
  overflow:hidden;max-height:0;
  transition:max-height .6s cubic-bezier(.16,1,.3,1);
}
.envelope-body.open{max-height:800px}

/* ── PASAPORT SAYFASI — flip ── */
.passport-pages{
  width:100%;display:flex;gap:2px;perspective:600px;
  margin-top:16px;
}
.pp{
  flex:1;background:var(--paper2);border:1px solid var(--border);
  padding:10px;min-height:100px;cursor:pointer;
  transition:transform .4s;transform-style:preserve-3d;position:relative;
}
.pp.flipped{transform:rotateY(180deg)}
.pp-front,.pp-back{
  backface-visibility:hidden;
  position:absolute;inset:0;padding:12px;
  display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;
}
.pp-back{transform:rotateY(180deg);background:var(--paper3)}
.pp-lbl{font-family:'Special Elite',monospace;font-size:7px;letter-spacing:3px;
  color:var(--muted);text-transform:uppercase;margin-bottom:6px}
.pp-val{font-family:'Playfair Display',serif;font-size:15px;color:var(--ink);line-height:1.2}

@keyframes fuUp{from{opacity:0;transform:translateX(-50%) translateY(16px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}


/* ═══════════════════════════
   TEPKİ SİSTEMİ
═══════════════════════════ */
.reaction-bar{
  width:100%;margin-top:24px;
  background:var(--paper3);border:1px solid var(--border);
  padding:12px 16px;display:flex;flex-direction:column;gap:10px;
}
.reaction-label{
  font-family:'Special Elite',monospace;font-size:8px;letter-spacing:3px;
  text-transform:uppercase;color:var(--muted);text-align:center;
}
.reaction-btns{
  display:flex;gap:6px;justify-content:center;flex-wrap:wrap;
}
.r-btn{
  display:flex;flex-direction:column;align-items:center;gap:3px;
  background:var(--paper);border:1.5px solid var(--border);
  padding:7px 10px;cursor:pointer;transition:.2s;
  font-size:20px;min-width:44px;border-radius:2px;
  position:relative;
}
.r-btn:active{transform:scale(.88);background:var(--paper2)}
.r-btn.reacted{
  border-color:var(--stamp2);background:rgba(160,82,45,.08);
  animation:rPop .3s cubic-bezier(.34,1.6,.64,1);
}
@keyframes rPop{0%{transform:scale(.7)}70%{transform:scale(1.15)}100%{transform:scale(1)}}
.r-count{
  font-family:'Special Elite',monospace;font-size:9px;letter-spacing:1px;
  color:var(--muted);line-height:1;min-width:8px;text-align:center;
}
.r-btn.reacted .r-count{color:var(--stamp2);font-weight:bold}

/* Reaction burst */
.r-burst{
  position:fixed;z-index:9000;font-size:28px;
  pointer-events:none;
  animation:rBurst .9s ease-out forwards;
}
@keyframes rBurst{
  0%{opacity:1;transform:scale(.4) translateY(0)}
  60%{opacity:1;transform:scale(1.3) translateY(-60px)}
  100%{opacity:0;transform:scale(.8) translateY(-110px)}
}

/* ── INTERACTIVE EXTRAS ── */
.float-emoji{position:fixed;z-index:800;font-size:22px;pointer-events:none;
  animation:floatUp 1.4s ease-out forwards}
@keyframes floatUp{0%{opacity:1;transform:translateY(0) rotate(0)}
  100%{opacity:0;transform:translateY(-100px) rotate(15deg) scale(.5)}}

/* Ripple */
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.2);
  pointer-events:none;transform:scale(0);animation:rippleAnim .5s ease-out forwards}
@keyframes rippleAnim{to{transform:scale(4);opacity:0}}

/* Lightbox */
.lb{position:fixed;inset:0;z-index:9999;background:rgba(20,14,6,.95);
  display:flex;align-items:center;justify-content:center;
  opacity:0;pointer-events:none;transition:opacity .3s}
.lb.open{opacity:1;pointer-events:all}
.lb img{max-width:90vw;max-height:85svh;object-fit:contain;
  filter:sepia(.15);transform:scale(.85);transition:.35s cubic-bezier(.34,1.2,.64,1);
  box-shadow:0 0 0 8px white, 0 8px 40px rgba(0,0,0,.6)}
.lb.open img{transform:scale(1)}
.lb-close{position:absolute;top:20px;right:20px;width:36px;height:36px;
  background:rgba(242,237,228,.1);border:1px solid rgba(242,237,228,.2);border-radius:50%;
  color:var(--paper);font-size:16px;display:flex;align-items:center;justify-content:center;
  cursor:pointer;border:none;transition:.2s}
.lb-close:active{background:rgba(242,237,228,.2)}
.lb-cap{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);
  font-family:'Special Elite',monospace;font-size:11px;letter-spacing:3px;
  color:rgba(242,237,228,.6);text-transform:uppercase;white-space:nowrap}

/* RSVP konfeti canvas */
#rvKon{position:fixed;inset:0;z-index:9998;pointer-events:none;opacity:0;transition:opacity .3s}
#rvKon.on{opacity:1}
</style>
</head>
<body>

<!-- ════ INTRO SCREEN ════ -->
<div id="intro" onclick="openPassport()">
  <div class="intro-grid"></div>

  <!-- Köşe damgalar -->
  <div class="intro-stamp-tl">ACELE</div>
  <div class="intro-stamp-br">2025 · 2026</div>

  <!-- Pasaport kitabı — tıklanınca açılır -->
  <div class="intro-passport" id="introPP" onclick="openPassport()">

    <!-- İÇ SAYFALAR (kapak döndükçe görünür) -->
    <div class="pp-inner">
      <div class="pp-inner-photo">
        <img src="data:image/jpeg;base64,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" alt="">
      </div>
      <div style="width:100%;display:flex;flex-direction:column;gap:5px">
        <div class="pp-inner-line"></div>
        <div class="pp-inner-line" style="width:80%"></div>
        <div class="pp-inner-line" style="width:60%"></div>
      </div>
      <div class="pp-inner-name">
        <span data-field="childNameUpper">CAN KAYA</span><br>
        <span data-field="childAgePadded">01</span> · <span data-field="childBirthYear">2024</span><br>
        TUR
      </div>
      <div class="pp-inner-stamp">ONAYLANDI</div>
    </div>

    <!-- KAPAK (döner) -->
    <div class="pp-cover">
      <!-- Kapak ön yüz -->
      <div class="pp-emblem">🌍</div>
      <div class="pp-lines">
        <div class="pp-line"></div>
        <div class="pp-line"></div>
        <div class="pp-line"></div>
      </div>
      <div class="pp-photo-box"></div>
      <!-- Kapak arka yüz -->
      <div class="pp-cover-back"><span>T.C.<br>PASAPORT</span></div>
    </div>

  </div>

  <!-- Metin -->
  <div class="intro-top-label">Kişisel Davetiye</div>
  <h1 class="intro-title">
    <span data-field="childPossessive">Can'ın</span> İlk<em>Yolculuğu ✈️</em>
  </h1>
  <p class="intro-subtitle">Pasaport · <span data-field="childAgeVoyage">1. Yaş Seferi</span></p>

  <!-- Alt tap hint -->
  <div class="intro-tap" id="introTapHint">
    <span class="intro-tap-txt" id="introTapTxt">Pasaportu aç 👆</span>
    <span class="intro-tap-plane">📖</span>
  </div>
</div>

<div class="pbar" id="pbar"></div>
<div id="flyPlane">✈️</div>


<nav class="nav">
  <button class="nd on" data-s="0"></button>
  <button class="nd" data-s="1"></button>
  <button class="nd" data-s="2"></button>
  <button class="nd" data-s="3"></button>
  <button class="nd" data-s="4"></button>
  <button class="nd" data-s="5"></button>
  <button class="nd" data-s="6"></button>
  <button class="nd" data-s="7"></button>
  <button class="nd" data-s="8"></button>
</nav>

<!-- ═══ 1. KAPAK ═══ -->
<section id="cover">
  <div class="cover-top-band">
    <span class="ctb-country">Türkiye Cumhuriyeti · T.C.</span>
    <span class="ctb-crescent">✈</span>
  </div>
  <div class="cover-body">
    <p class="passport-type">Pasaport · Doğum Yılı <span data-field="childBirthYear">2024</span></p>
    <h1 class="cover-headline">PASAPORT<br>HAZIR MI?<span>Çünkü macera başlıyor!</span></h1>
    <p class="cover-subtitle" data-field="travelInviteMessage">Can 1 yaşına girdi ve sizi bu<br>büyük yolculuğa davet ediyor.</p>

    <div class="cover-photo-frame" id="coverFrame">
      <div class="cover-photo-img" id="stampTarget">
        <img src="data:image/jpeg;base64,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" id="covImg" alt="">
        <!-- DAİMA GÖRÜNEN DAMGA HİNT -->
        <div id="stampHint" style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);z-index:4;background:rgba(192,57,43,.92);color:white;padding:8px 16px;font-family:'Special Elite',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;white-space:nowrap;cursor:pointer;animation:hintPulse 2s ease-in-out infinite;border:2px solid rgba(255,255,255,.4)">
          👆 UZUN BAS → DAMGALA
        </div>
        <!-- DAMGA EFEKTİ -->
        <div class="stamp-effect" id="stampFx">
          <div class="stamp-img">
            <span>ONAYLANDI<br>APPROVED<br>✈ 2026</span>
          </div>
        </div>
      </div>
      <div style="position:absolute;top:-10px;right:-14px;background:white;border:2px solid var(--red-stamp);color:var(--red-stamp);padding:3px 8px;font-family:'Special Elite',monospace;font-size:7px;letter-spacing:1px;transform:rotate(12deg)" data-field="childAgeBadge">1 YAŞ</div>
      <div style="position:absolute;bottom:-6px;left:-10px;background:white;border:2px solid var(--stamp);color:var(--stamp);padding:3px 8px;font-family:'Special Elite',monospace;font-size:7px;letter-spacing:1px;transform:rotate(-8deg)" data-field="childBirthYear">2024</div>
      <div class="cover-photo-label"><span data-field="childNameUpper">CAN</span> · <span data-field="childAge">1</span>. YIL FOTOĞRAFI</div>
    </div>

    <div class="cover-stamps">
      <span style="font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;color:var(--muted);border:2px solid var(--muted);padding:4px 8px;transform:rotate(-10deg);display:inline-block">ONAYLANDI</span>
      <span class="deco-plane">✈</span>
      <span style="font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;color:var(--red-stamp);border:2px solid var(--red-stamp);padding:4px 8px;transform:rotate(6deg);display:inline-block">DEPARTURE</span>
    </div>
  </div>

  <div class="mrz" id="mrz">
    <span data-field="childMrzLine">CAN&lt;&lt;KAYA&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</span><br>
    TR0000001&lt;4TUR2402188M2508158&lt;&lt;&lt;&lt;&lt;&lt;06
  </div>

  <!-- REACTION BAR - KAPAK -->
  <div class="reaction-bar" id="rb0" style="position:relative;z-index:2;margin:0 24px 24px">
    <div class="reaction-label">Bu habere tepkin nedir?</div>
    <div class="reaction-btns" data-section="0">
      <button class="r-btn" data-em="🎉" onclick="react(this)"><span>🎉</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="❤️" onclick="react(this)"><span>❤️</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="😮" onclick="react(this)"><span>😮</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="😄" onclick="react(this)"><span>😄</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="✈️" onclick="react(this)"><span>✈️</span><span class="r-count">0</span></button>
    </div>
  </div>
  <div class="scroll-cue">
    <span class="sc-txt">Dokun ve yolculuğa çık</span>
    <span class="sc-arr">↓</span>
  </div>
</section>

<!-- ═══ 2. BOARDING PASS ═══ -->
<section id="invite" style="background:var(--paper2)">
  <div class="section-stamp rv">Davet Mesajı</div>
  <h2 class="rv d1" style="font-family:'Playfair Display',serif;font-weight:700;font-size:36px;color:var(--ink);text-align:center;line-height:1;margin:8px 0 24px">Biniş <em style="font-style:italic;color:var(--stamp2)">Kartınız</em></h2>

  <!-- KAPALI ZARF — tamamen görünür -->
  <div class="rv d2" style="width:100%">
    <div id="envClosed" onclick="openEnvelope()" style="
      width:100%;background:var(--ink2);
      padding:32px 24px;text-align:center;cursor:pointer;
      position:relative;overflow:hidden;border:2px solid var(--stamp2);
      animation:envBreath 2s ease-in-out infinite;
    ">
      <!-- Zarf şekli üst üçgen -->
      <div style="position:absolute;top:0;left:0;right:0;height:40px;
        background:linear-gradient(135deg,var(--ink2) 49%,var(--stamp2) 50%,var(--ink2) 51%);
        opacity:.6;pointer-events:none"></div>
      <div style="font-size:52px;display:block;margin-bottom:12px;animation:envWiggle 1.5s ease-in-out infinite">✉️</div>
      <div style="font-family:'Special Elite',monospace;font-size:13px;letter-spacing:3px;color:rgba(242,237,228,.9);text-transform:uppercase;margin-bottom:8px">Davet Mektubunuz</div>
      <div style="font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;color:rgba(242,237,228,.5);margin-bottom:20px">Açmak için dokunun</div>
      <div style="display:inline-block;background:var(--stamp2);color:white;padding:12px 32px;font-family:'Special Elite',monospace;font-size:11px;letter-spacing:4px;text-transform:uppercase;border:2px solid rgba(255,255,255,.3)">
        ✉ ZARFI AÇ
      </div>
      <div style="position:absolute;top:12px;right:12px;font-family:'Special Elite',monospace;font-size:8px;letter-spacing:1px;color:rgba(242,237,228,.3);transform:rotate(10deg)">ACELE</div>
      <div style="position:absolute;bottom:12px;left:12px;font-family:'Special Elite',monospace;font-size:8px;letter-spacing:1px;color:var(--red-stamp);transform:rotate(-6deg);border:1px solid var(--red-stamp);padding:2px 6px;opacity:.7">ÖZEL</div>
    </div>
    <!-- Açılınca boarding pass görünür -->
    <div id="envBody" style="display:none;width:100%">
  <div class="boarding-pass">
    <div class="bp-top">
      <div class="bp-airline"><span data-field="childName">Can</span> Air · <span data-field="routeFrom">İstanbul</span> → <span data-field="routeTo">Eğlence</span></div>
      <div class="bp-flight">UÇUŞ <span data-field="childTravelCode">CAN-01</span> <span data-field="childAgeVoyage">1. Yaş Seferi</span></div>
      <div class="bp-route">
        <div class="bp-city"><span data-field="routeFromCode">IST</span><small data-field="routeFrom">İstanbul</small></div>
        <span class="bp-plane">✈</span>
        <div class="bp-city" style="text-align:right"><span data-field="routeToCode">EGL</span><small data-field="routeTo">Eğlence</small></div>
      </div>
    </div>
    </div><!-- /bp-top-half -->
    <!-- YIRTMA ÇİZGİSİ -->
    <div id="bpPerf" onclick="tearTicket()" style="cursor:pointer;background:var(--stamp2);padding:14px 24px;display:flex;align-items:center;justify-content:center;gap:12px;position:relative;overflow:hidden;animation:tearPulse 1.8s ease-in-out infinite;">
  <div style="flex:1;border-top:3px dashed rgba(255,255,255,.5)"></div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:3px">
    <span style="font-size:22px">🎫</span>
    <span style="font-family:'Special Elite',monospace;font-size:10px;letter-spacing:3px;color:white;text-transform:uppercase">Bileti Kopar</span>
  </div>
  <div style="flex:1;border-top:3px dashed rgba(255,255,255,.5)"></div>
</div>
    <!-- Yırtılmış kenar (gizli, yırtılınca görünür) -->
    <div class="bp-torn-edge" id="bpTornEdge">
      <svg viewBox="0 0 400 10" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,0 Q10,8 20,3 Q30,8 40,1 Q50,9 60,2 Q70,7 80,1 Q90,8 100,3 Q110,7 120,0 Q130,9 140,2 Q150,8 160,1 Q170,9 180,3 Q190,7 200,1 Q210,9 220,4 Q230,8 240,0 Q250,9 260,3 Q270,7 280,1 Q290,9 300,2 Q310,8 320,1 Q330,7 340,3 Q350,9 360,0 Q370,8 380,2 Q390,7 400,0 L400,10 L0,10 Z"
          fill="var(--paper2)"/>
      </svg>
    </div>
    <div class="bp-bottom" id="bpBottom">
      <div class="bp-info-row">
        <div class="bp-field"><div class="bp-field-lbl">Yolcu</div><div class="bp-field-val">Sevgili Misafirimiz</div></div>
        <div class="bp-field"><div class="bp-field-lbl">Tarih</div><div class="bp-field-val" data-field="partyDateShort">15 Ağu 2026</div></div>
        <div class="bp-field"><div class="bp-field-lbl">Koltuk</div><div class="bp-field-val">1A ✨</div></div>
      </div>
      <p class="bp-message"><span data-field="childName">Can</span> için <strong>ilk yıl</strong> kutlamasını sizinle paylaşmak bizi çok mutlu edecek. Bu özel yolculuğa bizi onurlandırır mısınız?</p>
      <p style="font-size:13px;color:var(--muted);font-weight:300;margin-top:12px;line-height:1.8">O küçük elleri, ilk adımları, her anı büyük sevinçle yaşadık. Şimdi bu anları sevdiklerimizle paylaşmak istiyoruz.</p>
      <div class="bp-barcode" id="barcode"></div>
    </div>
  <div class="reaction-bar rv" style="margin-top:20px">
    <div class="reaction-label">Bu davet hakkında ne düşünüyorsun?</div>
    <div class="reaction-btns">
      <button class="r-btn" data-em="💌" onclick="react(this)"><span>💌</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="🥹" onclick="react(this)"><span>🥹</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="🎫" onclick="react(this)"><span>🎫</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="😍" onclick="react(this)"><span>😍</span><span class="r-count">0</span></button>
    </div>
  </div>
  </div></div>
</section>

<!-- ═══ 3. TİMLİNE ═══ -->
<section id="timeline">
  <div class="tl-header">
    <div class="section-stamp rv">Seyahat Günlüğü</div>
    <h2 class="section-title rv d1">İlk Yılın <em>Rotası</em></h2>
  </div>
  <div class="tl-wrap rv d2">
    <div class="tl-route"></div>

    <div class="tl-item" id="tl1">
      <div class="tl-pin">🌱</div>
      <div class="tl-photo-slot" oncontextmenu="openLb(this);return false">
        <div class="tl-stamp">1. AY</div>
        <img src="data:image/jpeg;base64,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" id="tli1" alt="">
        <div class="tl-photo-caption">Dünyaya merhaba!</div>
        <input type="file" accept="image/*" onchange="swp(this,'tli1')">
      </div>
      <div class="tl-info">
        <div class="tl-month">1. Ay</div>
        <div class="tl-milestone">Dünyaya gözlerini açtı, hepimizi büyüledi</div>
      </div>
    </div>

    <div class="tl-item right" id="tl2">
      <div class="tl-pin">😊</div>
      <div class="tl-info">
        <div class="tl-month">3. Ay</div>
        <div class="tl-milestone">İlk gülüşü ile kalplerimizi çaldı</div>
      </div>
      <div class="tl-photo-ph" id="ph2slot">
        <span style="font-size:24px;opacity:.4">📸</span>
        <span>Fotoğraf Ekle</span>
        <input type="file" accept="image/*" onchange="fillPh(this,'ph2slot','3. Ay')">
      </div>
    </div>

    <div class="tl-item" id="tl3">
      <div class="tl-pin">🍼</div>
      <div class="tl-photo-slot" oncontextmenu="openLb(this);return false">
        <div class="tl-stamp">6. AY</div>
        <img src="data:image/jpeg;base64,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" id="tli3" alt="">
        <div class="tl-photo-caption">İlk katı gıda!</div>
        <input type="file" accept="image/*" onchange="swp(this,'tli3')">
      </div>
      <div class="tl-info">
        <div class="tl-month">6. Ay</div>
        <div class="tl-milestone">İlk katı gıdasını tattı, merakla keşfetti</div>
      </div>
    </div>

    <div class="tl-item right" id="tl4">
      <div class="tl-pin">🐣</div>
      <div class="tl-info">
        <div class="tl-month">9. Ay</div>
        <div class="tl-milestone">Emeklemeye başladı, dünyayı keşfe çıktı</div>
      </div>
      <div class="tl-photo-ph" id="ph4slot">
        <span style="font-size:24px;opacity:.4">📸</span>
        <span>Fotoğraf Ekle</span>
        <input type="file" accept="image/*" onchange="fillPh(this,'ph4slot','9. Ay')">
      </div>
    </div>

    <div class="tl-item" id="tl5">
      <div class="tl-pin">🎂</div>
      <div class="tl-photo-slot" oncontextmenu="openLb(this);return false">
        <div class="tl-stamp">12. AY</div>
        <img src="data:image/jpeg;base64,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" id="tli5" alt="">
        <div class="tl-photo-caption">1 yaş! 🎉</div>
        <input type="file" accept="image/*" onchange="swp(this,'tli5')">
      </div>
      <div class="tl-info">
        <div class="tl-month">12. Ay</div>
        <div class="tl-milestone">Bir yaşına girdi — bu kutlamayı seninle paylaşmak istiyoruz!</div>
      </div>
    </div>
  </div>
</section>

<!-- ═══ 4. ZAMAN & YER ═══ -->
<section id="when">
  <div class="section-stamp rv">Varış Bilgileri</div>
  <h2 class="rv d1" style="font-family:'Playfair Display',serif;font-weight:700;font-size:36px;color:var(--ink);text-align:center;line-height:1;margin:8px 0 24px">Ne Zaman, <em style="font-style:italic;color:var(--stamp2)">Nerede?</em></h2>

  <div class="map-card rv d2">
    <div class="map-card-header">
      <div class="mch-label">Varış Tarihi</div>
      <div class="mch-date" data-field="partyDay">15</div>
      <div class="mch-month" data-field="partyMonth">Ağustos 2026</div>
    </div>
    <div class="map-card-body">
      <div class="mc-row">
        <div class="mc-icon-box">📅</div>
        <div>
          <div class="mc-label">Tarih & Saat</div>
          <div class="mc-val" data-field="partyDateLong">15 Ağustos 2026</div>
          <div class="mc-sub"><span data-field="partyDayName">Cumartesi</span> · <span data-field="partyTime">Saat 15:00</span> — 20:00</div>
        </div>
      </div>
      <div class="mc-row">
        <div class="mc-icon-box">📍</div>
        <div>
          <div class="mc-label">Varış Noktası</div>
          <div class="mc-val" data-field="venueName">Maison Polenya</div>
          <div class="mc-sub" data-field="venueAddress">Kemerburgaz / İstanbul</div>
          <a class="map-btn-travel" href="https://maps.google.com" target="_blank" style="margin-top:12px">
            🗺 &nbsp; Rotayı Planla
          </a>
        </div>
      </div>
    </div>
  </div>

  <div class="cd-header rv d3" style="margin-top:28px">Kalkışa Kalan Süre</div>
  <div class="cd-row rv d4">
    <div class="cd-box"><span class="cd-num" id="cdd">--</span><span class="cd-lbl">Gün</span></div>
    <div class="cd-box"><span class="cd-num" id="cdh">--</span><span class="cd-lbl">Saat</span></div>
    <div class="cd-box"><span class="cd-num" id="cdm">--</span><span class="cd-lbl">Dakika</span></div>
    <div class="cd-box"><span class="cd-num" id="cds">--</span><span class="cd-lbl">Saniye</span></div>
  </div>

  <!-- Bebek dünyaya geleli -->
  <!-- Pasaport Sayfaları -->
  <div class="rv d4" style="width:100%;margin-top:20px">
    <div class="cd-header" style="margin-top:0;margin-bottom:12px">Pasaport Sayfaları</div>
    <div class="passport-pages">
      <div class="pp" onclick="this.classList.toggle('flipped')">
        <div class="pp-front"><div class="pp-lbl">Binici</div><div class="pp-val" data-field="childName">Can Kaya</div></div>
        <div class="pp-back"><div class="pp-lbl">Doğum</div><div class="pp-val"><span data-field="childBirthYear">2024</span><br><span data-field="routeFrom">İstanbul</span></div></div>
      </div>
      <div class="pp" onclick="this.classList.toggle('flipped')">
        <div class="pp-front"><div class="pp-lbl">Uçuş</div><div class="pp-val" data-field="childTravelCode">CAN-01</div></div>
        <div class="pp-back"><div class="pp-lbl">Koltuk</div><div class="pp-val">1A<br>✨ VIP</div></div>
      </div>
      <div class="pp" onclick="this.classList.toggle('flipped')">
        <div class="pp-front"><div class="pp-lbl">Durum</div><div class="pp-val">Onaylı ✓</div></div>
        <div class="pp-back"><div class="pp-lbl">Güvenlik</div><div class="pp-val">Geçti ✈</div></div>
      </div>
    </div>
    <p style="font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;color:var(--muted);text-align:center;margin-top:8px">KARTLARA TIKLAYABİLİRSİNİZ</p>
  </div>

  <div class="rv d5" style="margin-top:24px;width:100%;background:var(--paper2);border:1px dashed var(--border);padding:20px;text-align:center">
    <div class="cd-header" style="margin-top:0;margin-bottom:16px"><span data-field="childName">Can</span> Dünyaya Geleli</div>
    <div class="cd-row" style="margin-top:0">
      <div class="cd-box"><span class="cd-num" id="bcD">0</span><span class="cd-lbl">Gün</span></div>
      <div class="cd-box"><span class="cd-num" id="bcH">0</span><span class="cd-lbl">Saat</span></div>
      <div class="cd-box"><span class="cd-num" id="bcM">0</span><span class="cd-lbl">Dakika</span></div>
      <div class="cd-box"><span class="cd-num" id="bcS">0</span><span class="cd-lbl">Saniye</span></div>
    </div>
    <p style="font-family:'Playfair Display',serif;font-style:italic;font-size:14px;color:var(--muted);margin-top:12px">"Her saniyesi bir mucizeydi."</p>
  </div>
  <div class="reaction-bar rv" style="margin-top:20px">
    <div class="reaction-label">Partiye katılmaya ne kadar hazırsın?</div>
    <div class="reaction-btns">
      <button class="r-btn" data-em="🙋" onclick="react(this)"><span>🙋</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="🎒" onclick="react(this)"><span>🎒</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="✈️" onclick="react(this)"><span>✈️</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="🥳" onclick="react(this)"><span>🥳</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="⏰" onclick="react(this)"><span>⏰</span><span class="r-count">0</span></button>
    </div>
  </div>
</section>

<!-- ═══ 5. RSVP ═══ -->
<section id="rsvp">
  <div class="section-stamp rv">Vize Başvurusu</div>
  <h2 class="rv d1" style="font-family:'Playfair Display',serif;font-weight:700;font-size:36px;color:var(--ink);text-align:center;line-height:1;margin:8px 0 24px">Giriş <em style="font-style:italic;color:var(--stamp2)">İzni</em></h2>

  <div class="visa-form rv d2">
    <div class="vf-header">
      <div class="vf-title">Katılım Bildirimi</div>
      <div class="vf-headline">Gelecek <em>misin?</em></div>
    </div>
    <div class="vf-body" id="vfBody">
      <div class="stamp-row">
        <button class="stamp-btn on" id="btnY" onclick="setA('y')">
          <span class="sb-ic">🎊</span>Evet, Geliyorum
        </button>
        <button class="stamp-btn" id="btnN" onclick="setA('n')">
          <span class="sb-ic">✉️</span>Gelemeyeceğim
        </button>
      </div>
      <div class="vf-field">
        <label class="vf-label">Adı Soyadı</label>
        <input class="vf-input" type="text" id="rN" placeholder="İsminizi yazınız...">
      </div>
      <div class="vf-field">
        <label class="vf-label">Kaç Kişi</label>
        <select class="vf-select" id="rG">
          <option>1 kişi</option><option selected>2 kişi</option>
          <option>3 kişi</option><option>4 kişi</option><option>5+ kişi</option>
        </select>
      </div>
      <div class="vf-field">
        <label class="vf-label"><span data-field="childDative">Can'a</span> Not</label>
        <textarea class="vf-ta" id="rNote" placeholder="Güzel bir mesaj bırakın..."></textarea>
      </div>
      <p style="font-family:'Special Elite',monospace;font-size:9px;letter-spacing:2px;color:var(--muted);margin-bottom:12px">SON BAŞVURU: 5 AĞUSTOS 2026</p>
      <button class="vf-submit" onclick="doRSVP()">Başvuruyu Tamamla ✈</button>
    </div>
    <div class="vf-ok" id="vfOk">
      <div class="vf-ok-stamp">
        <span id="okStampTxt">GİRİŞ<br>ONAYLANDI</span>
      </div>
      <div class="vf-ok-title" id="okTitle">Harika!</div>
      <div class="vf-ok-sub" id="okSub" data-field="childRsvpYes">Can sizi görmekten çok mutlu olacak!</div>
    </div>
  </div>
</section>

<!-- ═══ 6. HEDİYE ═══ -->
<section id="gifts" style="background:var(--paper2)">
  <div class="section-stamp rv">Bagaj Listesi</div>
  <h2 class="rv d1" style="font-family:'Playfair Display',serif;font-weight:700;font-size:36px;color:var(--ink);text-align:center;line-height:1;margin:8px 0 16px">Hediye <em style="font-style:italic;color:var(--stamp2)">Listesi</em></h2>
  <p class="rv d2 gifts-note">✈ <span data-field="childPossessive">Can'ın</span> en büyük hediyesi sizin varlığınız!<br>İsterseniz bu listeden ilham alabilirsiniz.</p>
  <div class="rv d3" style="width:100%" id="giftList"></div>
</section>

<!-- ═══ 7. QUIZ ═══ -->
<section id="game">
  <div class="section-stamp rv">Gümrük Kontrolü</div>
  <h2 class="rv d1" style="font-family:'Playfair Display',serif;font-weight:700;font-size:36px;color:var(--ink);text-align:center;line-height:1;margin:8px 0 24px"><span data-field="childAccusative">Can'ı</span> Ne Kadar <em style="font-style:italic;color:var(--stamp2)">Tanıyorsun?</em></h2>

  <div class="customs-card rv d2">
    <div class="cc-header">
      <div class="cc-sub">Gümrük ve Pasaport Kontrolü</div>
      <div class="cc-title">Yolcu Kimlik <em>Testi</em></div>
    </div>
    <div class="cc-body">
      <!-- Intro -->
      <div id="qIntro">
        <div class="qi-pills">
          <span class="qi-pill">👶 7 Soru</span>
          <span class="qi-pill">✈ Ailesi Anlattı</span>
          <span class="qi-pill">🎯 7 Puan Hedef</span>
        </div>
        <p style="font-family:'Playfair Display',serif;font-style:italic;font-size:16px;color:var(--muted);margin-bottom:20px;line-height:1.6">Bu gümrük testini geçmeden partiye alınamassınız! 😄</p>
        <button class="qi-btn" onclick="qStart()">Testi Başlat ✈</button>
      </div>
      <!-- Game -->
      <div id="qGame" style="display:none">
        <div class="q-prog-row">
          <div class="q-prog-bar"><div class="q-prog-fill" id="qPF" style="width:0%"></div></div>
          <span class="q-prog-txt" id="qPT">1/7</span>
        </div>
        <div class="q-stars" id="qStars"></div>
        <div class="q-card" id="qCard">
          <div class="q-feedback" id="qFB"></div>
          <span class="q-emoji" id="qEm">👶</span>
          <div class="q-lbl">Soru</div>
          <p class="q-text" id="qTxt"></p>
          <div class="q-opts" id="qOpts"></div>
          <div class="q-fact" id="qFact"></div>
          <button class="q-next" id="qNext" onclick="qNext()">Sonraki ✈</button>
        </div>
      </div>
      <!-- Result -->
      <div class="q-result" id="qResult">
        <div class="qr-passport"><span id="qrStampTxt">VİZE<br>VERİLDİ</span></div>
        <div class="qr-title" id="qrTitle">Harika!</div>
        <div class="qr-score" id="qrScore">0<span style="font-size:24px;font-weight:300">/7</span></div>
        <p class="qr-msg" id="qrMsg"></p>
        <button class="qr-btn" onclick="qRestart()">Tekrar Dene ✈</button>
      </div>
    </div>
  </div>
</section>

<!-- ═══ 8. ANI DUVARI ═══ -->
<section id="memory">
  <div class="section-stamp rv">Yolcu Defteri</div>
  <h2 class="rv d1" style="font-family:'Playfair Display',serif;font-weight:700;font-size:36px;color:var(--ink);text-align:center;line-height:1;margin:8px 0 8px">Anı <em style="font-style:italic;color:var(--stamp2)">Defteri</em></h2>
  <p class="rv d2" style="font-family:'Playfair Display',serif;font-style:italic;font-size:14px;color:var(--muted);text-align:center;margin-bottom:24px"><span data-field="childDative">Can'a</span> bir not bırak — bu sayfalar sonsuza taşınacak</p>

  <div class="journal-input rv d3">
    <input class="j-name" type="text" id="jN" placeholder="Adınız..." maxlength="40">
    <textarea class="j-msg" id="jM" placeholder="Sevgi dolu mesajınızı yazın..." maxlength="200" oninput="jcc()"></textarea>
    <div class="j-footer">
      <span class="j-cc" id="jCC">0/200</span>
      <button class="j-send" onclick="addMem()">Gönder ✈</button>
    </div>
  </div>
  <div class="mem-grid" id="memGrid">
    <div class="mem-empty" id="memEmpty">İlk sayfayı sen doldur ✈</div>
  </div>
  <div class="reaction-bar rv" style="margin-top:20px">
    <div class="reaction-label">Bu sayfayı nasıl buldun?</div>
    <div class="reaction-btns">
      <button class="r-btn" data-em="😭" onclick="react(this)"><span>😭</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="💛" onclick="react(this)"><span>💛</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="🌟" onclick="react(this)"><span>🌟</span><span class="r-count">0</span></button>
      <button class="r-btn" data-em="🙏" onclick="react(this)"><span>🙏</span><span class="r-count">0</span></button>
    </div>
  </div>
</section>

<!-- ═══ 9. KAPANIŞ ═══ -->
<section id="closing">
  <div class="cl-inner">
    <div class="cl-orn rv"><div class="cl-line"></div><span class="cl-plane">✈</span><div class="cl-line"></div></div>
    <h2 class="cl-big rv d1">Görüşürüz<br><em>orada!</em></h2>
    <div class="cl-orn rv d2"><div class="cl-line"></div><span class="cl-plane">✈</span><div class="cl-line"></div></div>
    <div class="cl-info rv d3">
      <span><span data-field="childPossessive">Can Kaya'nın</span> <span data-field="childBirthdayLabel">1. Doğum Günü</span></span>
      <span data-field="partyDateLong">15 Ağustos 2026</span> · <span data-field="partyTime">Saat 15:00</span><br><span data-field="venueName">Maison Polenya</span>
    </div>
  </div>
</section>

<!-- Lightbox -->
<div class="lb" id="lb" onclick="closeLb()">
  <button class="lb-close" onclick="closeLb()">✕</button>
  <img id="lbImg" src="" alt="">
  <div class="lb-cap" id="lbCap"></div>
</div>

<!-- RSVP Konfeti -->
<canvas id="rvKon"></canvas>

<script>

/* ══════════════════════════════════════════════════
   🛂 INTRO SCREEN
══════════════════════════════════════════════════ */
(function(){
  // Sayfa yüklenince body scroll kapat
  document.documentElement.classList.add('intro-active');
  document.body.style.overflow = 'hidden';

  // Biraz bekle sonra intro'nun hazır olduğunu hissettir
  let introReady = false;
  setTimeout(() => { introReady = true; }, 1000);

  let passportOpened = false;

  // Pasaport açma — tıkla kapak dönsün
  window.openPassport = function(){
    if(!introReady || passportOpened) return;
    passportOpened = true;
    document.getElementById('intro').onclick = null;

    const pp = document.getElementById('introPP');
    const hintTxt = document.getElementById('introTapTxt');

    pp.classList.add('open');
    if(navigator.vibrate) navigator.vibrate([15,8,15]);
    if(hintTxt) hintTxt.textContent = 'Yolculuk başlıyor...';

    setTimeout(() => {
      const intro = document.getElementById('intro');
      if(!intro) return;
      const plane = document.createElement('div');
      plane.className = 'intro-exit-plane';
      plane.textContent = '✈';
      document.body.appendChild(plane);
      setTimeout(() => plane.remove(), 900);
      if(navigator.vibrate) navigator.vibrate([20,10,30]);
      intro.classList.add('leaving');
      setTimeout(() => {
        intro.style.display = 'none';
        document.documentElement.classList.remove('intro-active');
        document.body.style.overflow = '';
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity .4s';
        requestAnimationFrame(() => { document.body.style.opacity = '1'; });
      }, 680);
    }, 900);
  };

  window.closeIntro = window.openPassport;
})();

// ── BARCODE render ──
(function(){
  const bc = document.getElementById('barcode');
  if(!bc) return;
  for(let i=0;i<60;i++){
    const b=document.createElement('div');
    const h=12+Math.random()*20;
    const w=Math.random()>.6?2:1;
    b.className='bc-bar';
    b.style.cssText=\`height:\${h}px;width:\${w}px\`;
    bc.appendChild(b);
  }
})();

// ── NAV ──
const secs=[...document.querySelectorAll('section')];
const nds=[...document.querySelectorAll('.nd')];
nds.forEach(d=>d.addEventListener('click',()=>{
  secs[+d.dataset.s].scrollIntoView({behavior:'smooth'});
  vib(15);
}));
const sObs=new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(e.isIntersecting){
      const i=secs.indexOf(e.target);
      nds.forEach((d,j)=>d.classList.toggle('on',i===j));
    }
  });
},{threshold:.35});
secs.forEach(s=>sObs.observe(s));

// ── SCROLL PROGRESS ──
window.addEventListener('scroll',()=>{
  const pct=window.scrollY/(document.body.scrollHeight-window.innerHeight)*100;
  document.getElementById('pbar').style.width=pct+'%';
});

// ── REVEAL ──
const rObs=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')});
},{threshold:.08});
document.querySelectorAll('.rv').forEach(el=>rObs.observe(el));

// Timeline items
const tlObs=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')});
},{threshold:.2});
document.querySelectorAll('.tl-item').forEach(el=>tlObs.observe(el));

// Memory cards observer
const mcObs=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')});
},{threshold:.1});

// ── PHOTO SWAP ──
function swp(input,id){
  if(!input.files||!input.files[0])return;
  const r=new FileReader();
  r.onload=e=>document.getElementById(id).src=e.target.result;
  r.readAsDataURL(input.files[0]);
}

function fillPh(input,slotId,caption){
  if(!input.files||!input.files[0])return;
  const r=new FileReader();
  r.onload=e=>{
    const slot=document.getElementById(slotId);
    const parent=slot.parentElement;
    const div=document.createElement('div');
    div.className='tl-photo-slot';
    div.setAttribute('oncontextmenu','openLb(this);return false');
    div.innerHTML=\`<div class="tl-stamp">\${caption.toUpperCase()}</div>
      <img src="\${e.target.result}" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block;filter:sepia(.15) contrast(1.03)">
      <div class="tl-photo-caption">\${caption}</div>
      <input type="file" accept="image/*" style="position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;font-size:0">\`;
    parent.replaceChild(div,slot);
    // Long press for lightbox
    let lbt;
    div.addEventListener('touchstart',()=>{lbt=setTimeout(()=>openLb(div),500)},{passive:true});
    div.addEventListener('touchend',()=>clearTimeout(lbt));
  };
  r.readAsDataURL(input.files[0]);
}

// ── LIGHTBOX ──
let lbTimer2;
document.querySelectorAll('.tl-photo-slot').forEach(s=>{
  s.addEventListener('touchstart',()=>{lbTimer2=setTimeout(()=>{openLb(s);vib(40)},500)},{passive:true});
  s.addEventListener('touchend',()=>clearTimeout(lbTimer2));
  s.addEventListener('touchmove',()=>clearTimeout(lbTimer2));
});
function openLb(slot){
  const img=slot.querySelector('img');
  if(!img)return;
  const cap=slot.querySelector('.tl-photo-caption');
  document.getElementById('lbImg').src=img.src;
  document.getElementById('lbCap').textContent=cap?cap.textContent:'';
  document.getElementById('lb').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeLb(){
  document.getElementById('lb').classList.remove('open');
  document.body.style.overflow='';
}

// ── MRZ TYPEWRITER ──
(function(){
  const mrz=document.getElementById('mrz');
  if(!mrz)return;
  const orig=mrz.innerHTML;
  mrz.innerHTML='';
  let i=0;
  const txt=orig.replace(/<br>/g,'\\n');
  const obs=new IntersectionObserver(en=>{
    if(!en[0].isIntersecting)return;
    const iv=setInterval(()=>{
      if(i>=txt.length){clearInterval(iv);return}
      mrz.innerHTML=txt.slice(0,i).replace(/\\n/g,'<br>')+
        '<span style="opacity:.5">|</span>';
      i++;
    },18);
    obs.disconnect();
  },{threshold:.5});
  obs.observe(mrz);
})();

// ── COUNTDOWN ──
const party=new Date('2026-08-15T15:00:00');
const birthDate=new Date('2024-08-15T12:00:00');
function tick(){
  const d=party-new Date();
  if(d<=0){
    ['cdd','cdh','cdm','cds'].forEach((id,i)=>
      document.getElementById(id).textContent=['✈','🎂','🎊','🥳'][i]);
    return;
  }
  document.getElementById('cdd').textContent=Math.floor(d/864e5);
  document.getElementById('cdh').textContent=Math.floor((d%864e5)/36e5);
  document.getElementById('cdm').textContent=Math.floor((d%36e5)/6e4);
  document.getElementById('cds').textContent=Math.floor((d%6e4)/1e3);
}
function tickB(){
  const d=new Date()-birthDate;
  document.getElementById('bcD').textContent=Math.floor(d/864e5);
  document.getElementById('bcH').textContent=Math.floor((d%864e5)/36e5);
  document.getElementById('bcM').textContent=Math.floor((d%36e5)/6e4);
  document.getElementById('bcS').textContent=Math.floor((d%6e4)/1e3);
}
tick();tickB();
setInterval(tick,1000);setInterval(tickB,1000);

// ── RSVP ──
let ya=true;
function setA(v){
  ya=v==='y';
  document.getElementById('btnY').classList.toggle('on',ya);
  document.getElementById('btnN').classList.toggle('on',!ya);
  vib(20);
  floatEm(ya?'🎊':'💙',
    document.getElementById(ya?'btnY':'btnN').getBoundingClientRect().left+40,
    document.getElementById(ya?'btnY':'btnN').getBoundingClientRect().top
  );
}
function postTravelRsvp(name, guestCount, attending, note){
  if(!window.TRAVEL_API || !TRAVEL_API.apiBaseUrl || !TRAVEL_API.rsvpToken){
    return Promise.resolve();
  }
  return fetch(TRAVEL_API.apiBaseUrl + '/api/public/invitations/' + encodeURIComponent(TRAVEL_API.rsvpToken) + '/rsvp', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
      guestName:name,
      status:attending ? 'ATTENDING' : 'NOT_ATTENDING',
      guestCount:guestCount,
      note:note || null
    })
  }).then(function(res){
    if(!res.ok) throw new Error('RSVP kaydedilemedi');
    return res.json().catch(function(){return null});
  });
}
function doRSVP(){
  const n=document.getElementById('rN').value.trim();
  if(!n){document.getElementById('rN').focus();return}
  const guestLabel=document.getElementById('rG').value||'1 kişi';
  const guestCount=guestLabel.indexOf('5+')===0?5:parseInt(guestLabel,10)||1;
  const note=document.getElementById('rNote').value.trim();
  const submit=document.querySelector('.vf-submit');
  if(submit){submit.disabled=true;submit.textContent='Kaydediliyor...'}
  postTravelRsvp(n,guestCount,ya,note).then(function(){
    document.getElementById('vfBody').style.display='none';
    const ok=document.getElementById('vfOk');
    ok.style.display='block';
    if(ya){
      launchKon();vib([40,20,40,20,60]);
      document.getElementById('okStampTxt').textContent='GİRİŞ\\nONAYLANDI';
      document.getElementById('okTitle').textContent='Harika, '+n+'!';
      document.getElementById('okSub').textContent='Can sizi görmekten çok mutlu olacak! ✈';
    } else {
      document.getElementById('okStampTxt').textContent='İZİN\\nVERİLDİ';
      document.getElementById('okStampTxt').parentElement.style.borderColor='var(--stamp2)';
      document.getElementById('okStampTxt').parentElement.style.color='var(--stamp2)';
      document.getElementById('okTitle').textContent='Anlayışın için teşekkürler!';
      document.getElementById('okSub').textContent="Can'a sevgilerini iletiyoruz ✉️";
    }
  }).catch(function(){
    alert('Katılım bilginiz kaydedilemedi. Lütfen tekrar deneyin.');
    if(submit){submit.disabled=false;submit.textContent='Başvuruyu Tamamla ✈'}
  });
}

// ── RSVP KONFETI ──
const rvK=document.getElementById('rvKon');
let rvCtx,rvPcs=[],rvRun=false;
function launchKon(){
  if(!rvK)return;
  rvK.width=window.innerWidth;rvK.height=window.innerHeight;
  rvCtx=rvK.getContext('2d');
  rvK.classList.add('on');
  const cols=['#C9A96E','#B5813A','#7A9E7E','#C0392B','#F2EDE4','#8B4513'];
  rvPcs=Array.from({length:90},()=>({
    x:Math.random()*rvK.width,y:-20,
    vx:(Math.random()-.5)*4,vy:Math.random()*4+2,
    rot:Math.random()*360,vr:(Math.random()-.5)*8,
    w:Math.random()*10+4,h:Math.random()*6+3,
    color:cols[Math.floor(Math.random()*cols.length)],opacity:1
  }));
  rvRun=true;animKon();
  setTimeout(()=>{rvRun=false;rvK.classList.remove('on')},3500);
}
function animKon(){
  if(!rvRun||!rvCtx)return;
  rvCtx.clearRect(0,0,rvK.width,rvK.height);
  rvPcs.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.vy+=.07;p.opacity-=.006;
    if(p.opacity<0)return;
    rvCtx.save();rvCtx.globalAlpha=p.opacity;
    rvCtx.translate(p.x,p.y);rvCtx.rotate(p.rot*Math.PI/180);
    rvCtx.fillStyle=p.color;rvCtx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
    rvCtx.restore();
  });
  requestAnimationFrame(animKon);
}

// ── GIFTS ──
const gifts=[
  {e:'📚',n:'Bebek Kitap Seti',d:'Sesli & dokunsal kitaplar',c:false},
  {e:'🧸',n:'Organik Oyuncak',d:'Hipoalerjenik, doğal pamuk',c:false},
  {e:'🎨',n:'İlk Sanat Seti',d:'Parmak boyası, oyun hamuru',c:true},
  {e:'🛁',n:'Banyo Oyuncakları',d:'Renkli su oyuncakları',c:false},
  {e:'🎵',n:'Melodik Gece Lambası',d:'Müzikli projeksiyon lambası',c:false},
  {e:'👗',n:'Kıyafet Seti',d:'12–18 aylık, organik kumaş',c:false},
];
const gl=document.getElementById('giftList');
let swipeStart={};
function giftKey(g,index){
  return (g.id||g.n||('gift-'+index)).toString().toLowerCase().replace(/[^a-z0-9ğüşöçıİĞÜŞÖÇ]+/g,'-').replace(/^-+|-+$/g,'') || ('gift-'+index);
}
function selectedGiftKeys(){
  return new Set((giftSelections||[]).map(s=>s.giftKey));
}
function loadGiftSelections(){
  if(!window.TRAVEL_API || !TRAVEL_API.apiBaseUrl || !TRAVEL_API.rsvpToken){
    renderGifts();
    return;
  }
  fetch(TRAVEL_API.apiBaseUrl + '/api/public/invitations/' + encodeURIComponent(TRAVEL_API.rsvpToken) + '/gifts')
    .then(res=>res.ok?res.json():[])
    .then(data=>{giftSelections=Array.isArray(data)?data:[];renderGifts();})
    .catch(()=>renderGifts());
}
function saveGiftSelection(g,index,guestName){
  if(!window.TRAVEL_API || !TRAVEL_API.apiBaseUrl || !TRAVEL_API.rsvpToken){
    giftSelections.push({giftKey:giftKey(g,index),guestName:guestName});
    renderGifts();
    return Promise.resolve();
  }
  return fetch(TRAVEL_API.apiBaseUrl + '/api/public/invitations/' + encodeURIComponent(TRAVEL_API.rsvpToken) + '/gifts', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({giftKey:giftKey(g,index),giftName:g.n,guestName:guestName})
  }).then(res=>{
    if(!res.ok) throw new Error('Hediye kaydedilemedi');
    return res.json();
  }).then(saved=>{
    const key=giftKey(g,index);
    giftSelections=giftSelections.filter(s=>s.giftKey!==key).concat(saved);
    renderGifts();
  });
}
function claimGift(g,index,div){
  if(div.classList.contains('taken'))return;
  const guestName=prompt('"'+g.n+'" hediyesini alacaksanız adınızı yazın:');
  if(!guestName || !guestName.trim())return;
  saveGiftSelection(g,index,guestName.trim()).then(()=>{
    vib([20,10,20]);
    floatEm('✅',div.getBoundingClientRect().left+30,div.getBoundingClientRect().top+20);
  }).catch(()=>alert('Hediye seçimi kaydedilemedi. Lütfen tekrar deneyin.'));
}
function renderGifts(){
  if(!gl)return;
  gl.innerHTML='';
  const taken=selectedGiftKeys();
  gifts.forEach((g,index)=>{
  const key=giftKey(g,index);
  const selection=(giftSelections||[]).find(s=>s.giftKey===key);
  const isTaken=Boolean(selection);
  const div=document.createElement('div');
  div.className='luggage-tag'+(isTaken?' taken':'');
  div.innerHTML=\`<div class="lt-icon">\${g.e}</div>
    <div class="lt-info"><div class="lt-name">\${g.n}</div><div class="lt-desc">\${g.d}</div></div>
    <span class="lt-tag \${isTaken?'done':'open'}">\${isTaken?'ALINDI':'MÜSAİT'}</span>\`;
  if(isTaken && selection && selection.guestName){
    div.title='Secen: '+selection.guestName;
  }
  if(!isTaken){
    // tap to claim
    div.onclick=()=>{
      claimGift(g,index,div);
    };
    // swipe left
    div.addEventListener('touchstart',e=>{swipeStart={x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
    div.addEventListener('touchmove',e=>{
      const dx=e.touches[0].clientX-swipeStart.x;
      const dy=Math.abs(e.touches[0].clientY-swipeStart.y);
      if(Math.abs(dx)>dy&&dx<0)div.style.transform=\`translateX(\${dx}px)\`;
    },{passive:true});
    div.addEventListener('touchend',e=>{
      const dx=e.changedTouches[0].clientX-swipeStart.x;
      if(dx<-70){
        div.style.transform='';
        claimGift(g,index,div);
      } else {div.style.transform='';}
    });
  }
  gl.appendChild(div);
  });
}
loadGiftSelections();

// ── QUIZ ──
const QS=[
  {em:'🗣️',q:"Can'ın ilk söylediği kelime ne oldu?",opts:['Anne','Baba','Dede','Meme'],ok:1,fact:'Can "baba" diyerek herkesi şaşırttı — Mert gözyaşlarını tutamadı! 🥹'},
  {em:'🍽️',q:"Can'ın en sevdiği yiyecek hangisi?",opts:['Muz','Elma püresi','Yoğurt','Havuç'],ok:2,fact:'Yoğurt gördüğünde elleri yavaş yavaş uzanmaya başlıyor! 😄'},
  {em:'🌙',q:'Can kaç aylıkken ilk kez sabaha kadar uyudu?',opts:['3. ay','5. ay','7. ay','4. ay'],ok:3,fact:'4. ayda bir gece tüm gece uyudu — Selin ve Mert bayram etti! 🎉'},
  {em:'🧸',q:"Can'ın vazgeçilmez oyuncağı hangisi?",opts:['Renkli küpler','Tahta araba','Peluş tavşan','Çıngırak'],ok:2,fact:'"Bunny" adını verdiği peluş tavşanından bir an bile ayrılmıyor! 🐰'},
  {em:'😄',q:"Can'ı en çok ne güldürür?",opts:['Köpek sesi','Hapşırma sesi','Gıdıklanmak','Balon patlaması'],ok:1,fact:'Birisi hapşırdığında kahkaha atıyor — her seferinde aynı tepki! 😂'},
  {em:'🚶',q:'Can ilk adımını kaç aylıkken attı?',opts:['10. ay','11. ay','12. ay','9. ay'],ok:0,fact:'10. ayda salona doğru attığı 3 adım tüm aileyi duygulandırdı! 👣'},
  {em:'🌙',q:"Can'ın uyku ritüeli hangisi?",opts:['Ninni söyleme','Araba gezintisi','Emzik + sırt sıvazlama','Müzik kutusu'],ok:2,fact:'Her gece sırtı hafifçe sıvazlanırsa 5 dakikada uyuyor! 💤'},
];
let qIdx=0,qSc=0,qAns=false;
const QL=['A','B','C','D','E','F'];
document.querySelectorAll('.qi-pill').forEach((pill,index)=>{
  if(index===0)pill.textContent='👶 '+QS.length+' Soru';
  if(index===2)pill.textContent='🎯 '+QS.length+' Puan Hedef';
});

function qRender(){
  const q=QS[qIdx];
  document.getElementById('qPF').style.width=(qIdx/QS.length*100)+'%';
  document.getElementById('qPT').textContent=(qIdx+1)+'/'+QS.length;
  // stars
  const st=document.getElementById('qStars');st.innerHTML='';
  QS.forEach((_,i)=>{
    const s=document.createElement('span');s.className='qstar'+(i<qSc?' lit':'');s.textContent='⭐';st.appendChild(s);
  });
  document.getElementById('qEm').textContent=q.em;
  document.getElementById('qTxt').textContent=q.q;
  document.getElementById('qFact').className='q-fact';document.getElementById('qFact').textContent='';
  document.getElementById('qNext').className='q-next';
  const fb=document.getElementById('qFB');fb.className='q-feedback';
  const opts=document.getElementById('qOpts');opts.innerHTML='';
  q.opts.forEach((o,i)=>{
    const b=document.createElement('button');b.className='q-opt';
    b.innerHTML=\`<span class="q-opt-letter">\${QL[i]}</span>\${o}\`;
    b.onclick=()=>qAns2(i,b);opts.appendChild(b);
  });
  qAns=false;
  const card=document.getElementById('qCard');
  card.style.animation='none';
  requestAnimationFrame(()=>{card.style.animation='';document.getElementById('qEm').style.animation='qBounce .5s both'});
}

function qAns2(idx,btn){
  if(qAns)return;qAns=true;
  const q=QS[qIdx];const ok=idx===q.ok;
  [...document.querySelectorAll('.q-opt')].forEach((b,i)=>{
    b.onclick=null;b.style.cursor='default';
    if(i===q.ok)b.classList.add('correct');
    else if(i===idx)b.classList.add('wrong');
  });
  if(ok){qSc++;}
  const fb=document.getElementById('qFB');
  fb.textContent=ok?'DOĞRU':'YANLIŞ';
  fb.className='q-feedback show '+(ok?'ok':'no');
  if(!ok){document.getElementById('qCard').style.animation='shake .3s';setTimeout(()=>document.getElementById('qCard').style.animation='',300);}
  vib(ok?[10,5,10]:40);
  const fact=document.getElementById('qFact');
  fact.textContent='📍 '+q.fact;fact.className='q-fact show';
  const nx=document.getElementById('qNext');
  nx.textContent=qIdx<QS.length-1?'Sonraki Soru ✈':'Sonuçları Gör 🎊';
  nx.className='q-next show';
  // update star
  if(ok){const stars=[...document.querySelectorAll('.qstar')];if(stars[qIdx])stars[qIdx].classList.add('lit');}
}

function qNext(){
  qIdx++;
  if(qIdx>=QS.length){qShowResult();return;}
  const card=document.getElementById('qCard');
  card.style.transition='opacity .2s,transform .2s';
  card.style.opacity='0';card.style.transform='translateX(-12px)';
  setTimeout(()=>{qRender();card.style.opacity='0';card.style.transform='translateX(12px)';
    requestAnimationFrame(()=>{card.style.opacity='1';card.style.transform='none'});},200);
}

function qShowResult(){
  document.getElementById('qGame').style.display='none';
  const res=document.getElementById('qResult');res.className='q-result show';
  document.getElementById('qrScore').innerHTML=qSc+'<span style="font-size:24px;font-weight:300">/'+QS.length+'</span>';
  const pct=qSc/QS.length;
  let title,msg,stamp;
  if(pct===1){title='Mükemmel!';msg='"Sen bu ailenin gerçek bir parçasısın!" 💛';stamp='TAM<br>PUAN'}
  else if(pct>=.7){title='Çok İyi!';msg='"Can\\'ı gerçekten iyi tanıyorsun!" 🌟';stamp='VİZE<br>VERİLDİ'}
  else if(pct>=.4){title='Fena Değil!';msg='"Biraz daha pratik gerekiyor!" 😊';stamp='SINIRLI<br>GİRİŞ'}
  else{title='Yeni Tanışıyorsunuz!';msg='"Bugün Can\\'ı daha yakından tanıyacaksın!" 🎈';stamp='GÜMRÜK<br>TUTUKLANDI'}
  document.getElementById('qrTitle').innerHTML=title;
  document.getElementById('qrMsg').textContent=msg;
  document.getElementById('qrStampTxt').innerHTML=stamp;
}

window.qStart=function(){
  qIdx=0;qSc=0;
  document.getElementById('qIntro').style.display='none';
  document.getElementById('qResult').className='q-result';
  document.getElementById('qGame').style.display='block';
  qRender();
};
window.qRestart=function(){
  qIdx=0;qSc=0;
  document.getElementById('qResult').className='q-result';
  setTimeout(()=>{document.getElementById('qGame').style.display='block';qRender();},100);
};

// CSS shake keyframe for quiz
const styleEl=document.createElement('style');
styleEl.textContent='@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}';
document.head.appendChild(styleEl);

// ── MEMORY WALL ──
const defMems=[
  {n:'Büyükanne Fatma',m:'Canım torunum, seni ilk kucağıma aldığımda dünya durdu. Nice güzel yıllara!'},
  {n:'Teyze Ayşe',m:'1 yıl önce bu dünyanın en tatlı yolcusu geldi aramıza. Seni seviyoruz! 🌿'},
  {n:'Komşumuz Mert',m:'Küçük kahramanın bu özel gününde sevinçle yanınızdayız! ✈'},
];
const mEm=['✈','🌟','📍','🧳','🗺','🎫','⭐','🌸','💛'];
let mList=[];
function jcc(){
  const v=document.getElementById('jM').value.length;
  document.getElementById('jCC').textContent=v+'/200';
}
function addMem(){
  const n=document.getElementById('jN').value.trim();
  const m=document.getElementById('jM').value.trim();
  if(!n||!m)return;
  mList.unshift({n,m});renderMem({n,m},true);
  document.getElementById('jN').value='';document.getElementById('jM').value='';
  document.getElementById('jCC').textContent='0/200';
  vib(20);
}
function renderMem(m,pre){
  const emp=document.getElementById('memEmpty');if(emp)emp.remove();
  const grid=document.getElementById('memGrid');
  const div=document.createElement('div');div.className='mem-note';
  const em=mEm[Math.floor(Math.random()*mEm.length)];
  div.innerHTML=\`<span class="mn-em">\${em}</span><p class="mn-msg">\${m.m}</p><div class="mn-who">\${m.n}</div>\`;
  if(pre&&grid.firstChild)grid.insertBefore(div,grid.firstChild);else grid.appendChild(div);
  mcObs.observe(div);
  requestAnimationFrame(()=>setTimeout(()=>div.classList.add('in'),pre?40:80));
}
defMems.forEach(m=>{mList.push(m);renderMem(m,false)});

// ── FLOAT EMOJI ──
function floatEm(emoji,x,y){
  const el=document.createElement('div');
  el.className='float-emoji';el.textContent=emoji;
  el.style.left=x+'px';el.style.top=y+'px';
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),1400);
}

// ── HAPTIC ──
function vib(ms){if(navigator.vibrate)navigator.vibrate(ms)}

// ── RIPPLE on buttons ──
function addRipple(e){
  const btn=e.currentTarget;
  const rect=btn.getBoundingClientRect();
  const x=(e.touches?e.touches[0].clientX:e.clientX)-rect.left;
  const y=(e.touches?e.touches[0].clientY:e.clientY)-rect.top;
  const r=document.createElement('span');
  r.className='ripple';r.style.cssText=\`width:60px;height:60px;left:\${x-30}px;top:\${y-30}px;position:absolute\`;
  btn.style.position='relative';btn.style.overflow='hidden';
  btn.appendChild(r);setTimeout(()=>r.remove(),500);
}
document.querySelectorAll('.vf-submit,.qi-btn,.qr-btn,.q-next,.j-send,.map-btn-travel').forEach(b=>{
  b.addEventListener('touchstart',addRipple,{passive:true});
  b.addEventListener('mousedown',addRipple);
});

// ── COVER PHOTO PARALLAX ──
(function(){
  const frame=document.getElementById('coverFrame');
  if(!frame)return;
  let ax=0,ay=0,tx=0,ty=0;
  function anim(){
    tx+=(ax-tx)*.08;ty+=(ay-ty)*.08;
    frame.style.transform=\`rotate(-2deg) translate(\${tx*6}px,\${ty*4}px)\`;
    requestAnimationFrame(anim);
  }anim();
  const cover=document.getElementById('cover');
  cover.addEventListener('touchmove',e=>{
    const rect=cover.getBoundingClientRect();
    ax=(e.touches[0].clientX/rect.width-.5)*2;
    ay=(e.touches[0].clientY/rect.height-.5)*2;
  },{passive:true});
  cover.addEventListener('touchend',()=>{ax=0;ay=0});
  cover.addEventListener('mousemove',e=>{
    const rect=cover.getBoundingClientRect();
    ax=(e.clientX/rect.width-.5)*2;ay=(e.clientY/rect.height-.5)*2;
  });
  cover.addEventListener('mouseleave',()=>{ax=0;ay=0});
})();

// ── MRZ CLICK = STAMP EFFECT ──
(function(){
  const mrz=document.getElementById('mrz');
  if(!mrz)return;
  mrz.addEventListener('click',()=>{
    mrz.style.color='var(--red-stamp)';mrz.style.fontWeight='bold';
    vib([10,5,10]);
    setTimeout(()=>{mrz.style.color='';mrz.style.fontWeight=''},600);
    floatEm('✈',mrz.getBoundingClientRect().left+80,mrz.getBoundingClientRect().top);
  });
})();

// ── DOUBLE TAP MEMORY CARDS ──
let lastTap2=0;
document.getElementById('memGrid').addEventListener('touchend',e=>{
  const now=Date.now();
  if(now-lastTap2<300){
    const card=e.target.closest('.mem-note');
    if(card){floatEm('✈',e.changedTouches[0].clientX,e.changedTouches[0].clientY);vib(20);}
  }
  lastTap2=now;
});

/* ══════════════════════════════════════════════════
   ✈️  UÇAN UÇAK — scroll tetikler
══════════════════════════════════════════════════ */
let planeFlying=false,lastScrollY=0;
const flyPlane=document.getElementById('flyPlane');
window.addEventListener('scroll',()=>{
  const sy=window.scrollY;
  const dy=sy-lastScrollY;
  lastScrollY=sy;
  if(Math.abs(dy)>120&&!planeFlying){
    planeFlying=true;
    const pct=sy/(document.body.scrollHeight-window.innerHeight);
    flyPlane.style.setProperty('--plane-y',(20+pct*60)+'%');
    flyPlane.classList.add('flying');
    setTimeout(()=>{flyPlane.classList.remove('flying');planeFlying=false;},2600);
  }
},{passive:true});

/* ══════════════════════════════════════════════════
   📸 PASAPORT DAMGASI — fotoğrafa uzun bas
══════════════════════════════════════════════════ */
let stampTimer;
const stampTarget=document.getElementById('stampTarget');
const stampFx=document.getElementById('stampFx');
if(stampTarget&&stampFx){
  stampTarget.addEventListener('touchstart',()=>{
    stampTimer=setTimeout(()=>{
      stampFx.classList.add('stamping');
      vib([30,20,30]);
      const hint=document.getElementById('stampHint');
      if(hint)hint.style.display='none';
      floatEm('🔴',
        stampTarget.getBoundingClientRect().left+60,
        stampTarget.getBoundingClientRect().top+30
      );
      setTimeout(()=>stampFx.classList.remove('stamping'),800);
    },600);
  },{passive:true});
  stampTarget.addEventListener('touchend',()=>clearTimeout(stampTimer));
  stampTarget.addEventListener('touchmove',()=>clearTimeout(stampTimer));
  // Mouse for desktop
  stampTarget.addEventListener('mousedown',()=>{
    stampTimer=setTimeout(()=>{
      stampFx.classList.add('stamping');vib([30,20,30]);
      setTimeout(()=>stampFx.classList.remove('stamping'),800);
    },600);
  });
  stampTarget.addEventListener('mouseup',()=>clearTimeout(stampTimer));
}

/* ══════════════════════════════════════════════════
   📬 ZARF AÇILMA
══════════════════════════════════════════════════ */
let envOpen=false;
window.openEnvelope=function(){
  if(envOpen)return;envOpen=true;
  const closed=document.getElementById('envClosed');
  const body=document.getElementById('envBody');
  if(!closed)return;
  // Animate closed envelope out
  closed.style.transition='transform .4s cubic-bezier(.34,1.2,.64,1),opacity .35s';
  closed.style.transform='scale(.85) translateY(-10px)';
  closed.style.opacity='0';
  vib([20,10,20,10,30]);
  const rect=closed.getBoundingClientRect();
  ['✉️','💌','🎫','✈️','🌟'].forEach((em,i)=>{
    setTimeout(()=>floatEm(em,rect.left+rect.width/2+(Math.random()-.5)*100,rect.top+40),i*80);
  });
  setTimeout(()=>{
    closed.style.display='none';
    body.style.display='block';
    body.style.opacity='0';body.style.transform='translateY(16px)';
    body.style.transition='opacity .5s,transform .5s cubic-bezier(.16,1,.3,1)';
    requestAnimationFrame(()=>{body.style.opacity='1';body.style.transform='none'});
  },380);
};

/* ══════════════════════════════════════════════════
   🎫 BOARDING PASS KOPAR
══════════════════════════════════════════════════ */
let torn=false;
window.tearTicket=function(){
  if(torn)return;torn=true;
  const perf=document.getElementById('bpPerf');
  const bottom=document.getElementById('bpBottom');
  perf.classList.add('torn');
  perf.innerHTML='<div style="width:100%;border-top:2px solid var(--stamp);opacity:.4"></div>';
  perf.style.cursor='default';
  vib([15,10,25,10,15]);
  setTimeout(()=>{
    bottom.style.display='block';
    bottom.classList.add('revealed');
    floatEm('🎫',perf.getBoundingClientRect().left+80,perf.getBoundingClientRect().top);
  },300);
};

// (sticker sistemi kaldırıldı)

/* ══════════════════════════════════════════════════
   ❤️ TEPKİ SİSTEMİ
══════════════════════════════════════════════════ */
// Sayılar sessionStorage'da tutulur (sayfada görünür, yenilemeyle sıfırlanır)
const reactionData = {};

function react(btn){
  const em = btn.dataset.em;
  const bar = btn.closest('.reaction-btns');
  if(!bar) return;

  // Toggle: aynı emoji tekrar basılırsa geri al
  const wasReacted = btn.classList.contains('reacted');

  // Önce bu barda tüm seçimleri kaldır
  bar.querySelectorAll('.r-btn.reacted').forEach(b=>{
    if(b !== btn){
      b.classList.remove('reacted');
      const cnt = b.querySelector('.r-count');
      const cur = parseInt(cnt.textContent)||0;
      if(cur>0) cnt.textContent = cur-1;
    }
  });

  const countEl = btn.querySelector('.r-count');
  const cur = parseInt(countEl.textContent)||0;

  if(wasReacted){
    // Geri al
    btn.classList.remove('reacted');
    countEl.textContent = Math.max(0, cur-1);
  } else {
    // Ekle
    btn.classList.add('reacted');
    countEl.textContent = cur+1;
    // Burst animasyonu
    const rect = btn.getBoundingClientRect();
    const burst = document.createElement('div');
    burst.className = 'r-burst';
    burst.textContent = em;
    burst.style.left = (rect.left + rect.width/2 - 14) + 'px';
    burst.style.top = (rect.top + rect.height/2 - 14) + 'px';
    document.body.appendChild(burst);
    setTimeout(()=>burst.remove(), 900);
    vib(25);
  }
}

/* ══════════════════════════════════════════════════
   🔢 COUNTDOWN SAYILARINDA TIKTIRMA SESİ (AudioContext)
══════════════════════════════════════════════════ */
function playTick(){
  try{
    const ac=new(window.AudioContext||window.webkitAudioContext)();
    const osc=ac.createOscillator();
    const gain=ac.createGain();
    osc.connect(gain);gain.connect(ac.destination);
    osc.type='square';osc.frequency.value=800;
    gain.gain.setValueAtTime(.04,ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.06);
    osc.start(ac.currentTime);osc.stop(ac.currentTime+.06);
  }catch(e){}
}
// Tıklanabilir countdown boxes
document.querySelectorAll('.cd-box').forEach(box=>{
  box.style.cursor='pointer';
  box.addEventListener('click',()=>{playTick();vib(10);
    box.style.transform='scale(.92)';setTimeout(()=>box.style.transform='',150);
  });
});

/* ══════════════════════════════════════════════════
   🗺️ SCROLL PARALLAX — map grid kayar
══════════════════════════════════════════════════ */
window.addEventListener('scroll',()=>{
  const sy=window.scrollY;
  document.body.style.backgroundPosition=\`\${sy*.02}px \${sy*.015}px\`;
},{passive:true});

/* ══════════════════════════════════════════════════
   💬 BARIŞ MESAJ KARTLARI — sallanma efekti
══════════════════════════════════════════════════ */
document.querySelectorAll('.mem-note').forEach((card,i)=>{
  card.style.cursor='pointer';
  card.addEventListener('click',()=>{
    card.style.animation='none';
    requestAnimationFrame(()=>{
      card.style.animation='cardWobble .4s ease-out';
      vib(15);
      floatEm(mEm[i%mEm.length],card.getBoundingClientRect().left+30,card.getBoundingClientRect().top);
    });
    setTimeout(()=>card.style.animation='',400);
  });
});
const cardWobbleStyle=document.createElement('style');
cardWobbleStyle.textContent='@keyframes cardWobble{0%,100%{transform:none}25%{transform:rotate(-4deg) scale(1.04)}75%{transform:rotate(4deg) scale(1.04)}}';
document.head.appendChild(cardWobbleStyle);

/* ══════════════════════════════════════════════════
   🎯 TİMLİNE FOTOĞRAFI TILT — 3D hover
══════════════════════════════════════════════════ */
document.querySelectorAll('.tl-photo-slot').forEach(slot=>{
  slot.addEventListener('touchmove',e=>{
    const rect=slot.getBoundingClientRect();
    const tx=(e.touches[0].clientX-rect.left)/rect.width-.5;
    const ty=(e.touches[0].clientY-rect.top)/rect.height-.5;
    slot.style.transform=\`rotate(\${slot.parentElement.classList.contains('right')?1:-1}deg) rotateY(\${tx*15}deg) rotateX(\${-ty*10}deg) scale(1.04)\`;
  },{passive:true});
  slot.addEventListener('touchend',()=>{
    slot.style.transition='transform .4s';
    slot.style.transform=slot.parentElement.classList.contains('right')?'rotate(1deg)':'rotate(-1deg)';
  });
  slot.addEventListener('mousemove',e=>{
    const rect=slot.getBoundingClientRect();
    const tx=(e.clientX-rect.left)/rect.width-.5;
    const ty=(e.clientY-rect.top)/rect.height-.5;
    slot.style.transform=\`rotate(\${slot.parentElement.classList.contains('right')?1:-1}deg) rotateY(\${tx*15}deg) rotateX(\${-ty*10}deg) scale(1.04)\`;
  });
  slot.addEventListener('mouseleave',()=>{
    slot.style.transition='transform .4s';
    slot.style.transform=slot.parentElement.classList.contains('right')?'rotate(1deg)':'rotate(-1deg)';
  });
});

/* ══════════════════════════════════════════════════
   🎪 COVER — CONFETTI at page load
══════════════════════════════════════════════════ */
(function(){
  const canvas=document.createElement('canvas');
  canvas.style.cssText='position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0;transition:opacity .3s';
  document.body.appendChild(canvas);
  const ctx=canvas.getContext('2d');
  canvas.width=window.innerWidth;canvas.height=window.innerHeight;
  const cols=['#C9A96E','#B5813A','#C0392B','#7A9E7E','#F2EDE4','#8B4513'];
  const pieces=Array.from({length:40},()=>({
    x:Math.random()*canvas.width,y:-20,
    vx:(Math.random()-.5)*2,vy:Math.random()*2+.8,
    rot:Math.random()*360,vr:(Math.random()-.5)*5,
    w:Math.random()*8+3,h:Math.random()*5+2,
    color:cols[Math.floor(Math.random()*cols.length)],
    opacity:1,shape:Math.random()>.5?'✈':'rect'
  }));
  setTimeout(()=>{canvas.style.opacity='1';let run=true;
    function draw(){
      if(!run)return;
      ctx.clearRect(0,0,canvas.width,canvas.height);
      pieces.forEach(p=>{
        p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.vy+=.04;p.opacity-=.005;
        if(p.opacity<0)return;
        ctx.save();ctx.globalAlpha=p.opacity;ctx.translate(p.x,p.y);ctx.rotate(p.rot*Math.PI/180);
        if(p.shape==='✈'){ctx.font='14px serif';ctx.fillText('✈',0,0);}
        else{ctx.fillStyle=p.color;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);}
        ctx.restore();
      });
      requestAnimationFrame(draw);
    }
    draw();
    setTimeout(()=>{run=false;canvas.style.opacity='0';setTimeout(()=>canvas.remove(),400)},2800);
  },600);
})();

/* ══════════════════════════════════════════════════
   📍 SEYAHAT ROTASI — zaman sayfasında animasyonlu çizgi
══════════════════════════════════════════════════ */
(function(){
  const mapCard=document.querySelector('.map-card');
  if(!mapCard)return;
  const obs=new IntersectionObserver(en=>{
    if(!en[0].isIntersecting)return;
    // Animate the grid card entry
    mapCard.style.transform='translateY(20px)';mapCard.style.opacity='0';
    mapCard.style.transition='transform .6s cubic-bezier(.16,1,.3,1),opacity .6s';
    setTimeout(()=>{mapCard.style.transform='none';mapCard.style.opacity='1';},100);
    obs.disconnect();
  },{threshold:.2});
  obs.observe(mapCard);
})();

<\/script>
</body>
</html>
`,q=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"],I=["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"],M=["a","e","ı","i","o","ö","u","ü"];function N(e){return e.toLocaleLowerCase("tr-TR")}function g(e){return e.toLocaleUpperCase("tr-TR")}function F(e){const n=[...N(e)];for(let t=n.length-1;t>=0;t-=1)if(M.includes(n[t]))return n[t];return"a"}function J(e){const n=F(e);return n==="e"||n==="i"?"i":n==="o"||n==="u"?"u":n==="ö"||n==="ü"?"ü":"ı"}function b(e,n){const t=e.trim();if(!t)return"";const i=J(t),a=[...t],o=N(a[a.length-1]??""),r=M.includes(o);return n==="dative"?`${t}'${r?"y":""}${i==="ı"||i==="u"?"a":"e"}`:n==="possessive"?`${t}'${r?"n":""}${i}n`:`${t}'${r?"y":""}${i}`}function Y(e){return`${g(e).replace(/[^A-ZÇĞİÖŞÜ]/g,"").slice(0,3)||"CAN"}-01`}function B(e,n){return g(e||n).replace(/Ğ/g,"G").replace(/Ü/g,"U").replace(/Ş/g,"S").replace(/İ/g,"I").replace(/Ö/g,"O").replace(/Ç/g,"C").replace(/[^A-Z]/g,"").slice(0,3)||n}function Q(e){return`${g(e).replace(/Ğ/g,"G").replace(/Ü/g,"U").replace(/Ş/g,"S").replace(/İ/g,"I").replace(/Ö/g,"O").replace(/Ç/g,"C").replace(/[^A-Z\s]/g,"").trim().replace(/\s+/g,"<<")||"CAN"}<<<<<<<<<<<<<<<<<<<<<<<<`}function v(e){return e.replace(/\\/g,"\\\\").replace(/</g,"\\x3C").replace(/\r/g,"\\r").replace(/\n/g,"\\n").replace(/[\u2028]/g,"\\u2028").replace(/[\u2029]/g,"\\u2029")}function d(e){return v(e).replace(/'/g,"\\'")}function j(e){return v(e).replace(/"/g,'\\"')}function U(e){return(JSON.stringify(e)??"null").replace(/</g,"\\u003c")}function P(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Z(e){return(Array.isArray(e.giftItems)&&e.giftItems.length?e.giftItems:[{id:"book-set",emoji:"📚",name:"Bebek Kitap Seti",description:"Sesli ve dokunsal kitaplar"},{id:"organic-toy",emoji:"🧸",name:"Organik Oyuncak",description:"Doğal pamuk oyuncak"},{id:"art-set",emoji:"🎨",name:"İlk Sanat Seti",description:"Parmak boyası ve oyun hamuru"},{id:"bath-toys",emoji:"🛁",name:"Banyo Oyuncakları",description:"Renkli su oyuncakları"},{id:"night-light",emoji:"🎵",name:"Melodik Gece Lambası",description:"Müzikli projeksiyon lambası"},{id:"clothes-set",emoji:"👕",name:"Kıyafet Seti",description:"Yaşa uygun rahat takım"}]).map((t,i)=>{var a,o,r,l;return{id:((a=t.id)==null?void 0:a.trim())||`gift-${i+1}`,e:((o=t.emoji)==null?void 0:o.trim())||"🎁",n:((r=t.name)==null?void 0:r.trim())||`Hediye ${i+1}`,d:((l=t.description)==null?void 0:l.trim())||"",c:!1}}).filter(t=>t.n.trim().length>0)}function C(e,n){var a,o;const t=e.miniGame;if(!t||!Array.isArray(t.questions)||t.questions.length===0)return null;const i=t.questions.map((r,l)=>{var p;const c=Array.isArray(r.options)?r.options.map(y=>y.trim()).filter(Boolean):[];return!((p=r.prompt)!=null&&p.trim())||c.length<2?null:{em:["🧳","✈️","🎫","🗺️","🎈","⭐"][l%6],q:r.prompt.trim(),opts:c,ok:typeof r.correctIndex=="number"&&r.correctIndex>=0&&r.correctIndex<c.length?r.correctIndex:0,fact:`${n} hakkında tatlı bir cevap daha öğrendik.`}}).filter(Boolean);return i.length===0?null:{title:((a=t.title)==null?void 0:a.trim())||`${n} testi`,subtitle:((o=t.subtitle)==null?void 0:o.trim())||"Bu yolculuk testini birlikte çözelim.",questions:i}}function A(e,n){if(!e)return"";const t=new Date(e);if(isNaN(t.getTime()))return"";switch(n){case"long":return`${t.getDate()} ${q[t.getMonth()]} ${t.getFullYear()}`;case"short":return`${t.getDate()} ${q[t.getMonth()].slice(0,3)} ${t.getFullYear()}`;case"day":return String(t.getDate());case"month":return`${q[t.getMonth()]} ${t.getFullYear()}`;case"dayName":return I[t.getDay()];case"time":return`Saat ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`;default:return""}}function E(e,n){var K,O,H,f,R,T;const i=new DOMParser().parseFromString(e,"text/html"),a=((K=n.childName)==null?void 0:K.trim())||"Can",o=b(a,"possessive"),r=b(a,"accusative"),l=b(a,"dative"),c=Y(a),p=((O=n.childAge)==null?void 0:O.trim())||"1",y=((H=n.childBirthYear)==null?void 0:H.trim())||"2024",V=((f=n.routeFrom)==null?void 0:f.trim())||"İstanbul",S=((R=n.routeTo)==null?void 0:R.trim())||"Eğlence",z=((T=n.travelInviteMessage)==null?void 0:T.trim())||`${a} ${p} yaşına girdi ve sizi bu büyük yolculuğa davet ediyor.`,W=Z(n),k=C(n,a),G={childName:a,childNameUpper:g(a),childPossessive:o,childAccusative:r,childDative:l,childJourneyTitle:`${o} İlk Yolculuğu`,childJourneyTitleWithIcon:`${o} İlk Yolculuğu ✈️`,childTravelCode:c,childMrzLine:Q(a),childRsvpYes:`${a} sizi görmekten çok mutlu olacak!`,childAge:p,childAgePadded:p.padStart(2,"0"),childAgeLabel:`${p} yaş`,childAgeBadge:`${p} YAŞ`,childAgeVoyage:`${p}. Yaş Seferi`,childBirthdayLabel:`${p}. Doğum Günü`,childBirthYear:y,travelInviteMessage:z,routeFrom:V,routeTo:S,routeFromCode:B(V,"IST"),routeToCode:B(S,"EGL"),partyDateLong:A(n.partyDate,"long"),partyDateShort:A(n.partyDate,"short"),partyDay:A(n.partyDate,"day"),partyMonth:A(n.partyDate,"month"),partyDayName:A(n.partyDate,"dayName"),partyTime:A(n.partyDate,"time"),venueName:n.venueName??"",venueAddress:n.venueAddress??"",contactPhone:n.contactPhone??""};Object.entries(G).forEach(([m,x])=>{x&&i.querySelectorAll(`[data-field="${m}"]`).forEach(u=>{u.textContent=x})}),[["covImg",n.photoCover],["tli1",n.photoTimeline1],["tli3",n.photoTimeline3],["tli5",n.photoTimeline5]].forEach(([m,x])=>{if(!x)return;const u=i.getElementById(m);u&&(u.src=x)});let s=`<!DOCTYPE html>${i.documentElement.outerHTML}`;if(s=s.replace("</head>",'<style id="travel-locked-builder-media">.tl-photo-slot input[type=file]{display:none!important}</style></head>'),n.partyDate){const m=d(n.partyDate);s=s.replace(/const party=new Date\('[^']*'\)/,()=>`const party=new Date('${m}')`)}if(n.childBirthDate){const m=d(n.childBirthDate);s=s.replace(/const birthDate=new Date\('[^']*'\)/,()=>`const birthDate=new Date('${m}T12:00:00')`)}return s=s.replace("document.getElementById('okSub').textContent='Can sizi görmekten çok mutlu olacak! ✈';",()=>`document.getElementById('okSub').textContent='${d(a)} sizi görmekten çok mutlu olacak! ✈';`).replace(`document.getElementById('okSub').textContent="Can'a sevgilerini iletiyoruz ✉️";`,()=>`document.getElementById('okSub').textContent="${j(l)} sevgilerini iletiyoruz ✉️";`).replace(/q:"Can'ın/g,()=>`q:"${j(o)}`).replace(/q:'Can kaç/g,()=>`q:'${d(a)} kaç`).replace(/q:"Can'ı/g,()=>`q:"${j(r)}`).replace(/q:'Can ilk/g,()=>`q:'${d(a)} ilk`).replace(/fact:'Can "baba"/g,()=>`fact:'${d(a)} "baba"`).replace(`msg='"Can\\'ı gerçekten iyi tanıyorsun!" 🌟'`,()=>`msg='"${d(r)} gerçekten iyi tanıyorsun!" 🌟'`).replace(`msg='"Bugün Can\\'ı daha yakından tanıyacaksın!" 🎈'`,()=>`msg='"Bugün ${d(r)} daha yakından tanıyacaksın!" 🎈'`),s=s.replace(/const gifts=\[[\s\S]*?\];\s*const gl=document\.getElementById\('giftList'\);/,()=>`const gifts=${U(W)};
window.TRAVEL_API=${U({apiBaseUrl:n.apiBaseUrl??"",rsvpToken:n.rsvpToken??""})};
let giftSelections=[];
const gl=document.getElementById('giftList');`),k&&(s=s.replace(/<div class="cc-title">[\s\S]*?<\/div>\s*<\/div>\s*<div class="cc-body">/,()=>`<div class="cc-title">${P(k.title)}</div>
    </div>
    <div class="cc-body">`).replace(/<p style="font-family:'Playfair Display',serif;font-style:italic;font-size:16px;color:var\(--muted\);margin-bottom:20px;line-height:1\.6">[\s\S]*?<\/p>/,()=>`<p style="font-family:'Playfair Display',serif;font-style:italic;font-size:16px;color:var(--muted);margin-bottom:20px;line-height:1.6">${P(k.subtitle)}</p>`).replace(/const QS=\[[\s\S]*?\];\s*let qIdx=0,qSc=0,qAns=false;/,()=>`const QS=${U(k.questions)};
let qIdx=0,qSc=0,qAns=false;`)),s}const L='<style id="preview-skip-intro">#intro{display:none!important}html.intro-active{overflow:auto!important}</style>',X='<style id="preview-hide-scrollbar">::-webkit-scrollbar{display:none!important}html,body{scrollbar-width:none!important;-ms-overflow-style:none!important}</style>';function $(e){const n=(e==null?void 0:e.map(t=>t.trim()).filter(Boolean))??[];return n.length?`<style id="preview-hidden-sections">${n.join(",")}{display:none!important}</style>`:""}function tn({data:e,className:n,style:t,skipIntro:i,hideScrollbar:a,extraCss:o,hiddenSelectors:r}){const l=h.useMemo(()=>{let c=E(D,e);i&&(c=c.replace("</head>",`${L}</head>`)),a&&(c=c.replace("</head>",`${X}</head>`));const p=$(r);return p&&(c=c.replace("</head>",`${p}</head>`)),o&&(c=c.replace("</head>",`<style>${o}</style></head>`)),c},[e,i,a,o,r]);return w.jsx("iframe",{srcDoc:l,sandbox:"allow-scripts allow-same-origin",className:n,style:{border:"none",...t},title:"Davetiye Önizleme"})}export{tn as InvitationFrame};
