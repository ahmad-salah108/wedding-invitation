import{r as y,j as a}from"./vendor-react-DqIFySmy.js";import{f as ae,C as ee,c as ne,b as te,j as re,r as ie}from"./rsvpAlreadyResponded-BdtHhRWd.js";import{y as se,z as le,A as Da,B as oe,C as ce,D as de}from"./PrensSoloInvitationData-DbFmv5sc.js";import{u as pe}from"./vendor-motion-Ba6B3qqp.js";import"./index-CB9hh0-0.js";import"./eventTime-C8pg_ebY.js";import"./miniGameResultService-x4HCHBoF.js";import"./useBuilderStore-DqeTWbmV.js";import"./themes-D6CFxGut.js";import"./themeBehaviorRegistry-Cpxna2jh.js";import"./themeManifest-CvVbbt6q.js";import"./singlePageThemes-plxtv8cO.js";import"./musicLibrary-BxvZkHG9.js";import"./babyShowerLittleCaptainPreview-BknNDqZS.js";/*! Invitely — in-vitely.com | Copyright (c) 2026 Yusuf Bilge Özpolat, Ceren Ünlü. Tüm hakları saklıdır / All rights reserved. Bu dosyanın kopyalanması, değiştirilerek veya marka adı değiştirilerek yeniden yayınlanması yasaktır. Unauthorised copying or redeployment is prohibited. destek@in-vitely.com */const me={w:852,h:1846,sliceL:290,sliceR:562,rowA:700,rowB:1146,band:60};function fe(e,t,p,i){const{w:r,h,sliceL:v,sliceR:k,rowA:m,rowB:S,band:x}=me,o=x/2,c=Math.min(p/r,i/h),T=Math.max(0,p-r*c),X=Math.max(0,i-h*c);e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high";const b=(j,Y,V,U,I,ia,F,W)=>{F<=0||W<=0||e.drawImage(t,j,Y,V,U,Math.floor(I),Math.floor(ia),Math.ceil(F)+1,Math.ceil(W)+1)};if(T>=X){const j=T/2;b(0,0,v-o,h,0,0,(v-o)*c,i),b(v-o,0,x,h,(v-o)*c,0,x*c+j,i),b(v+o,0,k-v-x,h,(v+o)*c+j,0,(k-v-x)*c,i),b(k-o,0,x,h,(k-o)*c+j,0,x*c+j,i),b(k+o,0,r-k-o,h,(k+o)*c+T,0,(r-k-o)*c,i)}else{const j=X/2;b(0,0,r,m-o,0,0,p,(m-o)*c),b(0,m-o,r,x,0,(m-o)*c,p,x*c+j),b(0,m+o,r,S-m-x,0,(m+o)*c+j,p,(S-m-x)*c),b(0,S-o,r,x,0,(S-o)*c+j,p,x*c+j),b(0,S+o,r,h-S-o,0,(S+o)*c+X,p,(h-S-o)*c)}}const ba=new Map;function ue(e){let t=ba.get(e);return t||(t=new Promise((p,i)=>{const r=new Image;r.decoding="async",r.onload=()=>p(r),r.onerror=()=>{ba.delete(e),i(new Error("frame image failed"))},r.src=e}),ba.set(e,t)),t}function Fa({src:e,className:t}){const p=y.useRef(null);return y.useEffect(()=>{const i=p.current;if(!i)return;let r=null,h=!0;const v=()=>{if(!r||!h)return;const m=i.getBoundingClientRect();if(!m.width||!m.height)return;const S=Math.min(window.devicePixelRatio||1,3),x=Math.round(m.width*S),o=Math.round(m.height*S);i.width!==x&&(i.width=x),i.height!==o&&(i.height=o);const c=i.getContext("2d");c&&(c.clearRect(0,0,x,o),fe(c,r,x,o),i.dataset.drawn="1")};ue(e).then(m=>{r=m,v()}).catch(()=>{});const k=typeof ResizeObserver<"u"?new ResizeObserver(v):null;return k==null||k.observe(i),window.addEventListener("resize",v),()=>{h=!1,k==null||k.disconnect(),window.removeEventListener("resize",v)}},[e]),y.createElement("canvas",{ref:p,className:t,"aria-hidden":"true"})}const ma="/themes/s%C3%BCnnet/minimal/background.png",G={w:852,h:1846},La=G.w/2,ta=G.h/2,N={divTop:242,sub:288,name:374,event:468,mid:530,date:1190,button:1614,buttonPair:1514},he=108,ve=72,ge=190,ra=260,Q={top:N.mid+28,bottom:N.date-ra/2-34},wa=.6,Oa=.9,ye=[.95,.9,.85,.8],xe=56,ka={top:N.date+ra/2+26,bottom:N.button-38-20},be=N.buttonPair-38-20,fa={venue:54,address:36},Wa=10,ea={venueAt:.72,addressAt:.86,gain:1.2,min:.45},g={sub:600,name:660,event:640,signature:620,role:560,programTitle:600,contact:640,familyName:290,familyRole:290,hint:410,dateSide:215,month:320,venue:660,address:660,button:400},na={top:240,bottom:1604},we=632,Na=.5,Ia={number:46,time:104},ke=1702,Ne=118,je=34,ze=740,$a=ta-238,Pe=1654-ta,Me=1738-ta,Re=na.bottom+2-ta,Ba=44,Se=28,Te=64,Ga=.55,f={divTop:.3,sub:.75,name:1.2,event:2.1,mid:2.6,message:3,sigLine:3.55,role:3.7,signature:3.85,day:4.3,month:4.55,weekday:4.7,year:4.7,time:5.05,contact:5.2,venue:5.45,address:5.65,button:5.95,calendar:6.2,hint:6.65},l=e=>`${e}s`,C=e=>({top:`calc(${e} * var(--u))`}),ja=(e,t)=>({top:`calc((${e} + var(--nd, 0) * ${t}) * var(--u))`}),Ee=e=>String(e).padStart(2,"0"),_e=(e,t=0)=>({top:`calc((${(Q.top+Q.bottom-t)/2} + var(--nd, 0) * 0.5 + ${(ra+e)/2} * (1 - var(--ds, 1))) * var(--u))`}),Ce=(e,t=0)=>({top:`calc((${N.date+e/2-t} + ${(ra+e)/2} * (1 - var(--ds, 1))) * var(--u))`});function Ae(e,t){if(re(e))return ie(e);const p=t.map(r=>r.trim()).find(r=>r&&e.includes(r));if(!p)return e;const i=e.indexOf(p);return a.jsxs(a.Fragment,{children:[e.slice(0,i),a.jsx("strong",{className:"pn-msg-name",children:p}),e.slice(i+p.length)]})}function De({delay:e,y:t,nd:p=0}){return a.jsx("div",{className:"pn-row",style:p?ja(t,p):C(t),"aria-hidden":"true",children:a.jsxs("span",{className:"pn-diarule",children:[a.jsx("span",{className:"an a-exp pn-ln l",style:{animationDelay:l(e)}}),a.jsx("span",{className:"an a-fade pn-dia",style:{animationDelay:l(e+.3)}}),a.jsx("span",{className:"an a-exp pn-ln r",style:{animationDelay:l(e)}})]})})}function Le(){return a.jsx("svg",{className:"pn-hint-svg",viewBox:"0 0 40 22","aria-hidden":"true",children:a.jsx("path",{d:"M 3 4 L 20 18 L 37 4",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"})})}function Oe({program:e,seen:t,pageRef:p}){const i=e.items.some(h=>h.time),r=Math.min(.12,2/e.items.length);return a.jsxs("section",{ref:p,className:"pn-page pn-page2","data-seen":t?"1":"0","aria-label":e.title,children:[a.jsx("div",{className:"pn-bg",style:{backgroundImage:`url(${ma})`},"aria-hidden":"true"}),a.jsx(Fa,{src:ma,className:"pn-frame"}),a.jsx("div",{className:"pn-card",children:a.jsxs("div",{className:"pn-prog-block",style:C((na.top+na.bottom)/2),children:[a.jsx("span",{className:"an a-exp pn-divh",style:{animationDelay:l(.15)},"aria-hidden":"true"}),a.jsx("h2",{className:"an a-blur pn-ptitle","data-fit":g.programTitle,style:{animationDelay:l(.35)},children:e.title}),a.jsxs("span",{className:"pn-diarule pn-prog-rule","aria-hidden":"true",children:[a.jsx("span",{className:"an a-exp pn-ln l",style:{animationDelay:l(.9)}}),a.jsx("span",{className:"an a-fade pn-dia",style:{animationDelay:l(1.2)}}),a.jsx("span",{className:"an a-exp pn-ln r",style:{animationDelay:l(.9)}})]}),a.jsx("div",{className:"pn-prog",style:{"--pcol":`${i?Ia.time:Ia.number}`},children:a.jsx("ol",{className:"pn-plist",children:e.items.map((h,v)=>a.jsxs("li",{className:"an a-fade pn-pi",style:{animationDelay:l(1.2+v*r)},children:[a.jsx("span",{className:"pn-pi-no"+(i?" is-time":""),children:i?h.time:Ee(v+1)}),a.jsxs("span",{className:"pn-pi-body",children:[h.title?a.jsx("span",{className:"pn-pi-title",children:h.title}):null,h.description?a.jsx("span",{className:"pn-pi-desc",children:h.description}):null]})]},v))})})]})})]})}function Ie(){return a.jsxs("svg",{className:"pn-btn-pin",viewBox:"0 0 24 24","aria-hidden":"true",children:[a.jsx("path",{d:"M 12 22 C 12 22 6 14 6 9 a 6 6 0 0 1 12 0 c 0 5 -6 13 -6 13 z",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"}),a.jsx("circle",{cx:"12",cy:"9",r:"2",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})]})}function an({data:e,lang:t,waitForIntroSignal:p=!1}){var Ma,Ra;const i=y.useMemo(()=>se(e.childName),[e.childName]),r=y.useMemo(()=>le(t,i.length),[t,i.length]),h=pe()??!1,v=e.nameGenitive??!e.eventTitle,k=y.useMemo(()=>Da(e.childName,t,v),[e.childName,t,v]),m=y.useMemo(()=>i.length>1?oe(i,t,v):null,[i,t,v]),S=m?Math.min(ve,ge/(m.length*1.08)):100,x=e.subtitle||r.sub,o=e.eventTitle||r.eventTitle,c=(Ma=e.family)!=null&&Ma.length?e.family:null,T=(Ra=e.contact)!=null&&Ra.text?e.contact:null,X=T?ce(T):null,b=T?xe:0,j=c&&c.length>1,Y=!!(m||c),V=y.useMemo(()=>de(i,t),[i,t]),U=e.program&&e.program.items.length?e.program:void 0,I=!!U,ia=(e.parents??"").trim(),F=(e.venueName??"").trim(),W=(e.venueAddress??"").trim(),sa=y.useMemo(()=>ae(e.calendar,V,F,W),[e.calendar,V,F,W]),Ha=t==="tr"||t==="de"?t:"en",la=!!(sa&&e.venueMapUrl),ua=la?be:ka.bottom,H=T&&la?b:0,Z=y.useRef(null),ha=y.useRef(null),[va,za]=y.useState(!1),[J,Ka]=y.useState(0),[Pa,qa]=y.useState(1),[Xa,Ya]=y.useState(1),[Va,Ua]=y.useState(1),[ga,Ja]=y.useState(!p);y.useEffect(()=>{if(!p||ga)return;const s=()=>Ja(!0);return window.addEventListener("luxuryIntroRevealStart",s),window.addEventListener("luxuryIntroVisible",s),()=>{window.removeEventListener("luxuryIntroRevealStart",s),window.removeEventListener("luxuryIntroVisible",s)}},[p,ga]),y.useEffect(()=>{const s=Z.current;if(!s)return;const d=()=>{const A=s.clientWidth,E=s.clientHeight;if(!A||!E)return;const oa=Math.min(A,E*(G.w/G.h)),ca=(E/2-je)/(ta-Ne)*G.w,q=Math.max(1,Math.min(oa,ca));Ka(M=>Math.abs(M-q)>.5?q:M);const _=A/(q/G.w),$=Math.min(1,_/ze);qa(M=>Math.abs(M-$)>.002?$:M);const B=q/G.w,K=E/B/2,D=I?Me:Pe,da=Math.max(Ga,Math.min(1,(K-Se/B)/D,(K-Ba/B)/$a));if(Ya(M=>Math.abs(M-da)>.002?da:M),I){const M=Math.max(Ga,Math.min(1,(K-Te/B)/Re,(K-Ba/B)/$a));Ua(aa=>Math.abs(aa-M)>.002?M:aa)}};d();const P=typeof ResizeObserver<"u"?new ResizeObserver(d):null;return P==null||P.observe(s),window.addEventListener("resize",d),window.addEventListener("orientationchange",d),()=>{P==null||P.disconnect(),window.removeEventListener("resize",d),window.removeEventListener("orientationchange",d)}},[I]),y.useEffect(()=>{const s=Z.current,d=ha.current;if(!I||va||!s||!d)return;if(typeof IntersectionObserver>"u"){za(!0);return}const P=new IntersectionObserver(A=>{A.some(E=>E.isIntersecting)&&za(!0)},{root:s,threshold:.3});return P.observe(d),()=>P.disconnect()},[I,va,J]);const Qa=()=>{const s=Z.current,d=ha.current;!s||!d||s.scrollTo({top:d.offsetTop,behavior:h?"auto":"smooth"})};return y.useLayoutEffect(()=>{var q;const s=Z.current;if(!s||!J)return;const d=J/G.w,P=s.clientWidth/d,A=_=>Math.min(_,P-40)*d,E=_=>Number(_.style.getPropertyValue("--nf"))||1,oa=()=>{const _=s.querySelector(".pn-venue"),$=s.querySelector(".pn-address");for(const n of[_,$])n&&(n.removeAttribute("data-wrap"),n.style.removeProperty("max-width"));for(const n of s.querySelectorAll("[data-fit]")){const u=A(Number(n.dataset.fit)||0);if(u<=0)continue;n.style.setProperty("--nf","1");const w=n.offsetWidth;n.style.setProperty("--nf",w>u?`${u/w}`:"1")}let B=0;const K=[...s.querySelectorAll(".pn-name-row")];if(K.length){const n=Math.min(...K.map(E));for(const w of K)w.style.setProperty("--nf",`${n}`);const u=s.querySelector(".pn-name");u&&(B=Math.max(0,u.offsetHeight/d-he))}const D=s.querySelector(".pn-poster");D==null||D.style.setProperty("--nd",B.toFixed(2)),D==null||D.style.setProperty("--ds","1");const da=n=>{if(n(1))return 1;if(!n(ea.min))return null;let u=ea.min,w=1;for(let z=0;z<8;z+=1){const R=(u+w)/2;n(R)?u=R:w=R}return u},M=(n,u,w)=>Math.round(n.offsetHeight/(u*d*w)),aa=n=>n.scrollWidth<=n.clientWidth+1,Sa=(n,u,w,z)=>{const R=E(n);if(R>=u)return;n.dataset.wrap="1",n.style.maxWidth=`${w}px`;const L=da(O=>(n.style.setProperty("--nf",`${O}`),z(O)));if(L!==null&&L>=R*ea.gain){n.style.setProperty("--nf",`${L}`);return}n.removeAttribute("data-wrap"),n.style.removeProperty("max-width"),n.style.setProperty("--nf",`${R}`)},Za=ua-ka.top-b+H;let Ta=0;if($&&(Sa($,ea.addressAt,A(g.address),n=>M($,fa.address,n)<=2&&aa($)),Ta=$.offsetHeight/d+Wa),_){const n=Za-Ta;Sa(_,ea.venueAt,A(g.venue),u=>M(_,fa.venue,u)<=2&&aa(_)&&_.offsetHeight/d<=n)}const Ea=s.querySelector(".pn-letter"),ya=s.querySelector(".pn-message");if(Ea&&ya){const n=R=>{const L=pa=>(ya.style.setProperty("--mf",`${pa}`),Ea.offsetHeight/d<=R);if(L(1))return 1;if(!L(wa))return wa;let O=wa,Aa=1;for(let pa=0;pa<8;pa+=1){const xa=(O+Aa)/2;L(xa)?O=xa:Aa=xa}return O},u=Q.bottom-Q.top-B-H;let w=1,z=n(u);if(Y&&z<Oa){for(const R of ye)if(w=R,z=n(u+(ra+b)*(1-w)),z>=Oa)break}D==null||D.style.setProperty("--ds",`${w}`),ya.style.setProperty("--mf",`${z}`)}const _a=s.querySelector(".pn-prog-block"),Ca=s.querySelector(".pn-prog");if(_a&&Ca){const n=na.bottom-na.top,u=z=>(Ca.style.setProperty("--pf",`${z}`),_a.offsetHeight/d<=n);let w=1;if(!u(1)&&(w=Na,u(Na))){let z=Na,R=1;for(let L=0;L<8;L+=1){const O=(z+R)/2;u(O)?z=O:R=O}w=z}u(w)}};oa();let ca=!0;return(q=document.fonts)==null||q.ready.then(()=>{ca&&oa()}),()=>{ca=!1}},[J,Pa,e,t,r,k,m,Y,b,ua,H]),a.jsxs("div",{ref:Z,lang:t,className:"pn"+(h?" pn-reduced":"")+(I?" pn-scroll":""),"data-started":ga?"1":"0",style:{"--u":`${J/G.w}px`,"--fit":`${Pa}`,"--vf":`${Xa}`,...I?{"--vf2":`${Va}`}:null},children:[a.jsx("style",{children:$e}),J>0?a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"pn-page",children:[a.jsx("div",{className:"pn-bg",style:{backgroundImage:`url(${ma})`},"aria-hidden":"true"}),a.jsx(Fa,{src:ma,className:"pn-frame"}),a.jsxs("div",{className:"pn-card pn-poster",children:[a.jsx("div",{className:"pn-row",style:C(N.divTop),"aria-hidden":"true",children:a.jsx("span",{className:"an a-exp pn-divh",style:{animationDelay:l(f.divTop)}})}),a.jsx("div",{className:"pn-row",style:C(N.sub),children:a.jsx("span",{className:"an a-fade pn-sub","data-fit":g.sub,style:{animationDelay:l(f.sub)},children:x})}),a.jsx("div",{className:"pn-row",style:m?ja(N.name,.5):C(N.name),children:m?a.jsx("h1",{className:"an a-blur pn-name pn-name-multi",style:{animationDelay:l(f.name),"--nsz":S},"aria-label":Da(V,t,v),children:m.map((s,d)=>a.jsx("span",{className:"pn-name-row","data-fit":g.name,"aria-hidden":"true",children:s},d))}):a.jsx("h1",{className:"an a-blur pn-name","data-fit":g.name,style:{animationDelay:l(f.name)},children:k})}),a.jsx("div",{className:"pn-row",style:m?ja(N.event,1):C(N.event),children:a.jsx("span",{className:"an a-fade pn-event","data-fit":g.event,style:{animationDelay:l(f.event)},children:o})}),a.jsx(De,{delay:f.mid,y:N.mid,nd:m?1:0}),a.jsxs("div",{className:"pn-letter",style:Y?_e(b,H):C((Q.top+Q.bottom-H)/2),children:[a.jsx("p",{className:"an a-fade pn-message",style:{animationDelay:l(f.message)},children:Ae(e.message,[e.childName,V])}),c?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"an a-exp pn-divh pn-sig-line",style:{animationDelay:l(f.sigLine)},"aria-hidden":"true"}),a.jsx("div",{className:"pn-family"+(j?" is-cols":""),children:c.map((s,d)=>{const P=s.role||(d===0?r.parentsRole:"");return a.jsxs("div",{className:"pn-fam",children:[P?a.jsx("span",{className:"an a-fade pn-role pn-fam-role","data-fit":j?g.familyRole:g.role,style:{animationDelay:l(f.role+d*.15)},children:P}):null,s.names.map((A,E)=>a.jsx("span",{className:"an a-fade pn-sig pn-fam-name","data-fit":j?g.familyName:g.signature,style:{animationDelay:l(f.signature+d*.15+E*.1)},children:A},E))]},d)})})]}):ia?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"an a-exp pn-divh pn-sig-line",style:{animationDelay:l(f.sigLine)},"aria-hidden":"true"}),a.jsx("span",{className:"an a-fade pn-role","data-fit":g.role,style:{animationDelay:l(f.role)},children:r.parentsRole}),a.jsx("span",{className:"an a-fade pn-sig","data-fit":g.signature,style:{animationDelay:l(f.signature)},children:ia})]}):null]}),a.jsxs("div",{className:"pn-date",style:Y?Ce(b,H):C(N.date+b/2-H),children:[a.jsxs("div",{className:"pn-drow",children:[a.jsx("span",{className:"pn-dside l",children:e.weekday?a.jsx("span",{className:"an a-slide-r pn-dbox pn-dow","data-fit":g.dateSide,style:{animationDelay:l(f.weekday)},children:e.weekday}):null}),a.jsxs("span",{className:"pn-dmid",children:[a.jsx("span",{className:"an a-blur pn-day",style:{animationDelay:l(f.day)},children:e.day}),a.jsx("span",{className:"an a-fade pn-month","data-fit":g.month,style:{animationDelay:l(f.month)},children:e.month})]}),a.jsx("span",{className:"pn-dside r",children:a.jsx("span",{className:"an a-slide-l pn-dbox pn-year","data-fit":g.dateSide,style:{animationDelay:l(f.year)},children:e.year})})]}),a.jsxs("span",{className:"an a-fade pn-timerow",style:{animationDelay:l(f.time)},children:[a.jsx("span",{className:"pn-time-lb",children:r.timeLabel}),a.jsx("span",{className:"pn-time",children:e.time})]}),T?a.jsxs("span",{className:"an a-fade pn-timerow pn-contactrow","data-fit":g.contact,style:{animationDelay:l(f.contact)},children:[a.jsx("span",{className:"pn-time-lb",children:T.label||r.contactLabel}),X?a.jsx("a",{className:"pn-contact",href:`tel:${X}`,children:T.text}):a.jsx("span",{className:"pn-contact",children:T.text})]}):null]}),F||W?a.jsxs("div",{className:"pn-place",style:C((ka.top+b-H+ua)/2),children:[F?a.jsx("span",{className:"an a-slide-r pn-venue","data-fit":g.venue,style:{animationDelay:l(f.venue)},children:F}):null,W?a.jsx("span",{className:"an a-slide-r pn-address","data-fit":g.address,style:{animationDelay:l(f.address)},children:W}):null]}):null,e.venueMapUrl?a.jsx("div",{className:"pn-row",style:C(la?N.buttonPair:N.button),children:a.jsxs("a",{className:"an a-fade pn-directions","data-fit":g.button,style:{animationDelay:l(f.button)},href:e.venueMapUrl,target:"_blank",rel:"noreferrer",children:[a.jsx(Ie,{}),a.jsx("span",{className:"pn-btn-tx",children:r.directions}),a.jsx("span",{className:"pn-btn-arrow","aria-hidden":"true",children:"→"})]})}):null,sa?a.jsx("div",{className:"pn-row",style:C(N.button),children:a.jsxs("a",{className:"an a-fade pn-directions","data-fit":g.button,"data-calendar-link":"",style:{animationDelay:l(la?f.calendar:f.button)},href:sa.href,...te(sa),children:[a.jsx("span",{className:"pn-btn-cal","aria-hidden":"true",children:a.jsx(ee,{size:24})}),a.jsx("span",{className:"pn-btn-tx",children:ne(Ha)}),a.jsx("span",{className:"pn-btn-arrow","aria-hidden":"true",children:"→"})]})}):null,U?a.jsx("div",{className:"pn-row",style:C(ke),children:a.jsxs("button",{type:"button",className:"an a-fade pn-hint","data-fit":g.hint,style:{animationDelay:l(f.hint)},onClick:Qa,children:[a.jsx("span",{className:"pn-hint-tx",children:r.programHint}),a.jsx(Le,{})]})}):null]})]}),U?a.jsx(Oe,{program:U,seen:va,pageRef:ha}):null]}):null]})}const $e=`
.pn{--ground:#030812;--edge:#05091b;--gold:#c9a84c;--gold-light:#f0d878;--gold-pale:#e8d5a3;
  /* Prens'in --text-dim'i (.6) poster puntosunda soluk kalıyordu: adres ve
     etiketler küçük yazılıyor, okunurluk için bir kademe koyu. */
  --dim:rgba(201,168,76,.74);
  --display:"Cinzel","Cormorant Garamond",Georgia,serif;
  --serif:"Cormorant Garamond","EB Garamond",Georgia,serif;
  --du:calc(var(--u) * var(--fit, 1));
  position:relative;width:100%;height:100%;min-height:100%;overflow:hidden;
  background:var(--edge);color:var(--gold-pale);-webkit-font-smoothing:antialiased}
.pn *{box-sizing:border-box;margin:0;padding:0}

/* Sayfa: kabın bir ekranı. Tek sayfada kap kaymaz (bugünkü hâl); program
   sayfası varsa kap kendi içinde kayar, sayfalar ekrana oturur (snap). Çubuk
   gizli — masaüstü kolonunda yer kaplayıp sahneyi daraltmasın. */
.pn-page{position:relative;width:100%;height:100%;overflow:hidden}
.pn.pn-scroll{overflow-x:hidden;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none}
.pn.pn-scroll::-webkit-scrollbar{display:none}
.pn.pn-scroll .pn-page{scroll-snap-align:start;scroll-snap-stop:always}

.pn-bg,.pn-card{position:absolute;left:50%;top:50%;
  width:calc(852 * var(--u));height:calc(1846 * var(--u))}
.pn-bg{transform:translate(-50%,-50%);
  background-color:var(--ground);background-size:100% 100%;background-repeat:no-repeat}
/* Dilimli zemin (bkz. prensFrame.ts): sayfayı kenardan kenara doldurur; görsel
   inene kadar şeffaf, altındaki .pn-bg yedek olarak görünür. */
.pn-frame{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.pn-card{transform:translate(-50%,-50%) scale(var(--vf, 1))}
.pn-page2 .pn-card{transform:translate(-50%,-50%) scale(var(--vf2, var(--vf, 1)))}

.pn-row,.pn-letter,.pn-place,.pn-date{position:absolute;left:calc(${La} * var(--u));transform:translate(-50%,-50%);
  width:calc(760 * var(--u));display:flex;flex-direction:column;align-items:center;text-align:center}
/* Tarih bloğu dar kaplarda satırlarıyla birlikte küçülür. */
.pn-date{transform:translate(-50%,-50%) scale(var(--fit, 1)) scale(var(--ds, 1))}

.pn-year,.pn-time,.pn-address,.pn-message,.pn-day,.pn-pi-title,.pn-pi-desc{font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1}

/* ── kapak ── */
.pn-divh{display:block;flex:none;width:calc(284 * var(--u));height:max(1px, calc(2 * var(--u)));
  background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:.6}
.pn-sub{font-family:var(--serif);font-style:italic;font-weight:300;color:var(--gold-pale);opacity:.9;
  font-size:calc(52 * var(--u) * var(--nf, 1));line-height:1.15;white-space:nowrap;display:block}
/* İsim: Cinzel'in küçük harfleri kapitel çizilir — "Efe Kaan’ın" yazısı
   "EFE KAAN’IN" okunur, ilk harfler bir boy büyük. Prens'teki altın hâle. */
.pn-name{font-family:var(--display);font-weight:500;color:var(--gold-light);
  font-size:calc(100 * var(--u) * var(--nf, 1));letter-spacing:calc(4.4 * var(--u) * var(--nf, 1));
  padding-left:calc(2.2 * var(--u) * var(--nf, 1));line-height:1.08;white-space:nowrap;display:block;
  text-shadow:0 0 calc(48 * var(--u)) rgba(201,168,76,.5)}
.pn-event{font-family:var(--serif);font-style:italic;font-weight:300;color:var(--gold-pale);
  font-size:calc(66 * var(--u) * var(--nf, 1));letter-spacing:calc(1.3 * var(--u) * var(--nf, 1));
  line-height:1.15;white-space:nowrap;display:block;text-shadow:0 0 calc(28 * var(--u)) rgba(201,168,76,.22)}
/* Birden çok çocuk: her ad kendi satırında. */
.pn-name-multi{display:flex;flex-direction:column;align-items:center;padding-left:0}
.pn-name-row{display:block;white-space:nowrap;
  font-size:calc(var(--nsz, 72) * var(--u) * var(--nf, 1));letter-spacing:.044em;padding-left:.022em;line-height:1.08}
.pn-diarule{display:inline-flex;align-items:center;gap:calc(26 * var(--u))}
.pn-ln{display:block;flex:none;width:calc(162 * var(--u));height:max(1px, calc(2 * var(--u)));opacity:.55}
.pn-ln.l{background:linear-gradient(90deg,transparent,var(--gold));transform-origin:right center}
.pn-ln.r{background:linear-gradient(90deg,var(--gold),transparent);transform-origin:left center}
.pn-dia{display:block;flex:none;width:calc(13 * var(--u));height:calc(13 * var(--u));background:var(--gold);
  transform:rotate(45deg);opacity:.85}

/* ── karşılama ── Prens'in .welcome-body / .welcome-role / .welcome-sign */
.pn-message{font-family:var(--serif);font-weight:400;color:var(--gold-pale);opacity:.86;
  font-size:calc(37 * var(--du) * var(--mf, 1));line-height:calc(60 * var(--du) * var(--mf, 1));
  letter-spacing:calc(.2 * var(--du));max-width:calc(640 * var(--du));white-space:pre-line;text-wrap:pretty}
.pn-msg-name{font-style:italic;font-weight:400;color:var(--gold-light)}
.pn-sig-line{margin-top:calc(28 * var(--u));width:calc(240 * var(--u))}
.pn-role{font-family:var(--display);font-weight:400;color:var(--dim);text-transform:uppercase;
  font-size:calc(27 * var(--u) * var(--nf, 1));letter-spacing:calc(6.6 * var(--u) * var(--nf, 1));
  padding-left:calc(3.3 * var(--u) * var(--nf, 1));line-height:1.2;white-space:nowrap;display:block;
  margin-top:calc(20 * var(--u))}
.pn-sig{font-family:var(--serif);font-style:italic;font-weight:400;color:var(--gold-pale);
  font-size:calc(46 * var(--u) * var(--nf, 1));line-height:1.2;white-space:nowrap;display:block;
  margin-top:calc(8 * var(--u))}
/* Aile imzası (design.soloFamily): gruplar eşit sütunlarda yan yana, her ad
   kendi satırında; adlar imzadan bir kademe küçük (iki sütuna sığsın). */
.pn-family{display:flex;justify-content:center;align-items:flex-start;gap:calc(44 * var(--du));
  width:calc(640 * var(--du));margin-top:calc(20 * var(--u))}
.pn-fam{display:flex;flex-direction:column;align-items:center;min-width:0}
.pn-family.is-cols .pn-fam{flex:1 1 0}
.pn-fam-role{margin-top:0}
.pn-fam-name{font-size:calc(40 * var(--u) * var(--nf, 1))}
.pn-fam-name + .pn-fam-name{margin-top:0}

/* ── tarih & saat ── Riviera'nın sade kartındaki diziliş, Prens'in dili:
   Cinzel, tek ton altın. Yan sütunlar eşit (flex 1 1 0): gün eksende kalır.
   Yan kutuların iki çizgisi aynı hizada (kutular aynı yükseklikte); harf
   aralığı sağda boşluk bıraktığından sol iç boşluk o kadar fazla. */
.pn-drow{display:flex;align-items:center;justify-content:center;gap:calc(30 * var(--u));width:calc(700 * var(--u))}
.pn-dside{flex:1 1 0;min-width:0;display:flex}
.pn-dside.l{justify-content:flex-end}
.pn-dside.r{justify-content:flex-start}
.pn-dmid{display:flex;flex-direction:column;align-items:center;flex:none}
.pn-dbox{display:inline-flex;align-items:center;flex:none;white-space:nowrap;height:calc(66 * var(--u));
  border-top:max(1px, calc(1.6 * var(--u))) solid rgba(201,168,76,.45);
  border-bottom:max(1px, calc(1.6 * var(--u))) solid rgba(201,168,76,.45);
  font-family:var(--display);font-weight:400;line-height:1}
.pn-dow{color:var(--dim);text-transform:uppercase;
  font-size:calc(24 * var(--u) * var(--nf, 1));letter-spacing:calc(5 * var(--u) * var(--nf, 1));
  padding:0 calc(16 * var(--u) * var(--nf, 1)) 0 calc(21 * var(--u) * var(--nf, 1))}
.pn-year{color:var(--gold-pale);
  font-size:calc(34 * var(--u) * var(--nf, 1));letter-spacing:calc(6 * var(--u) * var(--nf, 1));
  padding:0 calc(16 * var(--u) * var(--nf, 1)) 0 calc(22 * var(--u) * var(--nf, 1))}
.pn-day{font-family:var(--display);font-weight:500;color:var(--gold-light);display:block;
  font-size:calc(144 * var(--u));line-height:calc(132 * var(--u));
  text-shadow:0 0 calc(60 * var(--u)) rgba(201,168,76,.4)}
.pn-month{font-family:var(--display);font-weight:400;color:var(--dim);display:block;white-space:nowrap;text-transform:uppercase;
  font-size:calc(26 * var(--u) * var(--nf, 1));letter-spacing:calc(6 * var(--u) * var(--nf, 1));
  padding-left:calc(6 * var(--u) * var(--nf, 1));line-height:calc(30 * var(--u));margin-top:calc(8 * var(--u))}
.pn-timerow{display:inline-flex;align-items:baseline;justify-content:center;gap:calc(20 * var(--u));
  white-space:nowrap;margin-top:calc(36 * var(--u))}
.pn-time-lb{font-family:var(--display);font-weight:400;color:var(--dim);text-transform:uppercase;
  font-size:calc(24 * var(--u));letter-spacing:calc(5 * var(--u));line-height:1}
.pn-time{font-family:var(--display);font-weight:400;color:var(--gold-light);
  font-size:calc(46 * var(--u));letter-spacing:calc(3 * var(--u));line-height:1}
/* İletişim satırı: saat satırının altında, etiket aynı; metin (numara + ad)
   Prens'in metin yüzüyle, altın açık. Uzunsa satır bütünüyle küçülür (data-fit). */
.pn-contactrow{margin-top:calc(18 * var(--u));gap:calc(18 * var(--u) * var(--nf, 1))}
.pn-contactrow .pn-time-lb{font-size:calc(24 * var(--u) * var(--nf, 1));letter-spacing:calc(5 * var(--u) * var(--nf, 1))}
.pn-contact{font-family:var(--serif);font-weight:500;color:var(--gold-pale);text-decoration:none;
  font-size:calc(38 * var(--u) * var(--nf, 1));line-height:1;white-space:nowrap;
  font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1;-webkit-tap-highlight-color:transparent}

/* ── mekân ── Prens'in .venue-name (italik altın) / .venue-addr (Cinzel, soluk).
   Tek satır kalıbında nowrap; okunmayacak kadar küçülürse JS iki satıra böler. */
.pn-venue{font-family:var(--serif);font-style:italic;font-weight:400;color:var(--gold);
  font-size:calc(50 * var(--u) * var(--nf, 1));line-height:calc(${fa.venue} * var(--u) * var(--nf, 1));
  white-space:nowrap;display:block}
.pn-address{font-family:var(--display);font-weight:400;color:var(--dim);
  font-size:calc(27 * var(--u) * var(--nf, 1));letter-spacing:calc(4.4 * var(--u) * var(--nf, 1));
  padding-left:calc(2.2 * var(--u) * var(--nf, 1));line-height:calc(${fa.address} * var(--u) * var(--nf, 1));
  white-space:nowrap;display:block;margin-top:calc(${Wa} * var(--u))}
.pn-venue[data-wrap="1"],.pn-address[data-wrap="1"]{white-space:normal;text-wrap:balance}

/* ── yol tarifi ── Prens'in .cal-btn'i: ince altın kenarlı dikdörtgen,
   Cinzel harf aralıklı yazı, sağda ok. */
.pn-directions{display:inline-flex;align-items:center;justify-content:center;gap:calc(16 * var(--u) * var(--nf, 1));
  height:calc(76 * var(--u) * var(--nf, 1));padding:0 calc(34 * var(--u) * var(--nf, 1));
  border:max(1px, calc(1.6 * var(--u))) solid rgba(201,168,76,.4);border-radius:calc(4 * var(--u));
  background:rgba(3,8,18,.35);color:var(--gold);text-decoration:none;white-space:nowrap;
  -webkit-tap-highlight-color:transparent;transition:background .3s ease}
.pn-directions:active{background:rgba(201,168,76,.08)}
.pn-btn-tx{font-family:var(--display);font-weight:400;text-transform:uppercase;
  font-size:calc(25 * var(--u) * var(--nf, 1));letter-spacing:calc(6 * var(--u) * var(--nf, 1));
  padding-left:calc(3 * var(--u) * var(--nf, 1));line-height:1}
.pn-btn-arrow{font-family:var(--serif);font-size:calc(34 * var(--u) * var(--nf, 1));line-height:1}
.pn-btn-pin{width:calc(24 * var(--u) * var(--nf, 1));height:calc(24 * var(--u) * var(--nf, 1));flex:none;display:block}
/* Takvime Ekle — iğnenin yerinde takvim; kutu, yazı ve ok yol tarifiyle aynı. */
.pn-btn-cal{display:flex;flex:none}
.pn-btn-cal>svg{width:calc(24 * var(--u) * var(--nf, 1));height:calc(24 * var(--u) * var(--nf, 1))}

/* ── program ipucu ── yazı (müşteri "biraz daha büyük" istedi: 30 → 36), altında
   ok; alt köşe kıvrımlarının arasındaki koridora sığar (data-fit). */
.pn-hint{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;
  gap:calc(5 * var(--u) * var(--nf, 1));min-height:28px;padding:0 calc(8 * var(--u));background:none;border:0;
  color:var(--gold-light);white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}
.pn-hint-tx{font-family:var(--serif);font-style:italic;font-weight:500;color:var(--gold-pale);
  font-size:calc(36 * var(--u) * var(--nf, 1));line-height:1;letter-spacing:calc(.3 * var(--u));
  text-shadow:0 0 calc(12 * var(--u)) rgba(3,8,18,.9)}
.pn-hint-svg{display:block;flex:none;width:calc(36 * var(--u) * var(--nf, 1));height:calc(20 * var(--u) * var(--nf, 1));opacity:1;
  filter:drop-shadow(0 0 calc(3 * var(--u)) rgba(3,8,18,.95)) drop-shadow(0 0 calc(8 * var(--u)) rgba(201,168,76,.55));
  animation:n-bob 2.4s ease-in-out infinite}
@keyframes n-bob{0%,100%{transform:translateY(calc(-3 * var(--u)))}50%{transform:translateY(calc(5 * var(--u)))}}

/* ── program sayfası ── başlık kapaktaki isim diliyle (Cinzel, altın hâle),
   liste Prens'in metin yüzüyle; numara/saat sütunu Cinzel. */
.pn-ptitle{font-family:var(--display);font-weight:500;color:var(--gold-light);
  font-size:calc(58 * var(--u) * var(--nf, 1));letter-spacing:calc(4.6 * var(--u) * var(--nf, 1));
  padding-left:calc(2.3 * var(--u) * var(--nf, 1));line-height:1.1;white-space:nowrap;display:block;
  text-shadow:0 0 calc(40 * var(--u)) rgba(201,168,76,.45)}
.pn-prog-block{position:absolute;left:calc(${La} * var(--u));transform:translate(-50%,-50%);
  width:calc(760 * var(--u));display:flex;flex-direction:column;align-items:center;text-align:center}
.pn-ptitle{margin-top:calc(29 * var(--u))}
.pn-prog-rule{margin-top:calc(30 * var(--u))}
.pn-prog{width:calc(${we} * var(--du));margin-top:calc(36 * var(--u));display:flex;flex-direction:column;align-items:center}
.pn-plist{list-style:none;width:max-content;max-width:100%;display:flex;flex-direction:column;
  gap:calc(14 * var(--du) * var(--pf, 1))}
.pn-pi{display:grid;grid-template-columns:calc(var(--pcol) * var(--du) * var(--pf, 1)) minmax(0,1fr);
  column-gap:calc(22 * var(--du) * var(--pf, 1));align-items:baseline;text-align:left}
.pn-pi-no{font-family:var(--display);font-weight:400;color:var(--gold);text-align:right;line-height:1;
  font-size:calc(25 * var(--du) * var(--pf, 1));letter-spacing:calc(1.5 * var(--du) * var(--pf, 1));
  font-variant-numeric:lining-nums tabular-nums;font-feature-settings:"lnum" 1,"tnum" 1}
.pn-pi-no.is-time{color:var(--gold-light);font-size:calc(28 * var(--du) * var(--pf, 1))}
.pn-pi-body{display:block;min-width:0}
.pn-pi-title{display:block;font-family:var(--serif);font-weight:500;color:var(--gold-pale);
  font-size:calc(36 * var(--du) * var(--pf, 1));line-height:1.2;text-wrap:pretty}
.pn-pi-desc{display:block;font-family:var(--serif);font-style:italic;font-weight:400;color:var(--dim);
  font-size:calc(30 * var(--du) * var(--pf, 1));line-height:1.2;margin-top:calc(2 * var(--du) * var(--pf, 1));text-wrap:pretty}
.pn-page2[data-seen="0"] .an{animation-play-state:paused!important}

/* ── beliriş ── Prens'in kapak sekansındaki hareketler: çizgi açılır (divExpand),
   satır solar (subFade), isim bulanıklıktan yükselir (nameBlurRise), tarih
   sağdan (dateSlide), mekân soldan (venueSlide) kayar. */
.an{animation-duration:1.2s;animation-timing-function:ease-out;animation-fill-mode:both;
  animation-name:n-fade;will-change:opacity,transform}
.a-fade{animation-name:n-fade}
.a-exp{animation-name:n-exp;animation-duration:.9s}
.a-blur{animation-name:n-blur;animation-duration:1.6s;animation-timing-function:cubic-bezier(.16,1,.3,1)}
.a-slide-l{animation-name:n-slide-l;animation-duration:1s}
.a-slide-r{animation-name:n-slide-r;animation-duration:1s}

@keyframes n-fade{from{opacity:0;transform:translateY(calc(8 * var(--u)))}to{opacity:1;transform:none}}
@keyframes n-exp{from{opacity:0;transform:scaleX(.1)}to{opacity:1;transform:none}}
@keyframes n-blur{from{opacity:0;filter:blur(calc(12 * var(--u)));transform:translateY(calc(34 * var(--u)))}
  60%{opacity:1;filter:blur(0);transform:translateY(calc(6 * var(--u)))}
  to{opacity:1;filter:blur(0);transform:none}}
@keyframes n-slide-l{from{opacity:0;transform:translateX(calc(38 * var(--u)))}to{opacity:1;transform:none}}
@keyframes n-slide-r{from{opacity:0;transform:translateX(calc(-30 * var(--u)))}to{opacity:1;transform:none}}

/* Elmas kendi 45° dönüşünü animasyon boyunca korusun. */
.pn-dia.an{animation-name:n-dia}
@keyframes n-dia{from{opacity:0;transform:rotate(45deg) scale(.3)}to{opacity:.85;transform:rotate(45deg)}}

.pn[data-started="0"] .an{animation-play-state:paused!important}

.pn-reduced .an{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}
.pn-reduced .pn-dia{transform:rotate(45deg)!important;opacity:.85!important}
.pn-reduced .pn-hint-svg{animation:none}
@media (prefers-reduced-motion:reduce){
  .pn .an{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}
  .pn .pn-dia{transform:rotate(45deg)!important;opacity:.85!important}
  .pn .pn-hint-svg{animation:none}
}
`;export{an as PrensSoloInvitationFlow};
