import{r as y,j as e}from"./vendor-react-DqIFySmy.js";import{r as pe}from"./rsvpAlreadyResponded-BdtHhRWd.js";import{u as be,v as ve}from"./PrensSoloInvitationData-DbFmv5sc.js";import{f as ge,F as he,a as xe,b as ze}from"./FamilyNotedNames-M67k6Jg1.js";import{u as Ee}from"./vendor-motion-Ba6B3qqp.js";import"./index-CB9hh0-0.js";import"./eventTime-C8pg_ebY.js";import"./miniGameResultService-x4HCHBoF.js";import"./useBuilderStore-DqeTWbmV.js";import"./themes-D6CFxGut.js";import"./themeBehaviorRegistry-Cpxna2jh.js";import"./themeManifest-CvVbbt6q.js";import"./singlePageThemes-plxtv8cO.js";import"./musicLibrary-BxvZkHG9.js";import"./babyShowerLittleCaptainPreview-BknNDqZS.js";/*! Invitely — in-vitely.com | Copyright (c) 2026 Yusuf Bilge Özpolat, Ceren Ünlü. Tüm hakları saklıdır / All rights reserved. Bu dosyanın kopyalanması, değiştirilerek veya marka adı değiştirilerek yeniden yayınlanması yasaktır. Unauthorised copying or redeployment is prohibited. destek@in-vitely.com */const we="/themes/couple/elysee/bg-frame-v2.jpg",re="/themes/couple/elysee/tarih-frame.png",Y={width:400,centerY:1334},Ae=1.1,t={eyebrow1:236,eyebrow2:288,eyebrowSolo:262,rule1:356,name1:452,amp:544,name2:636,rule2:718,message:834,family1:1e3,family2:1046,familyPair:1023,day:1223,month:1326,year:1370,weekday:1414,time:1458,note:1512,venue:1598,city:1646,button:1722},Ne=794,ie=802,Le=745,Se=28,je=12,Me=.6,De=14,Te={...xe,fontFamily:"var(--text)",textIndent:0},J=6,Ce=.86,Q=.6,te=1080,Re=960+ie,_e=76,D=300,Ke=80,Pe=D/Y.width,Ie=Math.round(D*(1031/764)*10)/10,s={eyebrow1:.35,eyebrow2:.6,rule1:.95,name1:1.5,amp:2.05,name2:2.4,rule2:3,message:3.45,family1:4.25,family2:4.45,dateFrame:4.95,day:5.45,month:5.8,year:6.05,weekday:6.3,time:6.55,note:6.8,venue:7.05,city:7.3,button:7.65},E={label:4.8,frame:5,day:5.45,month:5.75,year:5.95,weekday:6.15,time:6.4,venue:6.8,city:7,button:7.3},Ye=.35,Be=2.4,Oe=1.3,Ge=.7;function Fe(a,l){if(!a||!Number.isFinite(a))return 1;const b=l>1?Oe:Be;return Math.min(b,Math.max(Ge,a))}const o=a=>`${a}s`,u=a=>({top:`calc(${a} * var(--u))`}),M=a=>({top:`calc(${t.rule1} * var(--u) + ${a-t.rule1} * var(--u) * var(--cf, 1))`});function ne(){return e.jsxs("svg",{className:"es-pin",viewBox:"0 0 22 30",fill:"none","aria-hidden":"true",children:[e.jsx("path",{d:"M11 28.6S19.8 17.3 19.8 10.9A8.8 8.8 0 1 0 2.2 10.9C2.2 17.3 11 28.6 11 28.6Z",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),e.jsx("circle",{cx:"11",cy:"10.9",r:"3.5",stroke:"currentColor",strokeWidth:"1.6"})]})}function ee({centerY:a,width:l,delay:b,compact:N=!1}){const c=Math.round(l*.075),A={width:`calc(${(l-c-14)/2} * var(--u))`},T={width:`calc(${c} * var(--u))`,height:`calc(${c} * var(--u))`};return e.jsxs("div",{className:"es-rule",style:N?M(a):u(a),"aria-hidden":"true",children:[e.jsx("span",{className:"an es-rule-line l",style:{...A,animationDelay:o(b)}}),e.jsx("span",{className:"an es-rule-gem",style:{...T,animationDelay:o(b+.28)},children:e.jsx("svg",{viewBox:"0 0 9 9",fill:"none",children:e.jsx("rect",{x:"2",y:"2",width:"5",height:"5",transform:"rotate(45 4.5 4.5)",stroke:"currentColor",strokeWidth:"0.9",opacity:"0.85"})})}),e.jsx("span",{className:"an es-rule-line r",style:{...A,animationDelay:o(b)}})]})}function Ue({delay:a}){return e.jsx("div",{className:"es-datecard","aria-hidden":"true",style:{...u(Y.centerY),width:`calc(${Y.width} * var(--u))`},children:e.jsx("img",{className:"an a-frame",src:re,alt:"",style:{animationDelay:o(a)}})})}function Ve(a){return Math.max(a.label.split(`
`).length,a.mainLabel.split(`
`).length)}function ae({label:a,event:l,directionsLabel:b,delay:N}){const c=A=>o(Math.round((A+N)*100)/100);return e.jsxs("div",{className:"es-ev",children:[e.jsx("span",{className:"an a-track es-ev-label","data-fit":"300",style:{animationDelay:c(E.label)},children:a}),e.jsxs("div",{className:"es-ev-card",children:[e.jsx("img",{className:"an a-frame",src:re,alt:"",style:{animationDelay:c(E.frame)}}),e.jsxs("div",{className:"es-ev-stack",children:[e.jsx("span",{className:"an a-num es-day",style:{animationDelay:c(E.day)},children:l.day}),e.jsx("span",{className:"an a-track es-month","data-fit":"132",style:{animationDelay:c(E.month)},children:l.month}),e.jsx("span",{className:"an a-rise es-year",style:{animationDelay:c(E.year)},children:l.year}),e.jsx("span",{className:"an a-track es-weekday","data-fit":"150",style:{animationDelay:c(E.weekday)},children:l.weekday}),e.jsx("span",{className:"an a-num es-time",style:{animationDelay:c(E.time)},children:l.time})]})]}),e.jsx("span",{className:"an a-soft es-ev-venue",style:{animationDelay:c(E.venue)},children:l.venueName}),l.venueCity?e.jsx("span",{className:"an a-rise es-ev-city",style:{animationDelay:c(E.city)},children:l.venueCity}):null,l.venueMapUrl?e.jsx("div",{className:"es-ev-foot",children:e.jsxs("a",{className:"an a-btn es-directions es-ev-btn",style:{animationDelay:c(E.button)},href:l.venueMapUrl,target:"_blank",rel:"noreferrer",children:[e.jsx(ne,{}),e.jsx("span",{children:b})]})}):null]})}function oa({data:a,lang:l,waitForIntroSignal:b=!1,typography:N="elysee",coverScript:c="ephesis",eyebrowScale:A,legible:T=!1}){var F;const w=y.useMemo(()=>be(l),[l]),le=Ee()??!1,B=((F=a.note)==null?void 0:F.trim())??"",C=y.useMemo(()=>ve(a.eyebrow),[a.eyebrow]),O=Fe(A,C.length),L=y.useRef(null),[v,se]=y.useState(0),[R,oe]=y.useState(1),[_,de]=y.useState(1),[K,ce]=y.useState(!b);y.useEffect(()=>{if(!b||K)return;const r=()=>ce(!0);return window.addEventListener("luxuryIntroRevealStart",r),window.addEventListener("luxuryIntroVisible",r),()=>{window.removeEventListener("luxuryIntroRevealStart",r),window.removeEventListener("luxuryIntroVisible",r)}},[b,K]),y.useEffect(()=>{const r=L.current;if(!r)return;const i=()=>{const m=r.clientWidth,p=r.clientHeight;if(!m||!p)return;const f=Math.max(m,p*(1080/1920))*Ae;se(z=>Math.abs(z-f)>.5?f:z);const g=m/(f/1080),d=Math.min(1,g/Ne);oe(z=>Math.abs(z-d)>.002?d:z);const k=f/1080,h=p/k/2,x=Math.max(Me,Math.min(1,(h-Se/k)/ie,(h-je/k)/Le));de(z=>Math.abs(z-x)>.002?x:z)};i();const n=typeof ResizeObserver<"u"?new ResizeObserver(i):null;return n==null||n.observe(r),window.addEventListener("resize",i),window.addEventListener("orientationchange",i),()=>{n==null||n.disconnect(),window.removeEventListener("resize",i),window.removeEventListener("orientationchange",i)}},[]),y.useLayoutEffect(()=>{var f;const r=L.current;if(!r||!v)return;const i=v/1080,n=r.clientWidth/i,m=()=>{for(const d of r.querySelectorAll("[data-fit]")){const k=Math.min(Number(d.dataset.fit)||0,n-40)*i;if(k<=0)continue;d.style.setProperty("--nf","1");const h=getComputedStyle(d).getPropertyValue("--tr").trim();h&&d.style.setProperty("letter-spacing",h,"important");const x=d.offsetWidth;h&&d.style.removeProperty("letter-spacing"),d.style.setProperty("--nf",x>k?`${k/x}`:"1")}const g=[...r.querySelectorAll(".es-fam-col")];if(g.length>1){const d=Math.min(...g.map(k=>Number(k.style.getPropertyValue("--nf"))||1));for(const k of g)k.style.setProperty("--nf",`${d}`)}};m();let p=!0;return(f=document.fonts)==null||f.ready.then(()=>{p&&m()}),()=>{p=!1}},[v,a,l,w,O]),y.useLayoutEffect(()=>{var f;const r=L.current;if(!r||!v)return;const i=r.querySelector(".es-message");if(!i)return;const n=v/1080,m=()=>{var Z;r.style.setProperty("--cf","1"),i.style.setProperty("--mf","1");const g=r.querySelector(".es-families"),d=g??((Z=r.querySelector(".es-family"))==null?void 0:Z.parentElement)??null,x=(g?t.familyPair:t.family1)-(d?d.offsetHeight/n:0)/2-De,z=i.offsetHeight/n,U=t.rule2-t.rule1,ke=(x-z-J-t.rule1)/U,V=Math.max(Ce,Math.min(1,ke));r.style.setProperty("--cf",`${V}`);const P=t.rule1+U*V+J,I=x-P;if(I<=0)return;let j=1;for(let X=0;X<5;X++){const q=i.offsetHeight/n;if(q<=I||(j=Math.max(Q,j*(I/q)),i.style.setProperty("--mf",`${j}`),j===Q))break}const $=i.offsetHeight/n/2,H=P+$,W=x-$,fe=H<=W?Math.max(H,Math.min(t.message,W)):(P+x)/2;r.style.setProperty("--my",`${fe}`)};m();let p=!0;return(f=document.fonts)==null||f.ready.then(()=>{p&&m()}),()=>{p=!1}},[v,R,a,l,w]),y.useLayoutEffect(()=>{var f;const r=L.current;if(!r||!v)return;const i=r.querySelector(".es-events");if(!i){r.style.removeProperty("--ef");return}const n=v/1080,m=()=>{r.style.setProperty("--ef","1");const g=i.offsetHeight/n,d=n*(_||1),k=960+(r.clientHeight/2-_e)/d,h=Math.min(Re,k)-te;r.style.setProperty("--ef",g>h?`${h/g}`:"1")};m();let p=!0;return(f=document.fonts)==null||f.ready.then(()=>{p&&m()}),()=>{p=!1}},[v,R,_,a,l,w]);const S=y.useMemo(()=>{var r,i;return[(r=a.familyColumns)==null?void 0:r.bride,(i=a.familyColumns)==null?void 0:i.groom].filter(n=>!!n&&n.length>0)},[a.familyColumns]),me=y.useMemo(()=>ge(...S),[S]),ye=!!(a.family1.trim()||a.family2.trim()),ue=y.useMemo(()=>({day:a.day,month:a.month,year:a.year,weekday:a.weekday,time:a.time,venueName:a.venueName,venueCity:a.venueCity,venueMapUrl:a.venueMapUrl}),[a.day,a.month,a.year,a.weekday,a.time,a.venueName,a.venueCity,a.venueMapUrl]),G=a.preEvent?Ve(a.preEvent):1;return e.jsxs("div",{ref:L,lang:l,className:"es"+(le?" es-reduced":""),"data-started":K?"1":"0","data-typo":N,"data-legible":T?"1":void 0,"data-script":c,style:{"--u":`${v/1080}px`,"--fit":`${R}`,"--vf":`${_}`,"--eyf":`${O}`},children:[e.jsx("style",{children:$e}),v>0?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"es-bg",style:{backgroundImage:`url(${we})`},"aria-hidden":"true"}),e.jsxs("div",{className:"es-card",children:[C.slice(0,2).map((r,i)=>e.jsx("div",{className:"es-row",style:u(C.length===1?t.eyebrowSolo:i===0?t.eyebrow1:t.eyebrow2),children:e.jsx("span",{className:"an a-soft es-eyebrow","data-fit":"680",style:{animationDelay:o(i===0?s.eyebrow1:s.eyebrow2)},children:r})},`${i}-${r}`)),e.jsx(ee,{centerY:t.rule1,width:220,delay:s.rule1}),e.jsx("div",{className:"es-row",style:M(t.name1),children:e.jsx("span",{className:"an a-pen es-name","data-fit":"700",style:{animationDelay:o(s.name1)},children:a.name1})}),e.jsx("div",{className:"es-row",style:M(t.amp),children:e.jsx("span",{className:"an a-bloom es-amp",style:{animationDelay:o(s.amp)},children:"&"})}),e.jsx("div",{className:"es-row",style:M(t.name2),children:e.jsx("span",{className:"an a-pen es-name","data-fit":"700",style:{animationDelay:o(s.name2)},children:a.name2})}),e.jsx(ee,{centerY:t.rule2,width:220,delay:s.rule2,compact:!0}),e.jsx("div",{className:"es-row es-message-row",children:e.jsx("p",{className:"an a-soft es-message",style:{animationDelay:o(s.message)},children:pe(a.message)})}),S.length>0?e.jsx("div",{className:"es-row es-families",style:u(t.familyPair),children:S.map((r,i)=>e.jsx("div",{className:"an a-rise es-fam-col","data-fit":"330",style:{animationDelay:o(i===0?s.family1:s.family2)},children:r.map((n,m)=>e.jsx("span",{className:n.kind==="names"?"es-family":"es-family-suffix",children:n.kind==="names"?e.jsx(he,{text:n.text,noteStyle:Te,reserve:ze(n,m,me)}):n.text},m))},i))}):ye?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"es-row",style:u(t.family1),children:e.jsxs("span",{className:"an a-rise es-family","data-fit":"700",style:{animationDelay:o(s.family1)},children:[a.family1," & ",a.family2]})}),e.jsx("div",{className:"es-row",style:u(t.family2),children:e.jsx("span",{className:"an a-rise es-family-suffix",style:{animationDelay:o(s.family2)},children:w.familySuffix})})]}):null,a.preEvent?e.jsxs("div",{className:"es-events","data-two-line":G>1?"":void 0,style:{"--lbl-lines":G},children:[e.jsx(ae,{label:a.preEvent.label,event:a.preEvent,directionsLabel:w.directions,delay:0}),e.jsx(ae,{label:a.preEvent.mainLabel,event:ue,directionsLabel:w.directions,delay:Ye})]}):e.jsxs(e.Fragment,{children:[e.jsx(Ue,{delay:s.dateFrame}),e.jsx("div",{className:"es-row",style:u(t.day),children:e.jsx("span",{className:"an a-num es-day",style:{animationDelay:o(s.day)},children:a.day})}),e.jsx("div",{className:"es-row",style:u(t.month),children:e.jsx("span",{className:"an a-track es-month","data-fit":"176",style:{animationDelay:o(s.month)},children:a.month})}),e.jsx("div",{className:"es-row",style:u(t.year),children:e.jsx("span",{className:"an a-rise es-year",style:{animationDelay:o(s.year)},children:a.year})}),e.jsx("div",{className:"es-row",style:u(t.weekday),children:e.jsx("span",{className:"an a-track es-weekday","data-fit":"200",style:{animationDelay:o(s.weekday)},children:a.weekday})}),e.jsx("div",{className:"es-row",style:u(t.time),children:e.jsx("span",{className:"an a-num es-time",style:{animationDelay:o(s.time)},children:a.time})}),B?e.jsx("div",{className:"es-row",style:u(t.note),children:e.jsx("span",{className:"an a-soft es-note","data-fit":"700",style:{animationDelay:o(s.note)},children:B})}):null,e.jsx("div",{className:"es-row",style:u(t.venue),children:e.jsx("span",{className:"an a-soft es-venue","data-fit":"720",style:{animationDelay:o(s.venue)},children:a.venueName})}),e.jsx("div",{className:"es-row",style:u(t.city),children:e.jsx("span",{className:"an a-rise es-city","data-fit":"720",style:{animationDelay:o(s.city)},children:a.venueCity})}),a.venueMapUrl?e.jsx("div",{className:"es-row",style:u(t.button),children:e.jsxs("a",{className:"an a-btn es-directions",style:{animationDelay:o(s.button)},href:a.venueMapUrl,target:"_blank",rel:"noreferrer",children:[e.jsx(ne,{}),e.jsx("span",{children:w.directions})]})}):null]})]})]}):null]})}const $e=`
.es{--ink:#5c4718;--soft:#6b5626;--gold:#a8926e;--gold-hi:#cdb891;--gold-deep:#8a744e;
  --cream:#f1efe9;
  --display:"Cinzel",Georgia,serif;
  --serif:"Cormorant Garamond",Georgia,serif;
  --text:"EB Garamond","Cormorant Garamond",Georgia,serif;
  /* KALİGRAFİ: Great Vibes'ın büyük "A"sı yukarı çıkan hiçbir hattı olmayan
     yuvarlak bir kâse → "Ayşe/Aslı/Ahmet" küçük harfle yazılmış gibi görünüyordu
     (müşteri bildirdi; Vintage'da da aynı sorun çıkmıştı, bkz. V_SCRIPT).
     Solo önce Allura'ya geçmişti; 27 Ağu'da BÜTÜN Élysée ailesi Ephesis'te
     birleşti (ürün kararı, bkz. ThemePresentationPreview I_SCRIPT_FACES) —
     Ephesis'in "A"sı yukarı çıkan düz gövdesiyle büyük harf okunur, latin-ext
     tam (ş/ğ/ı/Ç kendi glifi).
     PUNTO DEĞİŞMEDİ: Allura ile Ephesis'in x-yüksekliği 100px'te 30/31, yani
     aynı puntoda optik boy aynı; Ephesis satırı ayrıca daha DAR yazıyor
     ("Israr Shameem" 533 → 490), kutu her ekranda eskisinden rahat. */
  --script:"Ephesis","Allura","Great Vibes",cursive;
  /* Kabartma etkisi: üstten beyaz vurgu, altından sıcak gölge. Élysée'nin
     E_SM/E_MD/E_LG gölgeleriyle aynı mantık, ama --u ile ölçekli: poster her
     ekranda aynı derinlikte görünsün. */
  --emb-sm:0 calc(1 * var(--u)) 0 rgba(255,255,255,.86), 0 calc(-1 * var(--u)) 0 rgba(78,52,22,.12);
  --emb-md:0 calc(1.5 * var(--u)) calc(1 * var(--u)) rgba(255,255,255,.92), 0 calc(-1.5 * var(--u)) calc(1.5 * var(--u)) rgba(78,52,22,.18);
  /* Daralan ekranda küçülen birim: yatayda en geniş bloklar (davet mesajı ve
     tarih künyesi) --u yerine bunu kullanır. */
  --du:calc(var(--u) * var(--fit, 1));
  position:relative;width:100%;height:100%;min-height:100%;overflow:hidden;
  background:var(--cream);color:var(--ink);-webkit-font-smoothing:antialiased}
.es *{box-sizing:border-box;margin:0;padding:0}

/* Kemer karesi 1080×1920. Cover + 1.1 zoom ölçeğinde kaptan geniş/uzun
   olabildiği için flex yerine mutlak ortalama: taşma iki yandan eşit kırpılır
   (flex justify-content:center'da taşan kenar tarayıcıya göre tek yandan
   kesilebiliyor). */
.es-bg,.es-card{position:absolute;left:50%;top:50%;
  width:calc(1080 * var(--u));height:calc(1920 * var(--u))}
.es-bg{transform:translate(-50%,-50%);
  background-color:var(--cream);background-size:100% 100%;background-repeat:no-repeat}

/* Kısa kaplarda (tarayıcı çubuklu Safari, uygulama içi tarayıcılar, tablet)
   görünen dikey bant kompozisyonu taşıyamaz. Kabartma kemer TAM KANAMA kalsın
   diye zemini ayrı .es-bg katmanına aldık; ölçek yalnız YAZI karesine biner.
   Kartın merkezi her zaman görünen bandın da merkezi olduğu için --vf bütün
   bloğu simetrik toplar, hiçbir satır kırpılmaz. Uzun telefonlarda --vf = 1,
   yani kompozisyon hiç değişmez. */
.es-card{transform:translate(-50%,-50%) scale(var(--vf, 1))}

/* Satırlar merkezlerinden konumlanır. Taşıyıcının konum transform'u ile
   animasyon transform'u çakışmasın diye animasyon HER ZAMAN içteki .an
   çocuğuna uygulanır — taşıyıcı hiç animate edilmez. */
.es-row{position:absolute;left:50%;transform:translate(-50%,-50%);
  width:calc(880 * var(--u));display:flex;flex-direction:column;align-items:center;text-align:center}

/* Kapitel satırlarda letter-spacing son harfin de sağına eklenir; ortalanan
   kutu bu yüzden yarım aralık sola kayar — text-indent ile optik düzeltilir. */
.es-eyebrow,.es-family,.es-family-suffix,.es-month,.es-weekday,.es-city,.es-directions>span,
.es-ev-label,.es-ev-city{
  font-family:var(--display);font-weight:400;text-transform:uppercase;line-height:1.05;
  white-space:nowrap;letter-spacing:var(--tr);text-indent:calc(var(--tr) / 2);
  text-shadow:var(--emb-sm)}

/* Cormorant varsayılan olarak ESKİ STİL rakam kullanır: "19:00", "2026" ya da
   adresteki "No:50" x-yüksekliğinde, altı sarkık çıkar. Satır rakamları açılır. */
.es-eyebrow,.es-family,.es-weekday,.es-time,.es-year,.es-city,.es-venue,.es-directions>span,
.es-ev-label,.es-ev-city,.es-ev-venue{
  font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1}

/* --nf: içerik uzunsa JS'ten gelen sığdırma oranı (bkz. data-fit). Punto ile
   harf aralığı BİRLİKTE küçülür, yoksa oran doğrusal olmaz. Tanımsızsa 1.
   --capf: kapitel yüzü değişirse gövde farkını kapatan telafi çarpanı; ürünün
   kendi tipografisinde (Cinzel) 1'dir, yani hiçbir şeyi değiştirmez. Bkz.
   data-typo="lacy" bloğu. */
/* --eyf: üst duyurunun davetiyeye özel punto çarpanı (bkz. eyebrowScale).
   Harf aralığı puntoyla BİRLİKTE çarpılır — yoksa büyüyen glif/kapitel satırı
   kendi aralığına göre sıkışık görünürdü. Tanımsızsa 1: davetiyelerin geri
   kalanı tasarım puntosunda kalır. */
.es-eyebrow{--tr:calc(9 * var(--u) * var(--nf, 1) * var(--eyf, 1));
  font-size:calc(30 * var(--u) * var(--nf, 1) * var(--capf, 1) * var(--eyf, 1));color:var(--gold)}
.es-family{--tr:calc(5.5 * var(--u) * var(--nf, 1));font-size:calc(31 * var(--u) * var(--nf, 1) * var(--capf, 1));color:var(--ink)}
.es-family-suffix{--tr:calc(8 * var(--u));font-size:calc(25 * var(--u) * var(--capf, 1));color:var(--gold)}

/* Anne-baba modu: iki taraf yan yana. Sütun genişliği data-fit ile sınırlı
   (330 birim), aradaki boşluk kemerin iç açıklığında iki blok ayrı okunacak
   kadar geniş. Sütunlar TEPEDEN hizalanır: bir tarafta iki ad satırı varsa
   (ayrı soyadlı ebeveynler) öteki taraf aşağı sarkmaz. */
.es-families{flex-direction:row;justify-content:center;align-items:flex-start;
  gap:calc(60 * var(--u))}
/* data-fit SÜTUNDA durur, satırda değil: iki ebeveyn satırı ayrı ayrı
   sığdırılsaydı uzun olan küçülür, kısası büyük kalırdı — aynı sütunda iki farklı
   punto oluyordu. Sütun küçülünce soyadı da onunla küçülsün diye --nf buraya
   da eklenir (tek satırlık kalıpta soyadı yok, orada sabit kalır). */
.es-fam-col{display:flex;flex-direction:column;align-items:center;
  gap:calc(12 * var(--u))}
.es-fam-col .es-family-suffix{--tr:calc(8 * var(--u) * var(--nf, 1));
  font-size:calc(25 * var(--u) * var(--nf, 1) * var(--capf, 1))}
/* AÇIK ADRES — posterin en uzun kapitel satırı ve OKUNMASI GEREKEN tek satırı
   (mekân adı yanında ilçe/şehir/posta kodu). Üç yerden birden zorlaşıyordu:
   • Renk altındı (--gold, #a8926e): kremin ve zeminin kabartma çiçeklerinin
     üstünde kontrast 2.6:1 — dekoratif satırlar (üst duyuru, "AİLELERİ") için
     yeter, bilgi satırı için yetmez. Mekân adının mürekkebine bir basamak
     yakın olan --soft ile 6.2:1'e çıkar (WCAG AA), hiyerarşi korunur: mekân
     adı hâlâ daha koyu ve iki kat büyük.
   • Punto 27'ydi ve satır zaten data-fit ile küçülüyor: tam posta adresinde
     (39 karakter) 23.5 birime, telefonda ~12.5 CSS pikseline iniyordu.
   • Harf aralığı 6 birimdi. Kapitel bir satırda aralık GENİŞLİK bütçesinin
     büyük parçasını yer (39 karakter × 6 = 234 birim, satırın ~%28'i) ve o
     bütçe küçülterek harflerden geri alınıyordu. Aralığı 4'e çekmek uzun
     adreste puntoyu büyütür — kısa adreste ("İZMİR") satır yine kapitel
     görünür, yalnız bir tık toplu.
   Ölçüldü (iPhone 15 Pro genişliği, "Taşpınar, 06830 Gölbaşı/Ankara,
   Türkiye"): 12.6px → 14.2px, kontrast 2.6:1 → 6.2:1. */
.es-city{--tr:calc(4 * var(--u) * var(--nf, 1));font-size:calc(30 * var(--u) * var(--nf, 1) * var(--capf, 1));color:var(--soft)}

/* İsimler — Élysée kapağındaki akışkan kaligrafi. Script glifleri satır
   kutusundan taşar (üst kıvrım + alt kuyruk: g, y, ş); satır yüksekliği ve
   dört yana pay kesilmeyi önler. nowrap: uzun bir isim satıra bölünüp alttaki
   "&" işaretinin üstüne binmesin — sığmıyorsa bölünmek yerine --nf ile küçülür. */
.es-name{font-family:var(--script);font-weight:400;color:var(--gold);
  font-size:calc(114 * var(--u) * var(--nf, 1) * var(--cf, 1));line-height:1.24;white-space:nowrap;
  letter-spacing:calc(1 * var(--u));padding:0 calc(16 * var(--u));display:block;
  text-shadow:var(--emb-md)}
.es-amp{font-family:var(--script);font-weight:400;font-size:calc(46 * var(--u) * var(--cf, 1));
  line-height:1;color:var(--gold);display:block;text-shadow:var(--emb-sm)}

/* Punto, satır yüksekliği ve genişlik aynı --du ile ölçülür: dar ekranda blok
   küçülür ama satır sonları birebir korunur. Yalnız max-width kısılsaydı metin
   fazladan satıra taşar, üstteki ayraçla çakışırdı. */
/* --mf: metin ayraç ile aileler arasındaki payı aşarsa JS'ten gelen küçültme
   oranı (bkz. MSG_RULE_GAP/COUPLE_FIT_MIN geçişi). Punto ile satır aralığı
   BİRLİKTE küçülür — yoksa seyrek satırlı, dağılmış bir blok çıkardı. */
.es-message{font-family:var(--text);font-style:italic;font-weight:400;color:var(--soft);
  font-size:calc(38 * var(--du) * var(--mf, 1));line-height:calc(55 * var(--du) * var(--mf, 1));
  max-width:calc(700 * var(--du));white-space:pre-line;text-shadow:var(--emb-sm)}
.es-message-row{top:calc(var(--my, 834) * var(--u))}

/* ── tarih künyesi ──
   Süslü kartuşun içine yazılır; puntolar dalların bıraktığı serbest sütuna
   (~176 birim) göre seçildi. Dev gün rakamı metalik altın degrade ile dolar,
   ay adı / yıl / hafta günü / saat onun ALTINDA alt alta sıralanır. */
.es-datecard{position:absolute;left:50%;transform:translate(-50%,-50%);pointer-events:none}
.es-datecard>img{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none}
/* ALT KUYRUK PAYI (.es-day / .es-time). Cormorant'ın rakamları ESKİ USUL:
   3/4/5/7/9 taban çizgisinin ~0.20em altına iner, line-height:1 kutusu ise
   tabanın yalnız ~0.14em altında biter. Kuyruğu İKİ sınır birden kesiyor:
   background-clip:text arka planı ELEMANIN KUTUSUNA kadar boyar (dışarısı
   boyasız = görünmez) ve e-num'un bitiş karesindeki clip-path:inset(0) kenar
   kutusunda kırpar (animation-fill-mode:both ile kural üstte kalıcı). Canlıda
   akış temasında "03"teki 3'ün altı eksik göründü (müşteri bildirdi).
   Pay + EŞİT negatif kenar boşluğu: kutu aşağı büyür ama MARJ kutusu birebir
   aynı kalır — satır merkezleri (.es-row / .es-ev-stack) hiç kaymaz.
   YATAY PAY YOK, bilerek: bkz. L_GLYPH_BLEED_Y notu (box-sizing:border-box +
   max-width birleşince metni daraltıp kırpıyor). */
.es-day,.es-time{padding-bottom:.16em;margin-bottom:-.16em}
.es-day{font-family:var(--serif);font-weight:400;font-size:calc(136 * var(--du));line-height:1;
  letter-spacing:calc(-2 * var(--du));display:block;
  background-image:linear-gradient(172deg,var(--gold-hi) 0%,var(--gold) 48%,var(--gold-deep) 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;
  filter:drop-shadow(0 calc(1 * var(--u)) 0 rgba(255,255,255,.85))
         drop-shadow(0 calc(9 * var(--u)) calc(14 * var(--u)) rgba(124,104,70,.2))}
.es-month{--tr:calc(6.5 * var(--du) * var(--nf, 1));font-size:calc(26 * var(--du) * var(--nf, 1) * var(--capf, 1));
  color:var(--ink);text-shadow:var(--emb-md)}
.es-year{font-family:var(--serif);font-weight:400;font-size:calc(26 * var(--du));
  letter-spacing:calc(7 * var(--du));text-indent:calc(3.5 * var(--du));color:var(--soft);
  line-height:1;text-shadow:var(--emb-sm)}
/* Hafta günü ve saat ayrı satırlar: saat künyenin kapanışı olduğu için hafta
   gününden bir tık iri ve koyu. */
.es-weekday{--tr:calc(9 * var(--du) * var(--nf, 1));font-size:calc(26 * var(--du) * var(--nf, 1) * var(--capf, 1));
  color:var(--ink)}
.es-time{font-family:var(--serif);font-weight:500;font-size:calc(36 * var(--du));
  letter-spacing:calc(2.5 * var(--du));color:var(--ink);line-height:1;text-shadow:var(--emb-md)}

/* ── dipnot (tarihin altında, mekândan önce) ──
   Davet mesajıyla AYNI yüzde ve aynı italik sesle, ama ondan küçük ve daha
   soluk: poster hiyerarşisinde en alt basamak, bir dipnot gibi okunsun
   (Lacy'deki .lacy-note ile aynı fikir). nowrap + data-fit: uzun bir not iki
   satıra taşıp saat ya da mekân satırına binmek yerine (tuval sabit, satır
   kaydırılamaz) orantılı küçülür. */
.es-note{font-family:var(--text);font-style:italic;font-weight:400;color:var(--soft);
  white-space:nowrap;font-size:calc(28 * var(--u) * var(--nf, 1));line-height:1.15;
  text-shadow:var(--emb-sm)}

/* nowrap: uzun mekân adı iki satıra taşarsa hemen altındaki şehir satırının
   üstüne biner (tuval sabit, satırlar kaydırılamaz) — onun yerine küçülür. */
.es-venue{font-family:var(--text);font-weight:400;color:var(--ink);display:block;white-space:nowrap;
  font-size:calc(42 * var(--u) * var(--nf, 1));line-height:1.1;text-shadow:var(--emb-sm)}

/* ── ayraçlar ── */
.es-rule{position:absolute;left:50%;transform:translate(-50%,-50%);
  display:flex;align-items:center;justify-content:center;gap:calc(7 * var(--u));color:var(--gold)}
.es-rule-line{height:calc(1 * var(--u));flex:none;
  box-shadow:0 calc(1 * var(--u)) 0 rgba(255,255,255,.6)}
.es-rule-line.l{background:linear-gradient(90deg,transparent,rgba(168,146,110,.6));transform-origin:right center}
.es-rule-line.r{background:linear-gradient(90deg,rgba(168,146,110,.6),transparent);transform-origin:left center}
.es-rule-gem{display:flex;align-items:center;justify-content:center;flex:none}
.es-rule-gem>svg{width:100%;height:100%;display:block}

/* ── yol tarifi butonu: fildişi hap, altın yaldız kenar ── */
.es-directions{display:inline-flex;align-items:center;justify-content:center;gap:calc(11 * var(--u));
  min-width:calc(370 * var(--u));height:calc(80 * var(--u));padding:0 calc(28 * var(--u));
  border-radius:999px;border:calc(2 * var(--u)) solid transparent;color:var(--ink);text-decoration:none;
  background:linear-gradient(166deg,#fdfbf7 0%,#f7f3ea 45%,#efe8db 100%) padding-box,
             linear-gradient(150deg,#dcc79c 0%,#a8926e 42%,#cdb891 70%,#8a744e 100%) border-box;
  box-shadow:0 calc(5 * var(--u)) calc(12 * var(--u)) rgba(124,104,70,.18),
             inset 0 0 0 calc(3 * var(--u)) rgba(255,255,255,.92),
             inset 0 calc(2 * var(--u)) calc(3 * var(--u)) rgba(255,255,255,.85);
  -webkit-tap-highlight-color:transparent;transition:transform .25s ease}
.es-directions>span{--tr:calc(6 * var(--u));font-size:calc(27 * var(--u) * var(--capf, 1))}
.es-directions:active{transform:scale(.98)}
.es-pin{width:calc(29 * var(--u));height:calc(39 * var(--u));color:var(--gold);flex:none}

/* ═══ ÇİFT TÖREN: YAN YANA İKİ KÜNYE (data.preEvent) ═══
   Solda kına, sağda nikâh; her sütun kendi kartuşunu, kartuşun ALTINDA da kendi
   mekânını ve yol tarifi düğmesini taşır. Blok mutlak satır düzenine girmez —
   mekân adları farklı sayıda satıra sardığı için akışkan dizilir ve tamamı
   --ef ile EVENTS_TOP…EVENTS_BOTTOM bandına sığdırılır (bkz. useLayoutEffect).
   Yatayda ölçü --du'dur: dar telefonda iki sütun birlikte küçülür, aradaki
   boşluk oranını korur. */
.es-events{position:absolute;left:50%;top:calc(${te} * var(--u));
  transform:translateX(-50%) scale(var(--ef, 1));transform-origin:top center;
  display:flex;justify-content:center;align-items:stretch;gap:calc(${Ke} * var(--du))}
.es-ev{width:calc(${D} * var(--du));display:flex;flex-direction:column;
  align-items:center;text-align:center}
/* Sütun başlığı ("KINA" / "NİKÂH") — kartuşun hemen üstünde. Etiket olmadan iki
   tarihin hangi törene ait olduğu okunmaz.

   YÜZ VE RENK MEKÂN SATIRINDAN (.es-ev-venue) GELİR: müşteri başlığın açık adres
   ile aynı yazı tipinde ve aynı renkte olmasını istedi. Bu yüzden aile
   var(--display) (Cinzel kapitel) değil var(--text), renk de altın değil
   mürekkep. Kapitel grup kuralındaki değerleri ezer — aynı özgüllük, sonra
   geliyor. Kapitel telafisi (--capf) de düştü: o çarpan Cinzel'in gövde farkını
   kapatmak içindi, metin yüzünde karşılığı yok.

   DÜZEN KAPİTEL KALIR: büyük harf, harf aralığı ve kalınlık (700) müşterinin
   önceki isteği — bu adım yalnız yüzü ve rengi taşıdı.

   EB Garamond'un 700 kesimi index.html'deki aileye EKLENDİ; ailede yalnız 400
   vardı ve 700 istendiğinde tarayıcı sahte kalınlaştırma yapardı.

   Etiketler kısa olduğu için genişleyen satır sütunu taşırmaz; data-fit sınırı
   yine de 300 biriminde duruyor, uzun bir tören adı gelirse kendiliğinden
   küçülür.

   BAŞLIK İKİ SATIRA DA AÇILABİLİR: kırılma .es-ev-city ile aynı kalıpta VERİDEN
   gelir (kapitel grup kuralındaki nowrap burada geçersiz kılınır). Tek satırda
   kalsaydı "Nikâh & Düğün & Kına" gibi üç törenlik bir başlık (bkz. Cansel &
   Arif) data-fit ile 300 birime sığmak için şehir satırının bile altına
   küçülürdü. white-space:pre — satır YALNIZ elle verilen yerde bölünür, yani
   data-fit ölçümü (genişlik = en uzun satır) bozulmaz. */
.es-ev-label{--tr:calc(6.5 * var(--du) * var(--nf, 1));
  font-family:var(--text);font-size:calc(26 * var(--du) * var(--nf, 1));
  font-weight:700;color:var(--ink);text-shadow:var(--emb-md);white-space:pre}
/* Başlıklardan biri elle kırılmışsa İKİ sütun da AYNI yükseklikte başlık kutusu
   ayırır (satır sayısı --lbl-lines ile gelir): yoksa kısa başlığın kartuşu
   ötekinden bir satır yukarıda başlar ve iki tarih aynı hizada durmaz. Kutu
   --nf'SİZ ölçüden kurulur ki küçülen sütun ötekini kaydırmasın; kısa başlık
   kutunun ÜSTÜNE oturur, böylece iki başlığın ilk satırı aynı çizgide okunur.
   Punto burada --capf taşımaz: başlığın yüzü kapitel ailesinden çıkarıldı (üstte),
   kutu da o puntoyla birebir aynı ölçüden kurulmalı.
   Tek satırlık başlıklarda (bkz. Sevde & Alptuğ) kural HİÇ kurulmaz — o
   davetiyeler birebir eskisi gibi kalır. */
.es-events[data-two-line] .es-ev-label{line-height:1.28;
  min-height:calc(var(--lbl-lines, 2) * 1.28 * 26 * var(--du))}
.es-ev-card{position:relative;width:calc(${D} * var(--du));
  height:calc(${Ie} * var(--du));margin-top:calc(18 * var(--du))}
.es-ev-card>img{position:absolute;inset:0;width:100%;height:100%;display:block;
  user-select:none;-webkit-user-drag:none}
/* Kartuşun içi: --du burada EV_CARD_SCALE ile yeniden tanımlanır, böylece
   .es-day/.es-month/.es-year/.es-weekday/.es-time TEK TÖRENDEKİ ölçülerini
   koruyup kartuşla birlikte küçülür (satır sınıfları hiç çatallanmaz).
   Aralıklar tek törendeki satır merkezlerinden gelir (1223/1326/1370/1414/1458);
   künyenin optik merkezi kartuşun merkezinden 18.5 birim YUKARIDADIR. */
.es-ev-stack{--du:calc(var(--u) * var(--fit, 1) * ${Pe});
  position:absolute;left:50%;top:50%;
  transform:translate(-50%,calc(-50% - 18.5 * var(--du)));
  display:flex;flex-direction:column;align-items:center;width:max-content}
.es-ev-stack .es-month{margin-top:calc(21.4 * var(--du))}
.es-ev-stack .es-year{margin-top:calc(17.4 * var(--du))}
.es-ev-stack .es-weekday{margin-top:calc(17.4 * var(--du))}
.es-ev-stack .es-time{margin-top:calc(12.4 * var(--du))}
/* Mekân adı SARAR (tek törende nowrap + küçültme): 300 birimlik sütunda
   "Kağıthane Belediyesi Evlendirme Dairesi" küçültülseydi okunmaz olurdu. */
.es-ev-venue{font-family:var(--text);font-weight:400;color:var(--ink);
  font-size:calc(31 * var(--du));line-height:1.24;margin-top:calc(10 * var(--du));
  text-wrap:balance;text-shadow:var(--emb-sm)}
/* İlçe/şehir satırı: kapiteller harf aralığıyla birlikte geniş yer kapladığı
   için "İLÇE / ŞEHİR" tek satıra sığmıyor, sarınca da ayraç satır sonunda
   sallantıda kalıyordu ("KAĞITHANE /" + "İSTANBUL"). Bu yüzden kırılma
   VERİDEN gelir (pre-line) ve iki sütunda da aynı iki satırlık kalıba oturur. */
/* Renk ve ölçü tek törendeki adres satırıyla aynı gerekçeyle ayarlandı (bkz.
   .es-city): altın yerine --soft, punto bir tık büyük, aralık bir tık toplu.
   Punto oradan küçük kalır — sütun 300 birim ve satır ORADA sarmıyor, veriden
   gelen kırılmayla iki satır oluyor (bkz. mainCity "İlçe
Şehir"). */
.es-ev-city{--tr:calc(3.5 * var(--du));font-size:calc(26 * var(--du) * var(--capf, 1));
  color:var(--soft);margin-top:calc(8 * var(--du));white-space:pre-line;line-height:1.32}
/* Düğme sütunun DİBİNE oturur: bir mekân adı iki satır, öteki tek satır olsa
   bile iki düğme aynı hizada durur. */
.es-ev-foot{margin-top:auto;padding-top:calc(16 * var(--du))}
.es-ev-btn{min-width:calc(230 * var(--du));height:calc(62 * var(--du));
  padding:0 calc(14 * var(--du));gap:calc(8 * var(--du))}
.es-ev-btn>span{--tr:calc(4.5 * var(--du));font-size:calc(20 * var(--du) * var(--capf, 1))}
.es-ev-btn .es-pin{width:calc(22 * var(--du));height:calc(30 * var(--du))}

/* ESKİ KALİGRAFİ — 27 Ağu ÖNCESİ YAYIMLANMIŞ DAVETİYELER (data-script="allura").
   Ürün o tarihte Ephesis'e geçti; bağlantısı çoktan dağıtılmış davetiyelerin
   kapağı kendiliğinden değişmesin diye eski yüz burada duruyor (seçimi
   PublicInvitationPage yapar, bkz. ELYSEE_EPHESIS_CUTOFF). PUNTO YOK: iki yüzün
   x-yüksekliği 100px'te 30/31, aynı puntoda optik boy aynı — yalnız aile
   değişir. */
.es[data-script="allura"]{--script:"Allura","Ephesis","Great Vibes",cursive;}

/* ═══ LACY TİPOGRAFİSİ — TEK DAVETİYEYE AÇILIR (data-typo="lacy") ═══
   Müşteri bu davetiyede Élysée'nin yazı ailelerini değil LACY ürününün
   yüzlerini istedi (bkz. PublicInvitationPage → ELYSEE_SOLO_LACY_TYPE_SLUGS).

   KOMPOZİSYON DEĞİŞMEZ: satır merkezleri (Y), süslü kartuş, ayraçlar ve
   beliriş çizelgesi (BEAT) aynen kalır — değişen yalnız yazı yüzleri ve
   onların metrik farkını karşılayan puntolar. Roller Lacy'deki karşılığına
   göre eşlenir (bkz. features/lacy/LacyInvitationFlow → LACY_CSS):
     kapiteller   Cinzel     → Cormorant Garamond 500   (.lacy-eyebrow ailesi)
     isimler      Ephesis    → Bodoni Moda              (.lacy-name)
     "&"          Ephesis    → Pinyon Script            (.lacy-amp)
     dev gün rak. Cormorant  → Bodoni Moda              (.lacy-day)
   Davet mesajı, mekân, yıl ve saat İKİ ÜRÜNDE DE aynı yüzde (EB Garamond /
   Cormorant Garamond) olduğu için hiç ellenmez. */
.es[data-typo="lacy"]{
  --display:"Bodoni Moda","Playfair Display",Georgia,serif;
  --script:"Pinyon Script","Great Vibes",cursive;
  /* Kapitel telafisi. Canvas'ta 100px'te ölçüldü ("KINAMIZA" kapitel yüksekliği):
     Cinzel 400 → 72, Cormorant Garamond 500 → 66. Aynı puntoda kapiteller %8
     alçalıyor, yani üst duyuru / aileler / künye satırları kompozisyonda geri
     çekiliyordu. 72/66 = 1.09 ile satırlar tam eski optik boylarına döner;
     genişleyen satırı data-fit zaten kendi sınırına sığdırır. */
  --capf:1.09;
  /* PALET DE LACY'DEN. Lacy tek bir mürekkep rengi kullanır (#726351) ve altını
     YALNIZ üç yerde: üst başlık, aile soyadı satırı ve "&". Élysée Solo'da ise
     altın posterin ana rengiydi — isimler ve dev gün rakamı da altındı.
     Élysée'nin ikinci mürekkebi (--soft) Lacy'de yok: mesaj, yıl ve dipnot da
     aynı mürekkeple yazılır, o yüzden ikisi de tek renge bağlanır. */
  --ink:#726351;
  --soft:#726351;
  --gold:#b28a5d}

/* Kapiteller Lacy'de DISPLAY değil SERİF ailesindedir; Cormorant ince çizgili
   olduğu için orada 500 ile dizilir (Cinzel 400'de zaten dolgundu).

   .es-ev-label bu listede DEĞİL: tören başlığı artık kapitel yüzünü değil mekân
   satırının metin yüzünü izliyor (bkz. yukarısı) ve mekân satırı iki tipografide
   de aynı yüzde kalıyor. */
.es[data-typo="lacy"] .es-eyebrow,
.es[data-typo="lacy"] .es-family,
.es[data-typo="lacy"] .es-family-suffix,
.es[data-typo="lacy"] .es-month,
.es[data-typo="lacy"] .es-weekday,
.es[data-typo="lacy"] .es-city,
.es[data-typo="lacy"] .es-directions>span,
.es[data-typo="lacy"] .es-ev-city{font-family:var(--serif);font-weight:500}

/* İsimler: kaligrafi yerine Bodoni.
   • Punto 114 → 100: kaligrafinin gövde yüksekliği Bodoni'nin çok altında
     (100px'te "Beyza" — ölçüm Allura döneminde yapıldı: 61 üst / 37 alt;
     bugünkü Ephesis 63 / 31 ile aynı yerde durur — Bodoni 75 / 27), yani AYNI
     puntoda serif isim gözle görülür biçimde irileşir; iki isim satırı
     (aralık 92 birim) ve aradaki "&" birbirine değerdi. 100 puntoda satırın
     kapladığı 102 birim, 92'lik aralığa "&" için pay bırakarak oturur.
   • line-height 1.24 → 1.34: a-pen animasyonu fill-mode:both ile clip-path'i
     üzerinde BIRAKIR, yani metin kalıcı olarak satır kutusuna kırpılır.
     Bodoni'nin aksanları ve alt kuyrukları (Ö/Ü/Ğ, y/g/ş) 1.24'lük kutuyu
     taşırıyordu — aynı ölçüm Lacy'de de yapılmıştı, bkz. .lacy-name.
   • letter-spacing: Lacy'nin sıkılığı (-8/176 ≈ -0.045em) korunur; negatif
     değer ortalanan kutuyu kaydırdığı için text-indent optik yarısını geri
     verir — yine .lacy-name ile aynı kalıp. */
.es[data-typo="lacy"] .es-name{font-family:var(--display);
  font-size:calc(100 * var(--u) * var(--nf, 1) * var(--cf, 1));line-height:1.34;
  letter-spacing:calc(-4.5 * var(--u) * var(--nf, 1));text-indent:calc(-2.2 * var(--u) * var(--nf, 1))}

/* "&" Pinyon Script'e geçer ve 46 → 84 büyür. İki gerekçe:
   • Pinyon'un ampersandı gövdede Allura'nınkinden alçak oturuyor (100px'te
     yükseklik 49'a karşı 58) — aynı puntoda daha ufak çıkıyor.
   • İsimler kaligrafiden Bodoni'ye geçince satırların görsel ağırlığı arttı;
     eski punto iki dolgun serif satırın arasında kayboluyordu. Lacy'de bağlaç
     isimlerin neredeyse boyunda durur (158/176); burada 84 o yöne gider ama
     Élysée'nin ölçülü bağlacını korur — üstteki ve alttaki paylar ~20 birim.
   Yükseklik 84 puntoda 41 birim, iki isim satırının arasındaki 82 birimlik
   boşluğa rahat oturur. */
.es[data-typo="lacy"] .es-amp{font-size:calc(84 * var(--u) * var(--cf, 1))}

/* Dev gün rakamı Lacy'de Bodoni'dir ve orada 120 birimde durur. Cormorant'ın
   satır rakamları gövdede daha ufak oturduğu için Élysée'deki 136'nın optik
   ağırlığına Bodoni 120 ile ulaşır — 100px'te "16" yüksekliği Cormorant 67,
   Bodoni 76: 136 × 0.67 = 91.1 ile 120 × 0.76 = 91.2, yani rakam kartuşta
   birebir eski boyunda kalır. Harf aralığı da Lacy'ninkine döner:
   Cormorant için verilen negatif değer Bodoni'de rakamları birbirine
   yapıştırıyordu.

   RENK: Lacy'de dev rakam düz mürekkeptir, altın DEĞİL — bu yüzden Élysée'nin
   metalik degradesi sökülür (background-clip:text ile boyanan metin yeniden
   normal renge döner). Kabartma gölgesi (filter) KALIR: o posterin geneline
   ait bir etki, yazı rengi değil — ve kaldırılırsa rakam kemerin dokusundan
   kopardı. */
.es[data-typo="lacy"] .es-day{font-family:var(--display);
  font-size:calc(120 * var(--du));
  letter-spacing:calc(2 * var(--du));text-indent:calc(1 * var(--du));
  background-image:none;color:var(--ink);-webkit-text-fill-color:currentColor}

/* İsimler Lacy'de altın değil mürekkep renginde; "&" ise altın kalır (Lacy'de
   de bağlaç altındır, bkz. .lacy-amp). */
.es[data-typo="lacy"] .es-name{color:var(--ink)}

/* Şehir/adres satırı Lacy'de kapitel ailesinin geri kalanıyla aynı mürekkepte
   yazılır; Élysée'de altındı. */
.es[data-typo="lacy"] .es-city{color:var(--ink)}

/* Dipnot artık mekân ve saatle AYNI mürekkepte (Élysée'nin ikinci tonu --soft
   Lacy'de yok). Basamak farkını punto ve italik taşır; SOLUKLAŞTIRMA EKLEME:
   .lacy-note'taki "opacity:.82" Lacy'de de hiç çalışmıyor, çünkü .an
   animasyonu fill-mode:both ile bitiş karesindeki opacity:1'i elemanın
   üzerinde bırakıp kuralı eziyor. Yani Lacy'nin GERÇEKTE çizdiği renk tam
   opak mürekkeptir ve burada eşleşen de odur. */

/* ═══ OKUNURLUK — TEK DAVETİYEYE AÇILIR (data-legible) ═══
   Müşteri davetiyeyi yaşlı misafirlere gönderecek ve yazıların daha okunur
   olmasını istedi (bkz. PublicInvitationPage → design.legibleText).

   PUNTO DEĞİŞMEZ, bilerek: satırlar kemerin içinde sabit merkezlerde durur ve
   her punto o yere göre ölçüldü — büyüyen satır komşusuna ya da kartuşun
   dallarına biner. Okunurluk üç yerden gelir:
   • Renk. Bilgi satırları (mesaj, aileler, künye, mekân, adres, düğme) daha
     koyu mürekkepte: kremde --ink 7.7:1 / --soft 6.1:1 → 9.8:1. Altın satırlar
     (üst duyuru, "AİLELERİ", isimler, "&") koyu antik altında: 2.6:1 → 5.0:1.
     Dev gün rakamının degradesi, ayraçlar ve iğne dekordur, ellenmez.
   • Kalınlık. Kapitel satırlar Cinzel 400 → 500, yıl ile saat Cormorant 600 —
     ikisi de index.html'de YÜKLÜ kesimler (yüklü olmayan kesimi tarayıcı sahte
     kalınlaştırır). Davet mesajı italik 400'de kalır: EB Garamond'un italiğinde
     başka kesim yüklü değil; düz yazı denendi, müşteri italiği seçti.
   • Gölge. Kabartmanın beyaz vurgusu küçük puntoda harf kenarını yumuşatıyor;
     küçük satırlardan kalkar. Kaligrafi isimler tek kesim olduğu için çizgileri
     0.9 birim dolgunlaştırılır.
   Tören başlığı (.es-ev-label) iki hatta farklı yüz ve renkte, burada yalnız
   gölgesi kalkar. Palet ürünün kendi tipografisine göre seçildi; Lacy yüzleriyle
   (data-typo="lacy") birlikte açılırsa renkler buradaki koyu tonlara döner. */
.es[data-legible]{--l-ink:#4a3811;--l-gold:#7a6337;-webkit-font-smoothing:auto}
.es[data-legible] .es-eyebrow,.es[data-legible] .es-family,.es[data-legible] .es-family-suffix,
.es[data-legible] .es-month,.es[data-legible] .es-weekday,.es[data-legible] .es-city,
.es[data-legible] .es-directions>span,.es[data-legible] .es-ev-city{font-weight:500}
.es[data-legible] .es-year,.es[data-legible] .es-time{font-weight:600}
.es[data-legible] .es-message,.es[data-legible] .es-family,.es[data-legible] .es-month,
.es[data-legible] .es-year,.es[data-legible] .es-weekday,.es[data-legible] .es-time,
.es[data-legible] .es-note,.es[data-legible] .es-venue,.es[data-legible] .es-city,
.es[data-legible] .es-directions,.es[data-legible] .es-ev-venue,.es[data-legible] .es-ev-city{color:var(--l-ink)}
.es[data-legible] .es-eyebrow,.es[data-legible] .es-family-suffix,
.es[data-legible] .es-name,.es[data-legible] .es-amp{color:var(--l-gold)}
.es[data-legible] .es-message,.es[data-legible] .es-eyebrow,.es[data-legible] .es-family,
.es[data-legible] .es-family-suffix,.es[data-legible] .es-month,.es[data-legible] .es-year,
.es[data-legible] .es-weekday,.es[data-legible] .es-time,.es[data-legible] .es-note,
.es[data-legible] .es-venue,.es[data-legible] .es-city,.es[data-legible] .es-directions>span,
.es[data-legible] .es-ev-label,.es[data-legible] .es-ev-venue,.es[data-legible] .es-ev-city{text-shadow:none}
.es[data-legible] .es-name{-webkit-text-stroke:calc(0.9 * var(--u)) currentColor}

/* ── beliriş: her öğe kendi animation-delay'i ile sıraya girer ── */
.an{animation-duration:1.25s;animation-timing-function:cubic-bezier(.22,1,.36,1);
  animation-fill-mode:both;animation-name:e-rise;will-change:opacity,transform}
.a-soft{animation-name:e-soft}
/* İsimler soldan sağa el yazısıyla yazılıyormuş gibi açılır (Élysée kapağının
   penWrite hareketinin CSS karşılığı). */
.a-pen{animation-name:e-pen;animation-duration:2.1s;animation-timing-function:cubic-bezier(.33,.9,.3,1)}
.a-bloom{animation-name:e-bloom;animation-duration:1.1s}
.a-num{animation-name:e-num;animation-duration:1.5s}
.a-track{animation-name:e-track;animation-duration:1.4s}
.a-btn{animation-name:e-btn;animation-duration:1.15s}
/* Kartuş kabartma bir mühür gibi zeminden yükselir. */
.a-frame{animation-name:e-frame;animation-duration:1.7s;animation-timing-function:cubic-bezier(.2,.9,.25,1)}
.es-rule-line{animation-name:e-line;animation-duration:1.35s}
.es-rule-gem{animation-name:e-gem;animation-duration:.95s}

@keyframes e-rise{from{opacity:0;transform:translateY(calc(16 * var(--u)))}to{opacity:1;transform:none}}
@keyframes e-soft{from{opacity:0;transform:translateY(calc(16 * var(--u)));filter:blur(calc(6 * var(--u)))}
  to{opacity:1;transform:none;filter:blur(0)}}
/* Kaligrafi: soldan sağa açılan maske + hafif yukarı süzülme. */
@keyframes e-pen{from{opacity:0;clip-path:inset(0 100% 0 0);transform:translateY(calc(14 * var(--u)))}
  22%{opacity:1}to{opacity:1;clip-path:inset(0 0 0 0);transform:none}}
@keyframes e-bloom{from{opacity:0;transform:scale(.7) rotate(-6deg);filter:blur(calc(7 * var(--u)))}
  to{opacity:1;transform:none;filter:blur(0)}}
/* Rakamlar alttan "dolarak" belirir — kabartma bir kalıptan yükseliyormuş gibi. */
@keyframes e-num{from{opacity:0;transform:translateY(calc(14 * var(--u)));clip-path:inset(100% 0 0 0)}
  to{opacity:1;transform:none;clip-path:inset(0 0 0 0)}}
/* Kapiteller harf aralığı kapanarak yerine oturur (Élysée'nin trackIn'i). */
@keyframes e-track{from{opacity:0;letter-spacing:calc(var(--tr) + 14 * var(--u))}
  to{opacity:1;letter-spacing:var(--tr)}}
@keyframes e-btn{from{opacity:0;transform:translateY(calc(14 * var(--u))) scale(.9)}to{opacity:1;transform:none}}
@keyframes e-line{from{opacity:0;transform:scaleX(0)}to{opacity:1;transform:none}}
@keyframes e-gem{from{opacity:0;transform:scale(.35) rotate(-50deg)}to{opacity:1;transform:none}}
@keyframes e-frame{from{opacity:0;transform:scale(.93);filter:blur(calc(4 * var(--u)))}
  to{opacity:1;transform:none;filter:blur(0)}}

/* Intro perdesi açılana kadar tüm saatler duraklatılır (bkz. started). */
.es[data-started="0"] .an{animation-play-state:paused!important}

/* Animasyon yalnızca .an öğelerinde; .es-row / .es-rule taşıyıcılarının konum
   transform'u burada sıfırlanmadığı için düzen bozulmaz. */
.es-reduced .an{animation:none!important;opacity:1!important;transform:none!important;
  filter:none!important;clip-path:none!important}
@media (prefers-reduced-motion:reduce){
  .es .an{animation:none!important;opacity:1!important;transform:none!important;
    filter:none!important;clip-path:none!important}
}
`;export{oa as ElyseeSoloInvitationFlow};
