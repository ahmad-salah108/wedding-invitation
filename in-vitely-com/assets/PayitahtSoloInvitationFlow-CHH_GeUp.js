import{r as v,j as a}from"./vendor-react-DqIFySmy.js";import{f as ca,r as da,C as pa,c as ma,b as fa}from"./rsvpAlreadyResponded-BdtHhRWd.js";import{w as ua,x as va}from"./PrensSoloInvitationData-DbFmv5sc.js";import{u as ha}from"./vendor-motion-Ba6B3qqp.js";import"./index-CB9hh0-0.js";import"./eventTime-C8pg_ebY.js";import"./miniGameResultService-x4HCHBoF.js";import"./useBuilderStore-DqeTWbmV.js";import"./themes-D6CFxGut.js";import"./themeBehaviorRegistry-Cpxna2jh.js";import"./themeManifest-CvVbbt6q.js";import"./singlePageThemes-plxtv8cO.js";import"./musicLibrary-BxvZkHG9.js";import"./babyShowerLittleCaptainPreview-BknNDqZS.js";/*! Invitely — in-vitely.com | Copyright (c) 2026 Yusuf Bilge Özpolat, Ceren Ünlü. Tüm hakları saklıdır / All rights reserved. Bu dosyanın kopyalanması, değiştirilerek veya marka adı değiştirilerek yeniden yayınlanması yasaktır. Unauthorised copying or redeployment is prohibited. destek@in-vitely.com */const ya="/themes/s%C3%BCnnet/geleneksel/sonson.png",P={w:941,h:1672},ta=P.w/2,c={eyebrow:242,intro:326,name:416,rule:490,invite:544,date:1072,button:1432,calendar:1520},E={w:600,h:250,weekday:42,dayRow:124,time:210},W={top:c.invite+42,bottom:c.date-E.h/2-28},q=.6,Y={top:c.date+E.h/2+22,bottom:c.button-32-18},F={venue:49,address:31},ga=8,I={venueAt:.7,addressAt:.86,gain:1.2,min:.45},m={eyebrow:470,intro:640,name:700,invite:660,signature:620,weekday:480,dayRow:560,venue:690,address:690,button:390},ka=770,ba=604,xa=630,wa=c.calendar+34-836,ja=44,Na=28,za=.6,r={eyebrow:.35,intro:.85,name:1.45,rule:2.25,invite:2.7,message:3.5,signature:4.1,dateFrame:4.5,weekday:4.8,day:5,monthYear:5.2,time:5.45,venue:5.75,address:6,button:6.3,calendar:6.55},Q={intro:36,name:55,invite:30},o=t=>`${t}s`,g=t=>({top:`calc(${t} * var(--u))`});function X({text:t,start:i,step:w}){const f=[];let A=0;const L=t.split(" ");return L.forEach((_,b)=>{const j=[..._].map(M=>{const G=a.jsx("span",{className:"ps-ch",style:{animationDelay:`${i+A*w/1e3}s`},children:M},`c${A}`);return A+=1,G});f.push(a.jsx("span",{className:"ps-word",children:j},`w${b}`)),b<L.length-1&&(f.push(" "),A+=1)}),a.jsx(a.Fragment,{children:f})}function Pa({delay:t,y:i}){return a.jsx("div",{className:"ps-row",style:g(i),"aria-hidden":"true",children:a.jsxs("svg",{className:"ps-rule",viewBox:"0 0 400 30",style:{"--d":o(t)},children:[a.jsx("defs",{children:a.jsxs("linearGradient",{id:"ps-rule-g",x1:"0",y1:"0",x2:"1",y2:"0",children:[a.jsx("stop",{offset:"0%",stopColor:"#8a6520",stopOpacity:"0"}),a.jsx("stop",{offset:"40%",stopColor:"#c79a3e"}),a.jsx("stop",{offset:"50%",stopColor:"#e8c769"}),a.jsx("stop",{offset:"60%",stopColor:"#c79a3e"}),a.jsx("stop",{offset:"100%",stopColor:"#8a6520",stopOpacity:"0"})]})}),a.jsx("path",{className:"ps-rule-stroke",d:"M 20 15 Q 60 8 100 15 Q 140 22 180 15",stroke:"url(#ps-rule-g)",strokeWidth:"1.1",fill:"none"}),a.jsx("path",{className:"ps-rule-stroke r",d:"M 220 15 Q 260 8 300 15 Q 340 22 380 15",stroke:"url(#ps-rule-g)",strokeWidth:"1.1",fill:"none"}),a.jsxs("g",{className:"ps-rule-center",fill:"#c79a3e",children:[a.jsx("path",{d:"M 200 9 L 206 15 L 200 21 L 194 15 Z"}),a.jsx("circle",{cx:"200",cy:"15",r:"1.4",fill:"#f3d98a"})]})]})})}function Ea(){return a.jsxs("svg",{className:"ps-btn-pin",viewBox:"0 0 24 24","aria-hidden":"true",children:[a.jsx("path",{d:"M 12 22 C 12 22 6 14 6 9 a 6 6 0 0 1 12 0 c 0 5 -6 13 -6 13 z",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"}),a.jsx("circle",{cx:"12",cy:"9",r:"2",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})]})}function Aa(t){const i=t.split(/\s*&\s*/u).filter(Boolean);return i.length<2?t:i.map((w,f)=>a.jsxs("span",{children:[f>0?a.jsx("span",{className:"ps-amp",children:"&"}):null,w]},f))}function Ga({data:t,lang:i,waitForIntroSignal:w=!1}){const f=v.useMemo(()=>ua(i),[i]),A=ha()??!1,L=v.useMemo(()=>va(t.childName,i),[t.childName,i]),_=(t.parents??"").trim(),b=(t.venueName??"").trim(),j=(t.venueAddress??"").trim(),M=v.useMemo(()=>ca(t.calendar,t.childName,b,j),[t.calendar,t.childName,b,j]),G=i==="tr"||i==="de"?i:"en",O=!!(M&&t.venueMapUrl),K=v.useRef(null),[R,ra]=v.useState(0),[Z,na]=v.useState(1),[sa,ia]=v.useState(1),[H,oa]=v.useState(!w);return v.useEffect(()=>{if(!w||H)return;const s=()=>oa(!0);return window.addEventListener("luxuryIntroRevealStart",s),window.addEventListener("luxuryIntroVisible",s),()=>{window.removeEventListener("luxuryIntroRevealStart",s),window.removeEventListener("luxuryIntroVisible",s)}},[w,H]),v.useEffect(()=>{const s=K.current;if(!s)return;const d=()=>{const N=s.clientWidth,C=s.clientHeight;if(!N||!C)return;const z=Math.max(N,C*(P.w/P.h));ra(u=>Math.abs(u-z)>.5?z:u);const B=N/(z/P.w),D=Math.min(1,B/ka);na(u=>Math.abs(u-D)>.002?D:u);const l=z/P.w,k=C/l/2,V=O?wa:xa,$=Math.max(za,Math.min(1,(k-Na/l)/V,(k-ja/l)/ba));ia(u=>Math.abs(u-$)>.002?$:u)};d();const x=typeof ResizeObserver<"u"?new ResizeObserver(d):null;return x==null||x.observe(s),window.addEventListener("resize",d),window.addEventListener("orientationchange",d),()=>{x==null||x.disconnect(),window.removeEventListener("resize",d),window.removeEventListener("orientationchange",d)}},[O]),v.useLayoutEffect(()=>{var D;const s=K.current;if(!s||!R)return;const d=R/P.w,x=s.clientWidth/d,N=l=>Math.min(l,x-40)*d,C=l=>Number(l.style.getPropertyValue("--nf"))||1,z=()=>{const l=s.querySelector(".ps-venue"),k=s.querySelector(".ps-address");for(const e of[l,k])e&&(e.removeAttribute("data-wrap"),e.style.removeProperty("max-width"));for(const e of s.querySelectorAll("[data-fit]")){const n=N(Number(e.dataset.fit)||0);if(n<=0)continue;e.style.setProperty("--nf","1");const p=e.offsetWidth;e.style.setProperty("--nf",p>n?`${n/p}`:"1")}const V=e=>{if(e(1))return 1;if(!e(I.min))return null;let n=I.min,p=1;for(let h=0;h<8;h+=1){const y=(n+p)/2;e(y)?n=y:p=y}return n},$=(e,n,p)=>Math.round(e.offsetHeight/(n*d*p)),u=e=>e.scrollWidth<=e.clientWidth+1,U=(e,n,p,h)=>{const y=C(e);if(y>=n)return;e.dataset.wrap="1",e.style.maxWidth=`${p}px`;const T=V(S=>(e.style.setProperty("--nf",`${S}`),h(S)));if(T!==null&&T>=y*I.gain){e.style.setProperty("--nf",`${T}`);return}e.removeAttribute("data-wrap"),e.style.removeProperty("max-width"),e.style.setProperty("--nf",`${y}`)},la=Y.bottom-Y.top;let J=0;if(k&&(U(k,I.addressAt,N(m.address),e=>$(k,F.address,e)<=2&&u(k)),J=k.offsetHeight/d+ga),l){const e=la-J;U(l,I.venueAt,N(m.venue),n=>$(l,F.venue,n)<=2&&u(l)&&l.offsetHeight/d<=e)}const aa=s.querySelector(".ps-letter"),ea=s.querySelector(".ps-message");if(aa&&ea){const e=W.bottom-W.top,n=h=>(ea.style.setProperty("--mf",`${h}`),aa.offsetHeight/d<=e);let p=1;if(!n(1)&&(p=q,n(q))){let h=q,y=1;for(let T=0;T<8;T+=1){const S=(h+y)/2;n(S)?h=S:y=S}p=h}n(p)}};z();let B=!0;return(D=document.fonts)==null||D.ready.then(()=>{B&&z()}),()=>{B=!1}},[R,Z,t,i,f,L]),a.jsxs("div",{ref:K,lang:i,className:"ps"+(A?" ps-reduced":""),"data-started":H?"1":"0",style:{"--u":`${R/P.w}px`,"--fit":`${Z}`,"--vf":`${sa}`},children:[a.jsx("style",{children:Ma}),R>0?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"ps-bg",style:{backgroundImage:`url(${ya})`},"aria-hidden":"true"}),a.jsxs("div",{className:"ps-card",children:[a.jsx("div",{className:"ps-row",style:g(c.eyebrow),children:a.jsxs("span",{className:"an a-soft ps-eyebrow-row","data-fit":m.eyebrow,style:{animationDelay:o(r.eyebrow)},children:[a.jsx("span",{className:"ps-divider l","aria-hidden":"true"}),a.jsx("span",{className:"ps-eyebrow",children:f.eyebrow}),a.jsx("span",{className:"ps-divider r","aria-hidden":"true"})]})}),a.jsx("div",{className:"ps-row",style:g(c.intro),children:a.jsx("span",{className:"ps-intro","data-fit":m.intro,children:a.jsx(X,{text:f.intro,start:r.intro,step:Q.intro})})}),a.jsx("div",{className:"ps-row",style:g(c.name),children:a.jsx("h1",{className:"ps-name","data-fit":m.name,children:a.jsx(X,{text:L,start:r.name,step:Q.name})})}),a.jsx(Pa,{delay:r.rule,y:c.rule}),a.jsx("div",{className:"ps-row",style:g(c.invite),children:a.jsx("span",{className:"ps-invite","data-fit":m.invite,children:a.jsx(X,{text:f.invite,start:r.invite,step:Q.invite})})}),a.jsxs("div",{className:"ps-letter",style:g((W.top+W.bottom)/2),children:[a.jsx("p",{className:"an a-soft ps-message",style:{animationDelay:o(r.message)},children:da(t.message)}),_?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"an a-line ps-sig-rule",style:{animationDelay:o(r.signature)},"aria-hidden":"true"}),a.jsx("span",{className:"an a-rise ps-sig","data-fit":m.signature,style:{animationDelay:o(r.signature+.2)},children:Aa(_)})]}):null]}),a.jsxs("div",{className:"ps-datewrap",style:g(c.date),children:[a.jsx("span",{className:"an a-line ps-edge top",style:{animationDelay:o(r.dateFrame)},"aria-hidden":"true"}),a.jsx("span",{className:"an a-line ps-edge bottom",style:{animationDelay:o(r.dateFrame)},"aria-hidden":"true"}),a.jsx("div",{className:"ps-inrow",style:{top:`calc(${E.weekday} * var(--u))`},children:a.jsx("span",{className:"an a-soft ps-weekday","data-fit":m.weekday,style:{animationDelay:o(r.weekday)},children:t.weekday})}),a.jsx("div",{className:"ps-inrow",style:{top:`calc(${E.dayRow} * var(--u))`},children:a.jsxs("span",{className:"ps-dayrow","data-fit":m.dayRow,children:[a.jsx("span",{className:"an a-num ps-day",style:{animationDelay:o(r.day)},children:t.day}),a.jsxs("span",{className:"ps-stack",children:[a.jsx("span",{className:"an a-rise ps-month",style:{animationDelay:o(r.monthYear)},children:t.month}),a.jsx("span",{className:"an a-rise ps-year",style:{animationDelay:o(r.monthYear+.15)},children:t.year})]})]})}),a.jsx("div",{className:"ps-inrow",style:{top:`calc(${E.time} * var(--u))`},children:a.jsxs("span",{className:"an a-soft ps-timerow",style:{animationDelay:o(r.time)},children:[a.jsx("span",{className:"ps-hour-line","aria-hidden":"true"}),a.jsx("span",{className:"ps-time",children:t.time}),a.jsx("span",{className:"ps-hour-line","aria-hidden":"true"})]})})]}),b||j?a.jsxs("div",{className:"ps-place",style:g((Y.top+Y.bottom)/2),children:[b?a.jsx("span",{className:"an a-rise ps-venue","data-fit":m.venue,style:{animationDelay:o(r.venue)},children:b}):null,j?a.jsx("span",{className:"an a-soft ps-address","data-fit":m.address,style:{animationDelay:o(r.address)},children:j}):null]}):null,t.venueMapUrl?a.jsx("div",{className:"ps-row",style:g(c.button),children:a.jsxs("a",{className:"an a-btn ps-directions","data-fit":m.button,style:{animationDelay:o(r.button)},href:t.venueMapUrl,target:"_blank",rel:"noreferrer",children:[a.jsx(Ea,{}),a.jsx("span",{children:f.directions})]})}):null,M?a.jsx("div",{className:"ps-row",style:g(O?c.calendar:c.button),children:a.jsxs("a",{className:"an a-btn ps-directions ps-calendar","data-fit":m.button,"data-calendar-link":"",style:{animationDelay:o(O?r.calendar:r.button)},href:M.href,...fa(M),children:[a.jsx("span",{className:"ps-btn-cal","aria-hidden":"true",children:a.jsx(pa,{size:24})}),a.jsx("span",{children:ma(G)})]})}):null]})]}):null]})}const Ma=`
.ps{--ground:#1a0a0a;--ivory:#f1e4c5;--ivory-soft:#e8dcc2;
  --gold:#c79a3e;--gold-light:#e8c769;--gold-bright:#f3d98a;--gold-deep:#8a6520;--gold-shadow:#5a4112;
  --display:"Cinzel","Cormorant Garamond",Georgia,serif;
  --serif:"Cormorant Garamond","EB Garamond",Georgia,serif;
  --script:"Pinyon Script","Great Vibes",cursive;
  --sans:"Inter",-apple-system,BlinkMacSystemFont,sans-serif;
  /* Daralan ekranda küçülen birim: yatayda en geniş bloklar (davet mesajı ve
     tarih künyesi) --u yerine bunu kullanır. */
  --du:calc(var(--u) * var(--fit, 1));
  position:relative;width:100%;height:100%;min-height:100%;overflow:hidden;
  background:var(--ground);color:var(--ivory);-webkit-font-smoothing:antialiased}
.ps *{box-sizing:border-box;margin:0;padding:0}

/* Kadife kare 941×1672. Cover ölçeğinde kaptan geniş/uzun olabildiği için flex
   yerine mutlak ortalama: taşma iki yandan EŞİT kırpılır. */
.ps-bg,.ps-card{position:absolute;left:50%;top:50%;
  width:calc(941 * var(--u));height:calc(1672 * var(--u))}
.ps-bg{transform:translate(-50%,-50%);
  background-color:var(--ground);background-size:100% 100%;background-repeat:no-repeat}
/* Kısa kaplarda görünen dikey bant kompozisyonu taşıyamaz: zemin TAM KANAMA
   kalsın diye ayrı katmanda, ölçek yalnız YAZI karesine biner. */
.ps-card{transform:translate(-50%,-50%) scale(var(--vf, 1))}

/* Satırlar ve bloklar merkezlerinden konumlanır. Taşıyıcının konum transform'u
   ile animasyon transform'u çakışmasın diye animasyon HER ZAMAN içteki çocuğa. */
.ps-row,.ps-letter,.ps-place{position:absolute;left:calc(${ta} * var(--u));transform:translate(-50%,-50%);
  width:calc(900 * var(--u));display:flex;flex-direction:column;align-items:center;text-align:center}

/* Cormorant varsayılan olarak ESKİ STİL rakam kullanır: "2026", "19.30" ya da
   adresteki "142" x-yüksekliğinde, altı sarkık çıkar. Açılır. */
.ps-year,.ps-address,.ps-message,.ps-weekday{font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1}

/* ── üst etiket ── Payitaht kapağındaki "DAVETLİSİNİZ": iki yanı altın kıl
   çizgili, harf aralıklı Inter. Kapitel satırda letter-spacing son harfin de
   sağına eklenir; text-indent ile optik düzeltilir. */
.ps-eyebrow-row{display:inline-flex;align-items:center;justify-content:center;
  gap:calc(22 * var(--u) * var(--nf, 1));white-space:nowrap}
.ps-eyebrow{font-family:var(--sans);font-weight:500;text-transform:uppercase;color:var(--gold);
  font-size:calc(20 * var(--u) * var(--nf, 1));letter-spacing:calc(8.4 * var(--u) * var(--nf, 1));
  text-indent:calc(4.2 * var(--u) * var(--nf, 1));line-height:1}
.ps-divider{display:block;flex:none;width:calc(56 * var(--u) * var(--nf, 1));height:max(1px, calc(1.4 * var(--u)))}
.ps-divider.l{background:linear-gradient(90deg,transparent,var(--gold))}
.ps-divider.r{background:linear-gradient(90deg,var(--gold),transparent)}

/* ── kapak satırları (daktilo) ── */
.ps-word{white-space:nowrap}
.ps-intro{font-family:var(--script);font-weight:400;color:var(--gold-light);
  font-size:calc(64 * var(--u) * var(--nf, 1));line-height:1.1;white-space:nowrap;display:block;
  padding:0 calc(12 * var(--u))}
/* İsim: Cinzel'in küçük harfleri kapitel çizilir — "Yiğit Emir'in" yazısı
   "YİĞİT EMİR'İN" okunur, ilk harfler bir boy büyük. Payitaht'taki altın hâle. */
.ps-name{font-family:var(--display);font-weight:500;color:var(--ivory);
  font-size:calc(80 * var(--u) * var(--nf, 1));letter-spacing:calc(13 * var(--u) * var(--nf, 1));
  text-indent:calc(6.5 * var(--u) * var(--nf, 1));line-height:1.05;white-space:nowrap;display:block;
  text-shadow:0 0 1px var(--gold-bright),0 0 calc(30 * var(--u)) rgba(243,217,138,.35),0 calc(2 * var(--u)) 0 rgba(247,220,140,.15)}
.ps-invite{font-family:var(--serif);font-style:italic;font-weight:400;color:var(--gold-light);
  font-size:calc(37 * var(--u) * var(--nf, 1));letter-spacing:calc(1.4 * var(--u) * var(--nf, 1));
  line-height:1.2;white-space:nowrap;display:block}

.ps-rule{display:block;width:calc(380 * var(--u));height:calc(28.5 * var(--u));overflow:visible}

/* ── davet mesajı ──
   Punto, satır yüksekliği ve genişlik aynı --du ile ölçülür: dar ekranda blok
   küçülür ama satır sonları birebir korunur. --mf: davet bloğu bandını aşarsa
   JS'ten gelen küçültme oranı; punto ile satır aralığı BİRLİKTE küçülür.
   Müşterinin Enter ile attığı satırlar korunur (pre-line). */
.ps-message{font-family:var(--serif);font-weight:400;color:var(--ivory-soft);
  font-size:calc(32 * var(--du) * var(--mf, 1));line-height:calc(49 * var(--du) * var(--mf, 1));
  letter-spacing:calc(.3 * var(--du));max-width:calc(680 * var(--du));white-space:pre-line;text-wrap:pretty}

/* ── imza ── Payitaht'ın davet sahnesindeki .hg-signature */
.ps-sig-rule{display:block;flex:none;width:calc(120 * var(--u));height:max(1px, calc(1.4 * var(--u)));
  margin-top:calc(30 * var(--u));background:linear-gradient(90deg,transparent,var(--gold),transparent)}
.ps-sig{font-family:var(--serif);font-style:italic;font-weight:500;color:var(--ivory);
  font-size:calc(42 * var(--u) * var(--nf, 1));line-height:1.15;letter-spacing:calc(.8 * var(--u));
  margin-top:calc(16 * var(--u));white-space:nowrap;display:block}
.ps-amp{color:var(--gold-light);margin:0 calc(12 * var(--u) * var(--nf, 1))}

/* ── kazınmış tarih künyesi ── (.engraved-date / .ed-frame) */
.ps-datewrap{position:absolute;left:calc(${ta} * var(--u));
  transform:translate(-50%,-50%) scale(var(--fit, 1));
  width:calc(${E.w} * var(--u));height:calc(${E.h} * var(--u))}
/* Çift çizgi: dışta altın, 6 birim içeride koyu altın (Payitaht'ta 1px + 3px). */
.ps-edge{position:absolute;left:0;right:0;display:block;height:calc(7 * var(--u))}
.ps-edge::before,.ps-edge::after{content:"";position:absolute;left:0;right:0}
.ps-edge::before{height:max(1px, calc(1.6 * var(--u)));background:linear-gradient(90deg,transparent,var(--gold) 12%,var(--gold) 88%,transparent)}
.ps-edge::after{height:max(1px, calc(1 * var(--u)));background:linear-gradient(90deg,transparent,var(--gold-deep) 12%,var(--gold-deep) 88%,transparent);opacity:.8}
.ps-edge.top{top:0}
.ps-edge.top::before{top:0}
.ps-edge.top::after{top:calc(6 * var(--u))}
.ps-edge.bottom{bottom:0}
.ps-edge.bottom::before{bottom:0}
.ps-edge.bottom::after{bottom:calc(6 * var(--u))}
.ps-inrow{position:absolute;left:50%;transform:translate(-50%,-50%);
  display:flex;align-items:center;justify-content:center;white-space:nowrap}
.ps-weekday{font-family:var(--serif);font-style:italic;font-weight:500;color:var(--gold-light);
  font-size:calc(31 * var(--u) * var(--nf, 1));letter-spacing:calc(5.4 * var(--u) * var(--nf, 1));
  text-indent:calc(2.7 * var(--u) * var(--nf, 1));line-height:1;display:block}
.ps-dayrow{display:inline-flex;align-items:center;justify-content:center;gap:calc(34 * var(--u) * var(--nf, 1))}
/* Dev gün rakamı: Payitaht'taki kabartma altın — üstte ışık, altta gölge. */
.ps-day{font-family:var(--display);font-weight:500;color:var(--gold-bright);display:block;
  font-size:calc(134 * var(--u) * var(--nf, 1));line-height:.95;letter-spacing:calc(-2.5 * var(--u) * var(--nf, 1));
  text-shadow:0 0 1px var(--gold-shadow),0 calc(-1 * var(--u)) 0 rgba(255,230,160,.6),0 calc(1.5 * var(--u)) 0 rgba(0,0,0,.6),
    0 calc(6 * var(--u)) calc(16 * var(--u)) rgba(0,0,0,.5),0 0 calc(34 * var(--u)) rgba(243,217,138,.25)}
.ps-stack{display:flex;flex-direction:column;align-items:flex-start;gap:calc(8 * var(--u) * var(--nf, 1));text-align:left}
.ps-month{font-family:var(--display);font-weight:500;color:var(--ivory);text-transform:uppercase;display:block;
  font-size:calc(43 * var(--u) * var(--nf, 1));letter-spacing:calc(9.5 * var(--u) * var(--nf, 1));line-height:1}
.ps-year{font-family:var(--serif);font-style:italic;font-weight:400;color:var(--gold);display:block;
  font-size:calc(40 * var(--u) * var(--nf, 1));line-height:1}
.ps-timerow{display:inline-flex;align-items:center;justify-content:center;gap:calc(26 * var(--u))}
.ps-hour-line{display:block;flex:none;width:calc(112 * var(--u));height:max(1px, calc(1.2 * var(--u)));background:var(--gold-deep)}
.ps-time{font-family:var(--display);font-weight:500;color:var(--gold-light);
  font-size:calc(40 * var(--u));letter-spacing:calc(12.8 * var(--u));text-indent:calc(6.4 * var(--u));line-height:1}

/* ── mekân ──
   Tek satır kalıbında nowrap: uzun mekân adı kendiliğinden iki satıra taşarsa
   adresin üstüne binerdi — onun yerine önce küçülür, okunmayacak kadar
   küçülüyorsa JS iki dengeli satıra böler (data-wrap, bkz. WRAP). Harf
   aralığının son harften sonraki payı text-indent yerine padding-left ile
   dengelenir: iki satırda text-indent yalnız ilk satırı kaydırırdı. */
.ps-venue{font-family:var(--display);font-weight:500;color:var(--ivory);text-transform:uppercase;
  font-size:calc(44 * var(--u) * var(--nf, 1));letter-spacing:calc(6.2 * var(--u) * var(--nf, 1));
  padding-left:calc(3.1 * var(--u) * var(--nf, 1));
  line-height:calc(${F.venue} * var(--u) * var(--nf, 1));white-space:nowrap;display:block}
.ps-address{font-family:var(--sans);font-weight:400;color:var(--ivory-soft);opacity:.85;
  font-size:calc(23 * var(--u) * var(--nf, 1));letter-spacing:calc(1.8 * var(--u) * var(--nf, 1));
  padding-left:calc(.9 * var(--u) * var(--nf, 1));
  line-height:calc(${F.address} * var(--u) * var(--nf, 1));white-space:nowrap;display:block;
  margin-top:calc(8 * var(--u))}
.ps-venue[data-wrap="1"],.ps-address[data-wrap="1"]{white-space:normal;text-wrap:balance}

/* ── yol tarifi hapı ── Payitaht'ın konum sahnesindeki düğme: saydam zemin,
   altın kıl çerçeve, parlak altın Cinzel. */
.ps-directions{display:inline-flex;align-items:center;justify-content:center;gap:calc(12 * var(--u) * var(--nf, 1));
  height:calc(64 * var(--u) * var(--nf, 1));padding:0 calc(38 * var(--u) * var(--nf, 1));border-radius:999px;
  border:max(1px, calc(1.6 * var(--u))) solid rgba(199,154,62,.6);
  background:radial-gradient(ellipse at 50% 0%,rgba(243,217,138,.10),rgba(26,10,10,.35) 70%);
  color:var(--gold-bright);text-decoration:none;white-space:nowrap;
  box-shadow:0 calc(10 * var(--u)) calc(26 * var(--u)) rgba(0,0,0,.45),inset 0 0 0 calc(4 * var(--u)) rgba(241,228,197,.05);
  -webkit-tap-highlight-color:transparent;transition:transform .25s ease,border-color .25s ease}
.ps-directions>span{font-family:var(--display);font-weight:500;text-transform:uppercase;
  font-size:calc(20 * var(--u) * var(--nf, 1));letter-spacing:calc(5.6 * var(--u) * var(--nf, 1));
  text-indent:calc(2.8 * var(--u) * var(--nf, 1));line-height:1;
  text-shadow:0 calc(2 * var(--u)) calc(12 * var(--u)) rgba(0,0,0,.8)}
.ps-directions:active{transform:scale(.98)}
.ps-btn-pin{width:calc(22 * var(--u) * var(--nf, 1));height:calc(22 * var(--u) * var(--nf, 1));flex:none;display:block}
/* Takvime Ekle — aynı hap, bir ton sakin: zemin ışıltısı ve gölge yok, kenar
   biraz soluk. Yol tarifinden büyük ya da parlak görünmemeli. */
.ps-calendar{background:none;box-shadow:none;border-color:rgba(199,154,62,.42)}
.ps-btn-cal{display:flex;flex:none}
.ps-btn-cal>svg{width:calc(22 * var(--u) * var(--nf, 1));height:calc(22 * var(--u) * var(--nf, 1))}

/* ── beliriş: her öğe kendi animation-delay'i ile sıraya girer ── */
.an{animation-duration:1.25s;animation-timing-function:cubic-bezier(.22,1,.36,1);
  animation-fill-mode:both;animation-name:p-rise;will-change:opacity,transform}
.a-soft{animation-name:p-soft}
.a-rise{animation-name:p-rise}
.a-num{animation-name:p-num;animation-duration:1.5s}
.a-btn{animation-name:p-btn;animation-duration:1.15s}
.a-line{animation-name:p-line;animation-duration:1.3s}

/* Daktilo harfi: Payitaht'taki charAppear — yalnız opaklık (inline span). */
.ps-ch{opacity:0;animation:p-char .18s ease forwards}

/* Hat ayracı: iki kalem darbesi çizilir, elmas sonra belirir (Payitaht'taki
   hgRuleDraw / hgRuleFade). */
.ps-rule-stroke{stroke-dasharray:180;stroke-dashoffset:180;animation:p-draw .95s ease var(--d) forwards}
.ps-rule-stroke.r{animation-delay:calc(var(--d) + .08s)}
.ps-rule-center{opacity:0;animation:p-fade .35s ease calc(var(--d) + .5s) forwards}

@keyframes p-rise{from{opacity:0;transform:translateY(calc(14 * var(--u)))}to{opacity:1;transform:none}}
@keyframes p-soft{from{opacity:0;transform:translateY(calc(12 * var(--u)));filter:blur(calc(4 * var(--u)))}
  to{opacity:1;transform:none;filter:blur(0)}}
/* Rakamlar alttan "dolarak" belirir — kazınmış bir kalıptan yükseliyormuş gibi. */
@keyframes p-num{from{opacity:0;transform:translateY(calc(12 * var(--u)));clip-path:inset(100% 0 0 0)}
  to{opacity:1;transform:none;clip-path:inset(0 0 0 0)}}
@keyframes p-btn{from{opacity:0;transform:translateY(calc(12 * var(--u))) scale(.94)}to{opacity:1;transform:none}}
@keyframes p-line{from{opacity:0;transform:scaleX(0)}to{opacity:1;transform:none}}
@keyframes p-char{from{opacity:0}to{opacity:1}}
@keyframes p-draw{from{stroke-dashoffset:180;opacity:.45}to{stroke-dashoffset:0;opacity:1}}
@keyframes p-fade{from{opacity:0}to{opacity:1}}

/* Intro perdesi açılana kadar tüm saatler duraklatılır (bkz. started). */
.ps[data-started="0"] .an,.ps[data-started="0"] .ps-ch,
.ps[data-started="0"] .ps-rule-stroke,.ps[data-started="0"] .ps-rule-center{animation-play-state:paused!important}

.ps-reduced .an,.ps-reduced .ps-ch,.ps-reduced .ps-rule-center{animation:none!important;opacity:1!important;
  transform:none!important;filter:none!important;clip-path:none!important}
.ps-reduced .ps-rule-stroke{animation:none!important;stroke-dashoffset:0!important}
@media (prefers-reduced-motion:reduce){
  .ps .an,.ps .ps-ch,.ps .ps-rule-center{animation:none!important;opacity:1!important;
    transform:none!important;filter:none!important;clip-path:none!important}
  .ps .ps-rule-stroke{animation:none!important;stroke-dashoffset:0!important}
}
`;export{Ga as PayitahtSoloInvitationFlow};
