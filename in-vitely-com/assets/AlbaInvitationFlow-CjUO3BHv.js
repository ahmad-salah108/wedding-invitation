import{r as i,j as a}from"./vendor-react-DqIFySmy.js";import{r as w}from"./rsvpAlreadyResponded-BdtHhRWd.js";import{t as k}from"./PrensSoloInvitationData-DbFmv5sc.js";import{u as N,m as r}from"./vendor-motion-Ba6B3qqp.js";import"./index-CB9hh0-0.js";import"./eventTime-C8pg_ebY.js";import"./miniGameResultService-x4HCHBoF.js";import"./useBuilderStore-DqeTWbmV.js";import"./themes-D6CFxGut.js";import"./themeBehaviorRegistry-Cpxna2jh.js";import"./themeManifest-CvVbbt6q.js";import"./singlePageThemes-plxtv8cO.js";import"./musicLibrary-BxvZkHG9.js";import"./babyShowerLittleCaptainPreview-BknNDqZS.js";/*! Invitely — in-vitely.com | Copyright (c) 2026 Yusuf Bilge Özpolat, Ceren Ünlü. Tüm hakları saklıdır / All rights reserved. Bu dosyanın kopyalanması, değiştirilerek veya marka adı değiştirilerek yeniden yayınlanması yasaktır. Unauthorised copying or redeployment is prohibited. destek@in-vitely.com */function o({className:e}){return a.jsxs("svg",{className:e,viewBox:"0 0 140 170",fill:"none","aria-hidden":"true",children:[a.jsx("path",{className:"alba-stem",d:"M14 158 C 40 138 50 108 46 82 C 43 60 50 40 66 22 C 76 11 90 6 104 4",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round"}),a.jsx("path",{className:"alba-stem",d:"M46 96 C 30 92 20 80 16 66",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round"}),a.jsx("path",{className:"alba-stem",d:"M52 60 C 66 54 76 42 80 28",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round"}),a.jsxs("g",{className:"alba-leaf",stroke:"currentColor",strokeWidth:"0.9",fill:"none",children:[a.jsx("path",{d:"M16 66 C 6 60 4 50 8 42 C 18 46 22 56 16 66 Z"}),a.jsx("path",{d:"M80 28 C 90 22 100 24 106 30 C 98 38 88 36 80 28 Z"}),a.jsx("path",{d:"M44 118 C 34 114 30 104 32 96 C 42 100 48 110 44 118 Z"}),a.jsx("path",{d:"M60 40 C 70 34 80 36 86 42 C 78 50 68 48 60 40 Z"})]}),a.jsxs("g",{className:"alba-bud",fill:"currentColor",children:[a.jsx("circle",{cx:"104",cy:"4",r:"2.6"}),a.jsx("circle",{cx:"16",cy:"66",r:"1.8"}),a.jsx("circle",{cx:"106",cy:"30",r:"1.8"}),a.jsx("circle",{cx:"32",cy:"96",r:"1.6"})]})]})}const C=()=>a.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:a.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})});function X({data:e,lang:l}){const b=i.useMemo(()=>k(l),[l]),c=N()??!1,m=i.useRef(null),f=i.useRef(null),[v,y]=i.useState(1);i.useEffect(()=>{const d=m.current,p=f.current;if(!d||!p)return;const n=()=>{const x=d.clientHeight,g=p.scrollHeight;if(!x||!g)return;const h=Math.min(1,(x-8)/g);y(u=>Math.abs(u-h)>.004?h:u)};n();const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;return s==null||s.observe(p),s==null||s.observe(d),window.addEventListener("resize",n),()=>{s==null||s.disconnect(),window.removeEventListener("resize",n)}},[l,e]);const j={hidden:{},show:{transition:c?{}:{staggerChildren:.42,delayChildren:.55}}},t=c?{hidden:{opacity:1},show:{opacity:1}}:{hidden:{opacity:0,y:26},show:{opacity:1,y:0,transition:{duration:1.15,ease:[.22,1,.36,1]}}};return a.jsxs("div",{className:"alba"+(c?" alba-reduced":""),lang:l,children:[a.jsx("style",{children:z}),a.jsx("div",{className:"alba-stage",ref:m,"data-alba-stage":"",children:a.jsx("div",{className:"alba-fit",ref:f,style:{transform:`scale(${v})`},children:a.jsxs("div",{className:"alba-poster",children:[a.jsxs("div",{className:"alba-frame","aria-hidden":"true",children:[a.jsx("span",{className:"alba-border"}),a.jsx(o,{className:"alba-sprig tl"}),a.jsx(o,{className:"alba-sprig tr"}),a.jsx(o,{className:"alba-sprig bl"}),a.jsx(o,{className:"alba-sprig br"})]}),a.jsxs(r.div,{className:"alba-content",variants:j,initial:"hidden",animate:"show",children:[a.jsx(r.div,{className:"alba-eyebrow",variants:t,children:e.eyebrow}),a.jsxs(r.div,{className:"alba-names",variants:t,children:[a.jsx("span",{className:"alba-name",children:e.name1}),a.jsx("span",{className:"alba-amp",children:"&"}),a.jsx("span",{className:"alba-name",children:e.name2})]}),a.jsxs(r.div,{className:"alba-rule",variants:t,"aria-hidden":"true",children:[a.jsx("span",{className:"alba-rule-line"}),a.jsx("span",{className:"alba-rule-dot"}),a.jsx("span",{className:"alba-rule-line"})]}),a.jsx(r.p,{className:"alba-message",variants:t,children:w(e.message)}),e.family1.trim()||e.family2.trim()?a.jsxs(r.div,{className:"alba-families",variants:t,children:[a.jsx("span",{children:e.family1}),a.jsx("span",{className:"alba-fam-sep","aria-hidden":"true"}),a.jsx("span",{children:e.family2})]}):null,a.jsxs(r.div,{className:"alba-date",variants:t,children:[a.jsx("span",{className:"alba-d",children:e.day}),a.jsx("span",{className:"alba-dsep","aria-hidden":"true"}),a.jsx("span",{className:"alba-d",children:e.month}),a.jsx("span",{className:"alba-dsep","aria-hidden":"true"}),a.jsx("span",{className:"alba-d alba-year",children:e.year})]}),a.jsxs(r.div,{className:"alba-when",variants:t,children:[e.weekday," · ",b.atLabel," ",e.time]}),a.jsxs(r.div,{className:"alba-venue",variants:t,children:[a.jsx("div",{className:"alba-vname",children:e.venueName}),a.jsx("div",{className:"alba-vcity",children:e.venueCity}),e.venueMapUrl?a.jsxs("a",{className:"alba-directions",href:e.venueMapUrl,target:"_blank",rel:"noreferrer",children:[b.directions," ",a.jsx(C,{})]}):null]})]})]})})})]})}const z=`
.alba{--bg:#fdfbf6;--ink:#413a30;--muted:#93897a;--faint:#c3b8a6;--gold:#b0925a;--gold-lite:#d8c187;--gold-deep:#977a44;
  --line:rgba(176,146,90,.42);--hair:rgba(176,146,90,.22);
  --script:"Pinyon Script",cursive;--serif:"Cormorant Garamond",serif;--caps:"Jost",system-ui,sans-serif;
  position:relative;height:100%;min-height:100%;overflow:hidden;color:var(--ink);font-family:var(--serif);
  background:radial-gradient(125% 90% at 50% 6%,#ffffff 0%,#fdfbf6 55%,#f5efe3 100%);-webkit-font-smoothing:antialiased}
.alba *{box-sizing:border-box;margin:0;padding:0}

.alba-stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  padding:calc(env(safe-area-inset-top,0px) + 14px) 16px calc(env(safe-area-inset-bottom,0px) + 14px)}
.alba-fit{width:100%;max-width:460px;transform-origin:center center}
.alba-poster{position:relative;width:100%;padding:40px 30px 42px}

/* ── botanik çerçeve ── */
.alba-frame{position:absolute;inset:0;pointer-events:none;color:var(--gold)}
.alba-border{position:absolute;inset:14px;border:1px solid var(--hair);border-radius:3px;opacity:0;animation:alba-fade 1.5s ease-out .3s forwards}
.alba-border::after{content:"";position:absolute;inset:5px;border:1px solid rgba(176,146,90,.12)}
.alba-sprig{position:absolute;width:118px;height:auto;opacity:.9}
.alba-sprig.tl{top:2px;left:2px}
.alba-sprig.tr{top:2px;right:2px;transform:scaleX(-1)}
.alba-sprig.bl{bottom:2px;left:2px;transform:scaleY(-1)}
.alba-sprig.br{bottom:2px;right:2px;transform:scale(-1,-1)}
/* çizimler üstten alta kademeli: önce üst köşeler çizilir, sonra alt köşeler */
.alba-stem{stroke-dasharray:360;stroke-dashoffset:360;animation:alba-draw 2.7s cubic-bezier(.22,1,.36,1) forwards}
.alba-leaf{opacity:0;animation:alba-fade 1.1s ease-out forwards}
.alba-bud{opacity:0;animation:alba-fade 1.1s ease-out forwards}
.alba-sprig.tl .alba-stem,.alba-sprig.tr .alba-stem{animation-delay:.5s}
.alba-sprig.tl .alba-leaf,.alba-sprig.tr .alba-leaf{animation-delay:2.1s}
.alba-sprig.tl .alba-bud,.alba-sprig.tr .alba-bud{animation-delay:2.5s}
.alba-sprig.bl .alba-stem,.alba-sprig.br .alba-stem{animation-delay:2.7s}
.alba-sprig.bl .alba-leaf,.alba-sprig.br .alba-leaf{animation-delay:4.3s}
.alba-sprig.bl .alba-bud,.alba-sprig.br .alba-bud{animation-delay:4.7s}
@keyframes alba-draw{to{stroke-dashoffset:0}}
@keyframes alba-fade{to{opacity:1}}

/* ── içerik ── */
.alba-content{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center}

.alba-eyebrow{font-family:var(--caps);font-size:11px;letter-spacing:.42em;text-transform:uppercase;color:var(--gold);font-weight:400;margin-bottom:14px}

.alba-names{display:flex;flex-direction:column;align-items:center;line-height:.9}
.alba-name{font-family:var(--script);font-size:clamp(58px,19vw,86px);line-height:.86;
  background:linear-gradient(160deg,var(--gold-lite) 0%,var(--gold) 46%,var(--gold-deep) 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;padding:0 .06em}
.alba-amp{font-family:var(--serif);font-style:italic;font-size:clamp(24px,7vw,34px);color:var(--muted);margin:2px 0 4px}

.alba-rule{display:flex;align-items:center;justify-content:center;gap:12px;margin:22px 0 18px;width:min(220px,66%)}
.alba-rule-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--line),transparent)}
.alba-rule-dot{width:5px;height:5px;transform:rotate(45deg);border:1px solid var(--gold);flex:none}

.alba-message{font-family:var(--serif);font-style:italic;font-size:clamp(16px,4.4vw,19px);line-height:1.6;
  color:var(--muted);max-width:26ch;margin-bottom:26px}

.alba-families{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:30px;
  font-family:var(--caps);font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--ink);font-weight:400}
.alba-fam-sep{width:5px;height:5px;transform:rotate(45deg);background:var(--gold);flex:none;opacity:.8}

.alba-date{display:flex;align-items:center;justify-content:center;gap:16px;color:var(--ink)}
.alba-d{font-family:var(--serif);font-size:clamp(34px,10vw,46px);font-weight:500;letter-spacing:.04em;line-height:1}
.alba-d.alba-year{letter-spacing:.02em}
.alba-dsep{width:1px;height:30px;background:var(--line);flex:none}
.alba-when{font-family:var(--caps);font-size:11.5px;letter-spacing:.3em;text-transform:uppercase;color:var(--gold);margin-top:12px}

.alba-venue{margin-top:30px;padding-top:22px;position:relative;display:flex;flex-direction:column;align-items:center}
.alba-venue::before{content:"";position:absolute;top:0;left:50%;transform:translateX(-50%);width:52px;height:1px;background:var(--line)}
.alba-vname{font-family:var(--serif);font-size:clamp(20px,5.4vw,25px);font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--ink)}
.alba-vcity{font-family:var(--caps);font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--muted);margin-top:7px}
.alba-directions{display:inline-flex;align-items:center;gap:8px;margin-top:16px;
  font-family:var(--caps);font-size:10.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--gold);text-decoration:none;
  padding:10px 20px;border:1px solid var(--line);border-radius:999px;transition:background .2s,color .2s}
.alba-directions svg{width:14px;height:14px}
.alba-directions:hover{background:var(--gold);color:#fff;border-color:transparent}

@media (prefers-reduced-motion: reduce){
  .alba-stem{stroke-dashoffset:0;animation:none}
  .alba-leaf,.alba-bud,.alba-border{opacity:1;animation:none}
}
.alba-reduced .alba-stem{stroke-dashoffset:0;animation:none}
.alba-reduced .alba-leaf,.alba-reduced .alba-bud,.alba-reduced .alba-border{opacity:1;animation:none}
`;export{X as AlbaInvitationFlow};
