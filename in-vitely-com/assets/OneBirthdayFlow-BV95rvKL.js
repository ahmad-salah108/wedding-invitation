import{r as f,j as e}from"./vendor-react-DqIFySmy.js";import{r as G}from"./rsvpAlreadyResponded-BdtHhRWd.js";import{N as O,O as Y,P as F}from"./useBuilderStore-DqeTWbmV.js";import"./index-CB9hh0-0.js";import"./eventTime-C8pg_ebY.js";import"./miniGameResultService-x4HCHBoF.js";import"./themes-D6CFxGut.js";import"./themeBehaviorRegistry-Cpxna2jh.js";import"./themeManifest-CvVbbt6q.js";import"./singlePageThemes-plxtv8cO.js";import"./musicLibrary-BxvZkHG9.js";import"./babyShowerLittleCaptainPreview-BknNDqZS.js";/*! Invitely — in-vitely.com | Copyright (c) 2026 Yusuf Bilge Özpolat, Ceren Ünlü. Tüm hakları saklıdır / All rights reserved. Bu dosyanın kopyalanması, değiştirilerek veya marka adı değiştirilerek yeniden yayınlanması yasaktır. Unauthorised copying or redeployment is prohibited. destek@in-vitely.com */const R="/themes/babyshower/one-background.jpg",P=[{top:"4%",left:"-22%",w:"70cqw",c:"rgba(238,160,183,.75)",b:"14px",dx:"-60cqw",dy:"-26cqh",cd:".06s"},{top:"16%",left:"55%",w:"66cqw",c:"rgba(240,168,189,.75)",b:"14px",dx:"58cqw",dy:"-14cqh",cd:".1s"},{top:"42%",left:"-18%",w:"64cqw",c:"rgba(236,152,176,.7)",b:"15px",dx:"-62cqw",dy:"2cqh",cd:".04s"},{top:"50%",left:"58%",w:"62cqw",c:"rgba(239,163,185,.72)",b:"14px",dx:"60cqw",dy:"12cqh",cd:".12s"},{top:"78%",left:"-12%",w:"72cqw",c:"rgba(235,148,173,.75)",b:"15px",dx:"-45cqw",dy:"40cqh",cd:".08s"},{top:"-2%",left:"8%",w:"58cqw",c:"rgba(255,246,249,.97)",b:"6px",dx:"-30cqw",dy:"-34cqh",cd:"0s"},{top:"10%",left:"44%",w:"54cqw",c:"rgba(255,242,246,.96)",b:"7px",dx:"48cqw",dy:"-24cqh",cd:".07s"},{top:"26%",left:"-6%",w:"60cqw",c:"rgba(255,244,248,.97)",b:"6px",dx:"-52cqw",dy:"-10cqh",cd:".03s"},{top:"36%",left:"40%",w:"56cqw",c:"rgba(255,247,250,.96)",b:"7px",dx:"50cqw",dy:"4cqh",cd:".09s"},{top:"52%",left:"6%",w:"62cqw",c:"rgba(255,243,247,.97)",b:"6px",dx:"-46cqw",dy:"18cqh",cd:".02s"},{top:"64%",left:"44%",w:"58cqw",c:"rgba(255,246,249,.96)",b:"7px",dx:"48cqw",dy:"30cqh",cd:".05s"},{top:"80%",left:"10%",w:"66cqw",c:"rgba(255,244,248,.97)",b:"6px",dx:"-30cqw",dy:"44cqh",cd:".1s"},{top:"84%",left:"52%",w:"60cqw",c:"rgba(255,247,250,.97)",b:"7px",dx:"40cqw",dy:"42cqh",cd:".04s"},{top:"20%",left:"22%",w:"30cqw",c:"rgba(255,252,253,.98)",b:"5px",dx:"-16cqw",dy:"-26cqh",cd:".08s"},{top:"58%",left:"34%",w:"28cqw",c:"rgba(255,251,253,.96)",b:"5px",dx:"14cqw",dy:"16cqh",cd:".06s"}];function _({data:t,lang:o,showLocation:g=!0,startOpen:h=!1}){const l=F(o),[d,y]=f.useState(h),[w,v]=f.useState(h),c=O(t.age,o),q=c.trim()!==""&&c!==t.age.trim(),u=`${t.babyName}${Y(t.babyName,o)}`,p=Math.min(1,3.2/Math.max(3.2,c.length)),z=`min(calc(${(42*p).toFixed(1)} * var(--u, 3.9px)), calc(${(42*p/2.167).toFixed(2)} * var(--uh, 8.44px)), ${Math.round(235*p)}px)`,m=t.age.trim().length>1?.72:1,N=`min(calc(${(52*m).toFixed(1)} * var(--u, 3.9px)), calc(${(52*m/2.167).toFixed(2)} * var(--uh, 8.44px)), ${Math.round(320*m)}px)`,k=Math.max(.5,Math.min(1,8.5/Math.max(8.5,u.length))),j=`min(calc(${(12.5*k).toFixed(2)} * var(--u, 3.9px)), calc(${(12.5*k/2.167).toFixed(2)} * var(--uh, 8.44px)), ${Math.round(58*k)}px)`,S=o!=="tr"?`${(a=>{const i=parseInt(a,10);if(Number.isNaN(i))return a;const s=i%10,n=i%100,r=n>=11&&n<=13?"th":s===1?"st":s===2?"nd":s===3?"rd":"th";return`${i}${r}`})(t.age)} ${l.partyLabel}`:`${t.age}. ${l.partyLabel}`;function $(){d||(y(!0),window.setTimeout(()=>v(!0),1800))}const x=f.useRef(null);return f.useLayoutEffect(()=>{const a=x.current;if(!a)return;const i=(n,r)=>{n>0&&a.style.setProperty("--u",`${n/100}px`),r>0&&a.style.setProperty("--uh",`${r/100}px`)};i(a.offsetWidth,a.offsetHeight);const s=new ResizeObserver(n=>{var b;const r=(b=n[0])==null?void 0:b.contentRect;r&&i(r.width,r.height)});return s.observe(a),()=>s.disconnect()},[]),e.jsxs("div",{ref:x,className:"fk-root","data-open":d?"1":"0",children:[e.jsx("style",{children:M}),e.jsx("div",{className:"fk-bg",style:{backgroundImage:`url(${R})`},"aria-hidden":!0}),e.jsx("div",{className:"fk-wash","aria-hidden":!0}),t.photoUrl?e.jsx("img",{className:"fk-photo fk-rev",src:t.photoUrl,alt:"","aria-hidden":!0,style:{"--d":"2.4s"}}):null,e.jsxs("div",{className:"fk-stage",children:[e.jsx("span",{className:"fk-spark fk-rev",style:{top:"33%",left:"87%","--d":"5.7s","--tw":"0s"},"aria-hidden":!0,children:"✦"}),e.jsx("span",{className:"fk-spark fk-rev",style:{top:"50%",left:"40%",fontSize:"11px","--d":"5.9s","--tw":"1.1s"},"aria-hidden":!0,children:"✦"}),e.jsx("span",{className:"fk-spark fk-rev",style:{top:"64%",left:"83%",fontSize:"13px","--d":"6.1s","--tw":"2s"},"aria-hidden":!0,children:"✦"}),q&&e.jsx("div",{className:"fk-script fk-rev",style:{fontSize:z,"--d":"2.8s"},children:c}),e.jsx("div",{className:"fk-age fk-rev",style:{fontSize:N,"--d":"3.6s"},children:t.age}),e.jsx("div",{className:"fk-name fk-rev",style:{fontSize:j,"--d":"4.3s"},children:u}),e.jsx("div",{className:"fk-sub fk-rev",style:{"--d":"4.6s"},children:S}),t.message?e.jsx("p",{className:"fk-msg fk-rev",style:{"--d":"5.0s"},children:G(t.message)}):null,e.jsxs("div",{className:"fk-when fk-rev",style:{"--d":"5.3s"},children:[e.jsxs("div",{className:"fk-when-row",children:[e.jsx("span",{className:"fk-when-side",children:t.dateMonth}),e.jsx("span",{className:"fk-when-line","aria-hidden":!0}),e.jsx("span",{className:"fk-when-day",children:t.dateDay}),e.jsx("span",{className:"fk-when-line","aria-hidden":!0}),e.jsx("span",{className:"fk-when-side",children:t.dateYear})]}),e.jsxs("div",{className:"fk-when-time",children:[l.timeLabel," ",t.time]}),g&&e.jsxs("a",{className:"fk-when-loc",href:t.venueMapUrl||void 0,target:"_blank",rel:"noreferrer",children:[e.jsx("span",{className:"fk-pin","aria-hidden":!0,children:e.jsxs("svg",{viewBox:"0 0 24 24",width:"13",height:"13",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[e.jsx("path",{d:"M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"}),e.jsx("circle",{cx:"12",cy:"10",r:"2.4"})]})}),e.jsx("span",{className:"fk-when-venue",children:t.venueName})]})]})]}),!w&&e.jsxs("button",{type:"button",className:`fk-gate${d?" is-closing":""}`,onClick:$,children:[e.jsx("span",{className:"fk-clouds","aria-hidden":!0,children:P.map((a,i)=>e.jsx("span",{className:"fk-cloud",style:{top:a.top,left:a.left,width:a.w,"--c":a.c,"--b":a.b,"--dx":a.dx,"--dy":a.dy,"--cd":a.cd,"--dur":`${7+i%4}s`}},i))}),e.jsxs("span",{className:"fk-gate-pill",children:[e.jsx("span",{className:"fk-gate-dot","aria-hidden":!0}),l.tapHint]})]})]})}const M=`
.fk-root{position:absolute;inset:0;overflow:hidden;background:#f6f3ee;
  font-family:'Jost','DM Sans',system-ui,sans-serif;color:#c56b82;-webkit-tap-highlight-color:transparent;
  /* cqw/cqh: tema gömüldüğü çerçeveye göre orantılı ölçeklensin (vitrin/modal/kart). */
  container-type:size}
.fk-bg{position:absolute;inset:0;background-size:cover;background-position:center top;z-index:0}
/* Bulutlar dağılınca önce kurdele/zemin nefes alır gibi yavaşça belirir. */
.fk-root[data-open="1"] .fk-bg{animation:fkBgIn 3.1s cubic-bezier(.45,.05,.25,1) .4s both}
@keyframes fkBgIn{from{opacity:0;transform:scale(1.06);filter:blur(8px)}to{opacity:1;transform:scale(1);filter:blur(0)}}
.fk-wash{position:absolute;inset:0;background:linear-gradient(180deg,rgba(246,243,238,0) 55%,rgba(233,160,177,0.10) 100%);z-index:1}

/* Opsiyonel bebek kesimi — "One" ve "1" filigranının ARKASINDA (z-1), sağa
   kaçık ve alt kenardan taşarak "kağıda yapıştırılmış sticker" hissi verir.
   Görsel zaten şeffaf PNG + feather'lı kenarlı; hafif drop-shadow ile kaldırılır. */
/* Golge + beyaz die-cut kenarlik PNG'ye gomulu (arka plandan bagimsiz gorunsun);
   burada yalnizca hafif doygunluk ayari.
   Genislik YUZDE ile (container-query birimi DEGIL): builder onizlemesi PhoneFrame
   icinde zoom kullaniyor ve iOS WebKit'te zoom + cqw/cqh yanlis cozulup foto'yu
   kucultuyordu. Yuzde, containing block'a (.fk-root) gore cozulur ve zoom altinda
   tutarlidir (top/right zaten yuzde). */
.fk-photo{position:absolute;z-index:1;top:21%;right:-2%;
  width:64%;height:auto;pointer-events:none;filter:saturate(.98)}

.fk-stage{position:absolute;inset:0;z-index:2}

/* "One" — kocaman, açık pembe; yukarıda ve belirgin çapraz akar. */
.fk-script{position:absolute;top:30%;left:22%;z-index:2;rotate:-14deg;transform-origin:left center;
  font-family:'Parisienne','Great Vibes',cursive;color:#f3b7c7;
  font-size:min(42cqw, 19.38cqh, 235px);line-height:.8;white-space:nowrap;
  text-shadow:0 2px 18px rgba(240,160,185,0.18)}
/* "1" — filigran: isim kilidinin ARKASINDA, açık tonda ve ortalanmış.
   Yazılar rakamın üzerine yazılmış gibi okunur. */
.fk-age{position:absolute;top:50%;left:0;right:0;z-index:2;text-align:center;
  font-family:'Parisienne','Great Vibes',cursive;color:rgba(238,135,160,.32);
  font-size:min(56cqw, 25.84cqh, 345px);line-height:.72;font-weight:400}
/* Bebeğin adı — büyük el yazısı, filigran rakamın üzerinde. */
.fk-name{position:absolute;top:59.2%;left:6%;right:6%;z-index:4;text-align:center;
  font-family:'Parisienne','Great Vibes',cursive;color:#e087a0;
  line-height:1;white-space:nowrap;
  text-shadow:0 1px 0 rgba(246,243,238,.75),0 2px 14px rgba(233,130,158,0.16)}
/* "1. YAŞ PARTİSİ" — ismin altında zarif, harf aralıklı alt başlık. */
.fk-sub{position:absolute;top:67.8%;left:8%;right:8%;z-index:4;text-align:center;
  display:flex;align-items:center;justify-content:center;gap:10px;
  font-family:'Jost',sans-serif;color:#c48b98;text-transform:uppercase;
  font-size:min(3.4cqw, 1.57cqh, 15px);letter-spacing:.32em;padding-left:.32em;white-space:nowrap;
  text-shadow:0 1px 0 rgba(246,243,238,.75)}
.fk-sub::before,.fk-sub::after{content:"";flex:0 0 22px;height:1px;
  background:linear-gradient(90deg,transparent,rgba(197,107,130,.45))}
.fk-sub::after{background:linear-gradient(90deg,rgba(197,107,130,.45),transparent)}
/* Opsiyonel davet mesajı — küme ile bar arasını doldurur. */
.fk-msg{position:absolute;top:74%;left:14%;right:14%;z-index:4;margin:0;text-align:center;
  font-family:'Jost',sans-serif;font-style:italic;color:#c08795;
  font-size:min(3.3cqw, 1.52cqh, 15px);line-height:1.45;letter-spacing:.02em}

/* Parıltı aksanları */
.fk-spark{position:absolute;z-index:4;color:#f2aabf;font-size:16px;line-height:1}
.fk-root[data-open="1"] .fk-spark{animation:fkRise .9s cubic-bezier(.22,1,.36,1) both,
  fkTwinkle 2.8s ease-in-out calc(var(--d,0s) + var(--tw,0s) + .9s) infinite;animation-delay:var(--d,0s),calc(var(--d,0s) + var(--tw,0s) + .9s)}
@keyframes fkTwinkle{0%,100%{opacity:.9;scale:1}50%{opacity:.35;scale:.72}}

/* Tarih · saat · konum — kutusuz, kağıt üstünde klasik davetiye dizgisi */
.fk-when{position:absolute;left:5.5%;right:5.5%;bottom:calc(env(safe-area-inset-bottom,0px) + 5.6cqh);
  z-index:4;display:flex;flex-direction:column;align-items:center;gap:min(7px,0.75cqh);text-align:center}
.fk-when-row{display:flex;align-items:center;justify-content:center;gap:16px}
.fk-when-side{font-family:'Jost',sans-serif;font-size:min(12px,2.8cqw,1.3cqh);letter-spacing:.3em;padding-left:.3em;
  text-transform:uppercase;color:#c98a99;min-width:16.7cqw}
.fk-when-line{width:1px;height:min(44px,4.7cqh);
  background:linear-gradient(180deg,transparent,rgba(197,107,130,.5),transparent)}
.fk-when-day{font-family:'Parisienne','Great Vibes',cursive;font-size:min(50px,11.6cqw,5.36cqh);line-height:1;
  color:#e087a0;min-width:64px}
.fk-when-time{font-family:'Parisienne','Great Vibes',cursive;font-size:min(22px,5.1cqw,2.36cqh);color:#dd8ba2;line-height:1.1}
.fk-when-loc{display:inline-flex;align-items:center;gap:6px;max-width:100%;
  text-decoration:none;color:#bd7f8e;font-family:'Jost',sans-serif;font-size:13.5px;
  letter-spacing:.05em;padding-bottom:2px;border-bottom:1px dashed rgba(197,107,130,.4)}
.fk-when-venue{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fk-pin{display:inline-flex;color:#d193a3;flex:0 0 auto}

/* Reveal — kapı açılınca öğeler sırayla, blur'dan netleşerek belirir */
.fk-rev{opacity:0;transform:translateY(16px)}
.fk-root[data-open="1"] .fk-rev{animation:fkRise 1.35s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,0s)}
/* "One": kendi ekseninde soldan ağır ağır süzülüp mürekkep gibi netleşir. */
.fk-root[data-open="1"] .fk-script{animation:fkWord 2.1s cubic-bezier(.22,1,.36,1) both,
  fkFloat 7s ease-in-out infinite;animation-delay:var(--d,0s),calc(var(--d,0s) + 2.2s)}
/* "1": hafif taşmalı (overshoot) yerine oturur. */
.fk-root[data-open="1"] .fk-age{animation:fkNum 1.7s cubic-bezier(.3,1.25,.45,1) both,
  fkFloat 8s ease-in-out infinite;animation-delay:var(--d,0s),calc(var(--d,0s) + 1.8s)}
@keyframes fkRise{from{opacity:0;transform:translateY(16px);filter:blur(5px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
@keyframes fkWord{0%{opacity:0;transform:translateX(-30px) translateY(8px) scale(.94);filter:blur(12px)}
  60%{opacity:1}100%{opacity:1;transform:none;filter:blur(0)}}
@keyframes fkNum{0%{opacity:0;transform:translateY(36px) scale(.76);filter:blur(14px)}
  62%{opacity:1;transform:translateY(-7px) scale(1.05);filter:blur(0)}
  100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}}
@keyframes fkFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}

/* Tap-to-open kapı — pembe bulut örtüsü */
.fk-gate{position:absolute;inset:0;z-index:5;border:none;cursor:pointer;overflow:hidden;
  background:linear-gradient(180deg,#fbdde6 0%,#f4bfd0 45%,#eba8be 100%);
  display:flex;flex-direction:column;align-items:center;justify-content:flex-end;
  padding-bottom:calc(env(safe-area-inset-bottom,0px) + 16cqh);gap:18px}
.fk-clouds{position:absolute;inset:0;pointer-events:none}
/* Klasik bulut silüeti: yuvarlak gövde + üstünde iki kabarık lob */
.fk-cloud{position:absolute;aspect-ratio:2.7;border-radius:999px;background:var(--c);
  filter:blur(var(--b,7px));will-change:transform,opacity;
  animation:fkDrift var(--dur,8s) ease-in-out var(--cd,0s) infinite alternate}
.fk-cloud::before,.fk-cloud::after{content:"";position:absolute;background:inherit;border-radius:50%}
.fk-cloud::before{width:46%;aspect-ratio:1;left:11%;bottom:32%}
.fk-cloud::after{width:62%;aspect-ratio:1;right:5%;bottom:22%}
@keyframes fkDrift{from{transform:translate(-8px,3px)}to{transform:translate(10px,-4px)}}
.fk-gate-pill{position:relative;z-index:1;display:inline-flex;align-items:center;gap:9px;
  background:rgba(255,255,255,0.82);
  color:#c56b82;border-radius:999px;padding:11px 24px;font-size:14px;letter-spacing:.04em;
  box-shadow:0 8px 22px rgba(180,110,130,0.28);animation:fkBreath 2.4s ease-in-out infinite}
.fk-gate-dot{width:8px;height:8px;border-radius:50%;background:#ef98af}
@keyframes fkBreath{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
/* Açılış: bulutlar kendi yönlerine savrulup dağılır, zemin eriyip kaybolur */
.fk-gate.is-closing{pointer-events:none;animation:fkGateOut 1.15s ease .35s forwards}
.fk-gate.is-closing .fk-cloud{animation:fkCloudOut 1.55s cubic-bezier(.4,.05,.55,1) var(--cd,0s) forwards}
.fk-gate.is-closing .fk-gate-pill{animation:fkGateUiOut .4s ease forwards}
@keyframes fkCloudOut{to{transform:translate(var(--dx,0),var(--dy,0)) scale(1.3);opacity:0}}
@keyframes fkGateUiOut{to{opacity:0;transform:translateY(-10px)}}
@keyframes fkGateOut{to{opacity:0}}
`.replace(/(\d*\.?\d+)cqw/g,"calc($1 * var(--u, 3.9px))").replace(/(\d*\.?\d+)cqh/g,"calc($1 * var(--uh, 8.44px))");export{_ as OneBirthdayFlow};
