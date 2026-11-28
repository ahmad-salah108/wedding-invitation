import{r as l,j as e}from"./vendor-react-DqIFySmy.js";import{t as Ye}from"./index-CB9hh0-0.js";import{u as Ue}from"./rsvpAlreadyResponded-BdtHhRWd.js";import"./eventTime-C8pg_ebY.js";import"./miniGameResultService-x4HCHBoF.js";/*! Invitely — in-vitely.com | Copyright (c) 2026 Yusuf Bilge Özpolat, Ceren Ünlü. Tüm hakları saklıdır / All rights reserved. Bu dosyanın kopyalanması, değiştirilerek veya marka adı değiştirilerek yeniden yayınlanması yasaktır. Unauthorised copying or redeployment is prohibited. destek@in-vitely.com */const Ve=4,We="/themes/meridian/tower",Ge=Array.from({length:Ve},(a,t)=>`${We}/bg-${String(t+1).padStart(2,"0")}.png`),Ze=1.06,Je=1.3,Ie=2.4,qe=.008,Xe=.5,Be=90,Qe=1.6,et=1300,Q=.3,ke=40,B=(a,t,c)=>Math.max(t,Math.min(c,a)),F=(a,t,c)=>{const m=B((a-t)/(c-t),0,1);return m*m*(3-2*m)},$=(a,t,c)=>a+(t-a)*c,tt=a=>1-Math.pow(1-B(a,0,1),3);function it(a){const t=c=>Ye(a,`seed.meridian.${c}`);return{invite:t("invite"),dateTime:t("dateTime"),startsAt:t("startsAt"),addToCal:t("addToCal"),location:t("location"),directions:t("directions"),program:t("program"),speakers:t("speakers"),menu:t("menu"),rsvp:t("rsvp"),rsvpName:t("rsvpName"),rsvpNamePh:t("rsvpNamePh"),rsvpEmail:t("rsvpEmail"),rsvpEmailPh:t("rsvpEmailPh"),attending:t("attending"),notAttending:t("notAttending"),submit:t("submit"),open:t("open"),scrollHint:t("scrollHint"),countdown:t("countdown"),days:t("days"),hours:t("hours"),minutes:t("minutes"),seconds:t("seconds")}}const be=()=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",stroke:"none",children:e.jsx("path",{d:"M12 1C13 8.5 15.5 11 23 12C15.5 13 13 15.5 12 23C11 15.5 8.5 13 1 12C8.5 11 11 8.5 12 1Z"})}),ye=()=>e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("rect",{x:"3",y:"4.5",width:"18",height:"16",rx:"2"}),e.jsx("path",{d:"M3 9.5h18M8 2.5v4M16 2.5v4"})]}),nt=()=>e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"}),e.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),rt=()=>e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("rect",{x:"3.5",y:"3.5",width:"17",height:"17",rx:"2"}),e.jsx("path",{d:"M8 9h8M8 13h8M8 17h5"})]}),at=()=>e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("circle",{cx:"12",cy:"8",r:"4"}),e.jsx("path",{d:"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"})]}),st=()=>e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M6 3v7a2 2 0 0 0 4 0V3M8 12v9M18 3c-1.6 0-3 2-3 5s1.4 4 3 4v9"})}),ot=()=>e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M22 11.1V12a10 10 0 1 1-5.9-9.1"}),e.jsx("path",{d:"M22 4 12 14.1l-3-3"})]}),lt=()=>e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("path",{d:"M12 7v5l3 2"})]});function re(a){return a.split(`
`).map((t,c,m)=>e.jsxs("span",{children:[t,c<m.length-1?e.jsx("br",{}):null]},c))}function ct(a){if(!a.eventIso)return;const t=new Date(a.eventIso);if(Number.isNaN(t.getTime()))return;const c=new Date(t.getTime()+4*36e5),m=y=>String(y).padStart(2,"0"),E=y=>`${y.getFullYear()}${m(y.getMonth()+1)}${m(y.getDate())}T${m(y.getHours())}${m(y.getMinutes())}00`;return`https://calendar.google.com/calendar/render?${new URLSearchParams({action:"TEMPLATE",text:a.eventTitle,dates:`${E(t)}/${E(c)}`,location:[a.venueName,a.venueAddress].filter(Boolean).join(", ")}).toString()}`}function mt({targetIso:a,labels:t}){const c=l.useMemo(()=>a?new Date(a).getTime():Number.NaN,[a]),[m,E]=l.useState(()=>Date.now());l.useEffect(()=>{const D=setInterval(()=>E(Date.now()),1e3);return()=>clearInterval(D)},[]);const w=Number.isFinite(c)?Math.max(0,c-m):0,y=Math.floor(w/864e5),L=Math.floor(w/36e5)%24,H=Math.floor(w/6e4)%60,O=Math.floor(w/1e3)%60,J=[[y,t.days],[L,t.hours],[H,t.minutes],[O,t.seconds]];return e.jsx("div",{className:"mf-cdgrid",children:J.map(([D,T])=>e.jsxs("div",{className:"mf-cdcell",children:[e.jsx("div",{className:"mf-cdnum",children:String(D).padStart(2,"0")}),e.jsx("div",{className:"mf-cdlbl",children:T})]},T))})}function dt({data:a,labels:t,onRsvpSubmit:c}){const[m,E]=l.useState(""),[w,y]=l.useState(""),[L,H]=l.useState("yes"),[O,J]=Ue(),[D,T]=l.useState(!1),[Y,U]=l.useState(!1),q=async()=>{if(!(D||O)){if(!m.trim()){U(!0);return}T(!0);try{await(c==null?void 0:c({guestName:m.trim(),guestEmail:w.trim()||void 0,status:L==="yes"?"ATTENDING":"NOT_ATTENDING",guestCount:1})),J()}finally{T(!1)}}};return e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"mf-sicon",children:e.jsx(ot,{})}),e.jsx("div",{className:"mf-slabel",children:t.rsvp}),!O&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mf-stitle",style:{fontSize:30,marginBottom:10},children:a.rsvpHeading}),e.jsx("p",{className:"mf-rtext",children:a.rsvpSubtitle.split("[tarih]").map((M,V,ae)=>e.jsxs("span",{children:[M,V<ae.length-1?e.jsx("b",{style:{color:"var(--mf-ink)",fontWeight:400},children:a.rsvpDeadline}):null]},V))})]}),O?e.jsx("div",{className:"mf-rdone",children:a.rsvpThanks}):e.jsxs("div",{className:"mf-rform",children:[e.jsxs("label",{className:"mf-fld",children:[e.jsx("span",{children:t.rsvpName}),e.jsx("input",{type:"text",value:m,onChange:M=>{E(M.target.value),Y&&M.target.value.trim()&&U(!1)},placeholder:t.rsvpNamePh,style:Y?{borderColor:"rgba(220,110,90,.75)"}:void 0})]}),a.hideRsvpEmail?null:e.jsxs("label",{className:"mf-fld",children:[e.jsx("span",{children:t.rsvpEmail}),e.jsx("input",{type:"email",value:w,onChange:M=>y(M.target.value),placeholder:t.rsvpEmailPh})]}),e.jsxs("div",{className:"mf-rchoice",children:[e.jsx("span",{className:"mf-rc"+(L==="yes"?" on":""),onClick:()=>H("yes"),children:t.attending}),e.jsx("span",{className:"mf-rc"+(L==="no"?" on":""),onClick:()=>H("no"),children:t.notAttending})]}),e.jsx("span",{className:"mf-btn solid",style:{justifyContent:"center",width:"100%",marginTop:4,opacity:D?.7:1},onClick:q,children:t.submit})]})]})}function kt({data:a,dataEn:t,lang:c,languages:m,onLanguageChange:E,frames:w,inkMode:y="light",showBrandStar:L=!0,showCoverYear:H=!0,compactClosing:O=!1,boldText:J=!1,plainClosingScript:D=!1,showLocation:T=!0,showCountdown:Y=!0,showProgram:U=!0,showSpeakers:q=!0,showMenu:M=!0,showRsvp:V=!0,onRsvpSubmit:ae}){const ee=!!(m&&m.length>1&&E),[Le,De]=l.useState(c),X=ee?c:t?Le:c,n=!ee&&X==="en"&&t?t:a,u=l.useMemo(()=>it(X),[X]),we=w!=null&&w.length?w:Ge,je=we.length,Ne=ee?m:t?["tr","en"]:null,ze=i=>{ee?E==null||E(i):De(i)},_=l.useMemo(()=>{const i=["cover","invite","datetime"];return Y&&i.push("countdown"),T&&i.push("konum"),U&&i.push("program"),q&&i.push("speakers"),M&&i.push("menu"),V&&i.push("rsvp"),i.push("closing"),i},[Y,T,U,q,M,V]),W=l.useMemo(()=>{const i=_.length,r={};return _.forEach((f,k)=>{r[f]=[k/i,(k+1)/i]}),r},[_]),se=l.useRef(null),oe=l.useRef(null),le=l.useRef(null),ce=l.useRef([]),v=l.useRef({}),me=l.useRef(null),te=l.useRef(null),de=l.useRef(null),Ee=l.useRef([]),fe=l.useRef(null),pe=l.useRef(null),Me=l.useRef(null);l.useEffect(()=>{var Re;const i=se.current,r=oe.current,f=le.current;if(!i||!r||!f)return;let k=0,z=0,P=null;const R=je;ce.current.length=R;const C=(s,j)=>{const b=v.current[s],h=W[s];if(!b||!h)return{inn:0};const[p,S]=h,K=(S-p)*Q,d=F(z,p,p+K),g=F(z,S-K,S),N=d*(1-g);return b.style.opacity=N.toFixed(3),b.style.transform=`translateY(${((1-d)*j-g*j).toFixed(1)}px)`,b.style.pointerEvents=N>.55?"auto":"none",{inn:d}},xe=(s,j,b)=>{const h=s*(R-1);let p=Math.floor(h);p>R-1&&(p=R-1);const S=F(h-p,.75,1),K=1+qe*Math.sin(b/1e3*Xe);ce.current.forEach((o,x)=>{if(!o)return;o.style.opacity=(x===p?1:x===p+1?S:0).toFixed(3);const I=R>1?B((h-(x-1))/2,0,1):s,ve=$(Ze,Je,I)*K,ne=$(Ie,-Ie,I);o.style.transform=`translateY(${ne.toFixed(3)}%) scale(${ve.toFixed(4)})`});const d=W.cover;if(d){const o=F(s,d[1]-(d[1]-d[0])*Q,d[1]),x=v.current.cover;if(x&&(x.style.opacity=(1-o).toFixed(3),x.style.transform=`translateY(${(o*-f.clientHeight*.1).toFixed(1)}px)`,x.style.pointerEvents=1-o>.55?"auto":"none"),me.current&&(me.current.style.opacity=F(j,.05,.35).toFixed(3)),te.current){const I=tt(B((j-.2)/.6,0,1));te.current.style.opacity=I.toFixed(3),te.current.style.transform=`translateY(${$(20,0,I).toFixed(1)}px)`}de.current&&(de.current.style.opacity=F(j,.6,.95).toFixed(3))}if(v.current.invite&&C("invite",40),v.current.datetime){C("datetime",40);const o=W.datetime;if(o){const x=B((s-o[0])/(o[1]-o[0]),0,1);pe.current&&(pe.current.style.transform=`rotate(${$(-55,55,x).toFixed(2)}deg)`),fe.current&&(fe.current.style.transform=`translateY(${$(40,-40,x).toFixed(1)}px)`)}}if(v.current.countdown&&C("countdown",40),v.current.konum&&C("konum",40),v.current.program&&C("program",40),v.current.speakers){C("speakers",40);const o=W.speakers;if(o){const x=B((s-o[0])/(o[1]-o[0]),0,1);Ee.current.forEach((I,ve)=>{if(!I)return;const ne=Math.floor(ve/2)*.26,Se=F(x,ne,ne+.34);I.style.opacity=Se.toFixed(3),I.style.transform=`translateY(${$(22,0,Se).toFixed(1)}px)`})}}v.current.menu&&C("menu",40),v.current.rsvp&&C("rsvp",40);const g=W.closing;if(g&&v.current.closing){const o=F(s,g[0],g[0]+(g[1]-g[0])*Q);v.current.closing.style.opacity=o.toFixed(3),v.current.closing.style.transform=`translateY(${$(36,0,o).toFixed(1)}px)`,v.current.closing.style.pointerEvents=o>.55?"auto":"none"}const N=Me.current;if(N){const o=(d?F(s,d[1],d[1]+(d[1]-d[0])*Q):1)*(g?1-F(s,g[0]-(g[1]-g[0])*Q,g[0]):1);N.style.opacity=o.toFixed(3),N.style.visibility=o>.01?"visible":"hidden",N.style.pointerEvents=o>.55?"auto":"none"}},_e=_.length,Pe=()=>{const s=f.clientHeight;s&&Object.entries(v.current).forEach(([j,b])=>{if(!b||j==="cover"||j==="closing")return;let h=1/0,p=-1/0;if(Array.from(b.children).forEach(o=>{const x=o;x.classList.contains("mf-dghost")||(h=Math.min(h,x.offsetTop),p=Math.max(p,x.offsetTop+x.offsetHeight))}),!Number.isFinite(h)||p<=h)return;const S=s-(parseFloat(getComputedStyle(b).paddingBottom)||0),K=Math.min(1,(S-ke)/(p-h)),d=(h+p)/2,g=(p-h)*K/2;let N=0;d+g>S&&(N=S-(d+g)),d-g+N<ke&&(N=ke-(d-g)),b.style.transformOrigin=`50% ${d.toFixed(1)}px`,b.style.setProperty("scale",K<.999?K.toFixed(4):""),b.style.setProperty("translate",Math.abs(N)>.5?`0 ${N.toFixed(1)}px`:"")})};let he=0;const ue=()=>{cancelAnimationFrame(he),he=requestAnimationFrame(Pe)},ie=()=>{const s=i.clientHeight||window.innerHeight;f.style.height=`${s}px`,r.style.height=`${Math.round(_e*s*(Be/100))}px`,ue()};ie();const G=typeof ResizeObserver<"u"?new ResizeObserver(ie):null;G==null||G.observe(i),window.addEventListener("resize",ie);const Z=typeof MutationObserver<"u"?new MutationObserver(ue):null;Z==null||Z.observe(f,{childList:!0,subtree:!0,characterData:!0}),(Re=document.fonts)==null||Re.ready.then(ue).catch(()=>{});const Fe=s=>{P==null&&(P=s);const j=B((s-P)/et,0,1),b=f.clientHeight||i.clientHeight||window.innerHeight,h=r.offsetHeight-b,p=h>0?B(i.scrollTop/h,0,1):0;z=$(z,p,.17),xe(z,j,s),k=requestAnimationFrame(Fe)},Te=s=>{if(s.ctrlKey)return;s.preventDefault();const j=s.deltaMode===1?16:s.deltaMode===2?i.clientHeight:1;i.scrollTop+=s.deltaY*j*Qe};return i.addEventListener("wheel",Te,{passive:!1}),k=requestAnimationFrame(Fe),()=>{cancelAnimationFrame(k),cancelAnimationFrame(he),G==null||G.disconnect(),Z==null||Z.disconnect(),window.removeEventListener("resize",ie),i.removeEventListener("wheel",Te)}},[W,_.length,je]);const ge=()=>{const i=se.current,r=oe.current,f=le.current;if(!i||!r||!f)return;const k=_.length,z=r.offsetHeight-(f.clientHeight||i.clientHeight||window.innerHeight);if(z<=0)return;const P=B(Math.round(i.scrollTop/z*k-.5),0,k-1),R=Math.min(P+1,k-1);i.scrollTo({top:(R+.5)/k*z,behavior:"smooth"})},Ke=i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),ge())},A=i=>r=>{v.current[i]=r},$e=i=>r=>{r&&(ce.current[i]=r)},He=i=>r=>{r&&(Ee.current[i]=r)},Oe=`${_.length*Be}vh`,Ae=n.venueMapUrl,Ce=ct(n);return e.jsxs("div",{className:"meridian-flow","data-ink":y,"data-weight":J?"bold":void 0,lang:X,ref:se,children:[e.jsx("style",{children:ft}),y==="dark"?e.jsx("style",{children:pt}):null,e.jsx("div",{className:"mf-track",ref:oe,style:{height:Oe},children:e.jsxs("div",{className:"mf-stage",ref:le,children:[e.jsx("div",{className:"mf-goldwrap",children:we.map((i,r)=>e.jsx("div",{ref:$e(r),className:"mf-frame",style:{backgroundImage:`url('${i}')`}},`${r}:${i}`))}),e.jsx("div",{className:"mf-grain"}),e.jsx("div",{className:"mf-vig"}),Ne?e.jsx("div",{className:"mf-langsw",role:"group","aria-label":"Language",children:Ne.map((i,r)=>e.jsxs(l.Fragment,{children:[r>0?e.jsx("span",{className:"mf-lsep"}):null,e.jsx("span",{className:X===i?"on":"",role:"button",tabIndex:0,onClick:()=>ze(i),onKeyDown:f=>{(f.key==="Enter"||f.key===" ")&&ze(i)},children:i.toUpperCase()})]},i))}):null,e.jsxs("section",{className:"mf-scene mf-cover",id:"mf-cover",ref:A("cover"),children:[e.jsx("div",{className:"mf-top",ref:me,children:e.jsxs("div",{className:"mf-logo",children:[L?e.jsx("span",{className:"mf-lstar",children:e.jsx(be,{})}):null,e.jsxs("span",{className:"mf-ltxt",children:[n.brandLine1,n.brandLine2?e.jsx("b",{children:n.brandLine2}):null]})]})}),e.jsxs("div",{className:H?"mf-mid":"mf-mid mf-noyear",ref:te,children:[e.jsx("div",{className:"mf-ctitle",children:n.eventTitle}),H?e.jsx("div",{className:"mf-cyear mf-gold",children:n.year}):null,e.jsx("div",{className:"mf-ctag",children:re(n.tagline)})]}),e.jsxs("div",{className:"mf-foot",ref:de,children:[e.jsxs("div",{className:"mf-cmeta",children:[n.coverDateLine,e.jsx("br",{}),n.coverVenueLine]}),e.jsxs("div",{className:"mf-copen",role:"button",tabIndex:0,onClick:ge,onKeyDown:Ke,children:[e.jsx("span",{className:"mf-ol",children:u.open}),e.jsx("span",{className:"mf-oc",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 5v14M6 13l6 6 6-6"})})})]})]})]}),e.jsxs("section",{className:"mf-scene",id:"mf-invite",ref:A("invite"),children:[e.jsx("span",{className:"mf-sicon",children:e.jsx(be,{})}),e.jsx("div",{className:"mf-slabel",children:u.invite}),e.jsx("div",{className:"mf-greet",children:re(n.greeting)}),e.jsx("p",{className:"mf-body",children:re(n.body)}),e.jsx("div",{className:"mf-isig",children:n.signature})]}),e.jsxs("section",{className:"mf-scene mf-datemon",id:"mf-datetime",ref:A("datetime"),children:[e.jsx("div",{className:"mf-dghost",ref:fe,"aria-hidden":"true",children:n.day}),e.jsx("span",{className:"mf-sicon",children:e.jsx(ye,{})}),e.jsx("div",{className:"mf-slabel",children:u.dateTime}),e.jsx("div",{className:"mf-dweek",children:n.weekday}),e.jsx("div",{className:"mf-bigday",children:n.day}),e.jsx("div",{className:"mf-dmonth",children:n.monthYear}),e.jsxs("div",{className:"mf-dclock",children:[e.jsxs("svg",{className:"mf-dring",ref:pe,viewBox:"0 0 200 200",children:[e.jsx("circle",{cx:"100",cy:"100",r:"97",fill:"none",stroke:"rgba(203,162,101,.28)",strokeWidth:"1"}),Array.from({length:60},(i,r)=>{const f=r/60*Math.PI*2,k=r%5===0,z=k?84:89,P=100+Math.sin(f)*z,R=100-Math.cos(f)*z,C=100+Math.sin(f)*96,xe=100-Math.cos(f)*96;return e.jsx("line",{x1:P,y1:R,x2:C,y2:xe,stroke:k?"#E7CE9A":"#CBA265",strokeOpacity:k?.85:.3,strokeWidth:k?1.6:1},r)}),e.jsx("circle",{cx:"100",cy:"16",r:"2.6",fill:"#F3E2B4"})]}),e.jsxs("div",{className:"mf-dclock-inner",children:[e.jsx("div",{className:"mf-dtlabel",children:u.startsAt}),e.jsx("div",{className:"mf-dtime mf-gold",children:n.time})]})]}),Ce?e.jsxs("a",{className:"mf-btn",href:Ce,target:"_blank",rel:"noreferrer",children:[e.jsx(ye,{})," ",u.addToCal]}):e.jsxs("span",{className:"mf-btn",children:[e.jsx(ye,{})," ",u.addToCal]})]}),Y&&e.jsxs("section",{className:"mf-scene",id:"mf-countdown",ref:A("countdown"),children:[e.jsx("span",{className:"mf-sicon",children:e.jsx(lt,{})}),e.jsx("div",{className:"mf-slabel",children:u.countdown}),e.jsx(mt,{targetIso:n.eventIso,labels:u}),n.countdownMessage?e.jsx("p",{className:"mf-cdmsg",children:n.countdownMessage}):null]}),T&&e.jsxs("section",{className:"mf-scene",id:"mf-konum",ref:A("konum"),children:[e.jsx("span",{className:"mf-sicon",children:e.jsx(nt,{})}),e.jsx("div",{className:"mf-slabel",children:u.location}),e.jsx("div",{className:"mf-vname",children:n.venueName}),e.jsx("div",{className:"mf-vaddr",children:n.venueAddress}),e.jsxs("div",{className:"mf-kmap",children:[e.jsxs("svg",{className:"mf-mp",viewBox:"0 0 400 216",preserveAspectRatio:"xMidYMid slice",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"mf-rg",x1:"0",y1:"1",x2:"1",y2:"0",children:[e.jsx("stop",{offset:"0",stopColor:"#8A6B2E"}),e.jsx("stop",{offset:"1",stopColor:"#F3E2B4"})]})}),e.jsx("rect",{width:"400",height:"216",fill:"#0b0f1a"}),e.jsx("path",{d:"M298 0 C332 42 320 94 352 132 C374 168 360 206 400 216 L400 0 Z",fill:"#0e222f",opacity:".9"}),e.jsx("path",{d:"M298 0 C332 42 320 94 352 132 C374 168 360 206 400 216",fill:"none",stroke:"#17384a",strokeWidth:"1.3"}),e.jsx("rect",{x:"38",y:"120",width:"72",height:"58",rx:"7",fill:"#122820",opacity:".95"}),e.jsxs("g",{fill:"#0f1522",stroke:"#161d2c",strokeWidth:"1",children:[e.jsx("rect",{x:"18",y:"22",width:"58",height:"40",rx:"3"}),e.jsx("rect",{x:"94",y:"18",width:"70",height:"48",rx:"3"}),e.jsx("rect",{x:"180",y:"26",width:"70",height:"54",rx:"3"}),e.jsx("rect",{x:"18",y:"76",width:"52",height:"34",rx:"3"}),e.jsx("rect",{x:"128",y:"122",width:"60",height:"42",rx:"3"}),e.jsx("rect",{x:"206",y:"120",width:"66",height:"48",rx:"3"})]}),e.jsxs("g",{stroke:"#1b2231",strokeWidth:"7",strokeLinecap:"round",children:[e.jsx("line",{x1:"0",y1:"72",x2:"300",y2:"88"}),e.jsx("line",{x1:"0",y1:"152",x2:"292",y2:"172"}),e.jsx("line",{x1:"86",y1:"0",x2:"112",y2:"216"}),e.jsx("line",{x1:"196",y1:"0",x2:"216",y2:"216"})]}),e.jsxs("g",{stroke:"#252d40",strokeWidth:"2",strokeLinecap:"round",children:[e.jsx("line",{x1:"0",y1:"72",x2:"300",y2:"88"}),e.jsx("line",{x1:"86",y1:"0",x2:"112",y2:"216"})]}),e.jsx("path",{d:"M22 202 L110 192 L120 120 L200 96 L214 44",fill:"none",stroke:"url(#mf-rg)",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsx("circle",{cx:"22",cy:"202",r:"4",fill:"none",stroke:"#CBA265",strokeWidth:"2"})]}),e.jsx("span",{className:"mf-mhalo"}),e.jsx("span",{className:"mf-mmark",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M12 22s7-6.4 7-11.5A7 7 0 1 0 5 10.5C5 15.6 12 22 12 22Z"}),e.jsx("circle",{className:"mf-dot",cx:"12",cy:"10",r:"2.2"})]})}),e.jsxs("div",{className:"mf-mchip",children:[e.jsxs("div",{children:[e.jsx("div",{className:"mf-mc-n",children:n.venueChipName}),e.jsx("div",{className:"mf-mc-a",children:n.venueChipMeta})]}),Ae?e.jsxs("a",{className:"mf-mc-go",href:Ae,target:"_blank",rel:"noreferrer",children:[u.directions," ",e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})]}):e.jsxs("span",{className:"mf-mc-go",children:[u.directions," ",e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})]})]})]})]}),U&&e.jsxs("section",{className:"mf-scene",id:"mf-program",ref:A("program"),children:[e.jsx("span",{className:"mf-sicon",children:e.jsx(rt,{})}),e.jsx("div",{className:"mf-slabel",children:n.programTitle||u.program}),e.jsx("div",{className:"mf-tl",children:n.program.map((i,r)=>e.jsxs("div",{className:"mf-trow",children:[e.jsx("div",{className:"mf-tt",children:i.time}),e.jsx("div",{className:"mf-tc",children:e.jsx("div",{className:"mf-tl2",children:i.title})})]},r))})]}),q&&e.jsxs("section",{className:"mf-scene",id:"mf-speakers",ref:A("speakers"),children:[e.jsx("span",{className:"mf-sicon",children:e.jsx(at,{})}),e.jsx("div",{className:"mf-slabel",children:u.speakers}),e.jsx("div",{className:"mf-splist",children:n.speakers.map((i,r)=>e.jsxs("div",{className:"mf-sprow",ref:He(r),children:[e.jsx("div",{className:"mf-spnum",children:String(r+1).padStart(2,"0")}),e.jsxs("div",{children:[e.jsx("div",{className:"mf-snm",children:i.name}),e.jsx("div",{className:"mf-srl",children:i.title})]})]},r))})]}),M&&e.jsxs("section",{className:"mf-scene",id:"mf-menu",ref:A("menu"),children:[e.jsx("span",{className:"mf-sicon",children:e.jsx(st,{})}),e.jsx("div",{className:"mf-slabel",children:u.menu}),e.jsx("div",{className:"mf-menu",children:n.menu.map((i,r)=>e.jsxs("div",{className:"mf-mc",children:[e.jsx("div",{className:"mf-mcat mf-gold",children:i.category}),e.jsx("div",{className:"mf-mdesc",children:i.description})]},r))})]}),V&&e.jsx("section",{className:"mf-scene",id:"mf-rsvp",ref:A("rsvp"),children:e.jsx(dt,{data:n,labels:u,onRsvpSubmit:ae})}),e.jsxs("section",{className:O?"mf-scene mf-closing mf-compact":"mf-scene mf-closing",id:"mf-closing",ref:A("closing"),children:[e.jsxs("div",{className:"mf-logo",style:{justifyContent:"center"},children:[L?e.jsx("span",{className:"mf-lstar",children:e.jsx(be,{})}):null,e.jsxs("span",{className:"mf-ltxt",children:[n.brandLine1,n.brandLine2?e.jsx("b",{children:n.brandLine2}):null]})]}),e.jsx("div",{className:"mf-ctext",children:re(n.closingText)}),e.jsx("div",{className:D?"mf-script mf-plain":"mf-script",children:n.closingScript})]}),e.jsxs("button",{type:"button",className:"mf-next",ref:Me,onClick:ge,"data-invitation-control":"",children:[e.jsx("span",{children:u.scrollHint}),e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M12 5v14M6 13l6 6 6-6"})})]})]})})]})}const ft=`
@import url('https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700&family=Great+Vibes&display=swap');
.meridian-flow{--mf-sans:"Jost",system-ui,sans-serif;--mf-script:"Great Vibes",cursive;--mf-bg:#080A12;--mf-ink:#F2F0E9;--mf-muted:#8a91a2;--mf-faint:#5a6070;--mf-gold:#CBA265;--mf-line:rgba(203,162,101,.5);--mf-hair:rgba(203,162,101,.16);
  position:relative;height:100%;min-height:100%;overflow-y:auto;overflow-x:hidden;background:var(--mf-bg);color:var(--mf-ink);font-family:var(--mf-sans);font-weight:300;-webkit-font-smoothing:antialiased;-webkit-overflow-scrolling:touch}
.meridian-flow *{box-sizing:border-box;margin:0;padding:0}
.mf-track{position:relative;width:100%}
.mf-stage{position:sticky;top:0;height:100dvh;overflow:hidden;background:radial-gradient(120% 80% at 50% 30%,#0d1120,#080A12 70%)}
.mf-gold{background-image:linear-gradient(120deg,#F3E2B4,#CBA265 55%,#9C7B3E);-webkit-background-clip:text;background-clip:text;color:transparent}

.mf-goldwrap{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:#080A12}
.mf-frame{position:absolute;inset:0;background-position:center;background-size:cover;background-repeat:no-repeat;opacity:0;will-change:opacity,transform;transform-origin:center}
.mf-grain{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:.28;mix-blend-mode:overlay;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")}
.mf-vig{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(130% 100% at 50% 36%,transparent 55%,rgba(0,0,0,.38) 100%)}

.mf-scene{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;text-align:left;
  padding:10vh 34px;max-width:520px;margin:0 auto;left:0;right:0;will-change:transform,opacity;z-index:2;
  /* Bölümler üst üste durur; görünmez katman tıklamayı yutmasın — aktif sahne place() ile açılır. */
  pointer-events:none}
/* Ara sahnelerin altı "Aşağı Kaydır" hapına ayrılır: hap alttan 20px + 44px boy + 20px
   ara. Sığmayan sahneyi fitScenes() küçültür. Kapak ve kapanışta hap yok. */
.mf-scene:not(.mf-cover):not(.mf-closing){padding-bottom:calc(env(safe-area-inset-bottom,0px) + 84px)}
.mf-sicon{width:26px;height:26px;color:var(--mf-gold);margin-bottom:16px}
.mf-sicon svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.4}
.mf-slabel{font-size:11px;letter-spacing:.34em;text-transform:uppercase;color:var(--mf-gold);font-weight:500;margin-bottom:22px}
.mf-stitle{font-weight:300;font-size:34px;line-height:1.12;letter-spacing:.01em;color:var(--mf-ink)}
.mf-body{font-weight:300;font-size:14.5px;line-height:1.85;color:var(--mf-muted)}
.mf-hair{height:1px;background:var(--mf-hair);width:100%;margin:26px 0}
.mf-btn{display:inline-flex;align-items:center;gap:10px;border:1px solid var(--mf-line);color:var(--mf-ink);border-radius:6px;
  padding:15px 26px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:500;cursor:pointer;text-decoration:none}
.mf-btn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.4}
.mf-btn.solid{background:linear-gradient(180deg,#E7CE9A,#C09A50);color:#171205;border-color:transparent}

.mf-logo{display:flex;align-items:center;gap:12px}
.mf-logo .mf-lstar{width:22px;height:22px;color:var(--mf-gold)}
.mf-logo .mf-ltxt{font-size:12px;letter-spacing:.32em;font-weight:500;line-height:1.3}
.mf-logo .mf-ltxt b{display:block;font-weight:500}

.mf-cover{justify-content:space-between}
.mf-cover .mf-top{padding-top:5vh;width:100%}
.mf-cover .mf-mid{width:100%}
.mf-ctitle{font-weight:300;font-size:clamp(34px,10vw,46px);letter-spacing:.06em;line-height:1.08;text-transform:uppercase}
.mf-cyear{font-weight:400;font-size:clamp(40px,13vw,60px);letter-spacing:.04em;margin:2px 0 20px}
.mf-ctag{font-size:12px;letter-spacing:.16em;line-height:1.7;text-transform:uppercase;color:var(--mf-muted);font-weight:400}
/* Yil gizlendiginde basligi slogandan ayiran bosluk kaybolur (.mf-ctitle'in alt
   bosluğu yok, araligi .mf-cyear'in margin'i veriyordu); slogan asagi itilir. */
.mf-noyear .mf-ctag{margin-top:22px}
.mf-cover .mf-foot{width:100%;padding-bottom:3vh}
.mf-cmeta{font-size:11px;letter-spacing:.18em;line-height:1.8;text-transform:uppercase;color:var(--mf-muted);margin-bottom:26px}
.mf-copen{display:flex;flex-direction:column;align-items:center;gap:14px;width:100%;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mf-copen .mf-ol{font-size:10px;letter-spacing:.34em;text-transform:uppercase;color:var(--mf-gold);font-weight:500}
.mf-copen .mf-oc{width:44px;height:44px;border-radius:50%;border:1px solid var(--mf-line);display:flex;align-items:center;justify-content:center;color:var(--mf-gold);animation:mf-bob 2s ease-in-out infinite}
.mf-copen .mf-oc svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.5}
@keyframes mf-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}

.mf-greet{font-weight:300;font-size:clamp(28px,7.4vw,38px);line-height:1.22;letter-spacing:.01em;margin-bottom:26px}
.mf-isig{font-size:12px;letter-spacing:.14em;color:var(--mf-gold);margin-top:28px;font-weight:400}

.mf-datemon{overflow:hidden}
.mf-dghost{position:absolute;top:4vh;right:-7%;font-weight:300;font-size:60vw;line-height:1;pointer-events:none;
  color:transparent;-webkit-text-stroke:1.5px rgba(203,162,101,.20);will-change:transform}
.mf-dweek{font-size:12px;letter-spacing:.4em;text-transform:uppercase;color:var(--mf-muted);font-weight:400;margin-bottom:2px}
.mf-bigday{font-weight:300;font-size:clamp(84px,24vw,128px);line-height:.92;letter-spacing:.01em;
  text-shadow:0 0 60px rgba(203,162,101,.16)}
.mf-dmonth{font-weight:300;font-size:clamp(19px,5.4vw,26px);letter-spacing:.32em;text-transform:uppercase;margin-top:10px;color:var(--mf-ink)}
.mf-dclock{position:relative;width:min(70vw,290px);aspect-ratio:1;align-self:center;margin:36px 0 30px}
.mf-dring{position:absolute;inset:0;width:100%;height:100%;will-change:transform;filter:drop-shadow(0 0 12px rgba(203,162,101,.22))}
.mf-dclock-inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
.mf-dtlabel{font-size:10px;letter-spacing:.34em;text-transform:uppercase;color:var(--mf-gold);font-weight:500}
.mf-dtime{font-weight:300;font-size:clamp(42px,12vw,56px);letter-spacing:.05em;line-height:1}

.mf-cdgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:100%;margin-top:8px}
.mf-cdcell{border:1px solid var(--mf-hair);border-radius:12px;padding:18px 4px 14px;text-align:center;background:rgba(255,255,255,.02)}
.mf-cdnum{font-weight:300;font-size:clamp(28px,8vw,40px);letter-spacing:.02em;line-height:1;font-variant-numeric:tabular-nums}
.mf-cdlbl{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:var(--mf-gold);margin-top:8px;font-weight:500}
.mf-cdmsg{margin-top:24px;font-size:13.5px;line-height:1.75;color:var(--mf-muted);font-weight:300}

.mf-vname{font-weight:300;font-size:clamp(30px,8vw,40px);line-height:1.08;text-transform:uppercase;letter-spacing:.02em}
.mf-vaddr{font-size:13px;line-height:1.7;color:var(--mf-muted);margin-top:14px;font-weight:300}
.mf-kmap{position:relative;width:100%;height:216px;border-radius:14px;overflow:hidden;margin-top:22px;background:#0b0f1a;border:1px solid var(--mf-hair);box-shadow:0 24px 60px -26px rgba(0,0,0,.85)}
.mf-kmap svg.mf-mp{position:absolute;inset:0;width:100%;height:100%}
.mf-kmap .mf-mmark{position:absolute;left:53%;top:41%;transform:translate(-50%,-100%);width:32px;height:32px;color:var(--mf-gold);z-index:3;filter:drop-shadow(0 3px 6px rgba(0,0,0,.6))}
.mf-kmap .mf-mmark svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.5}
.mf-kmap .mf-mmark svg circle.mf-dot{fill:currentColor;stroke:none}
.mf-kmap .mf-mhalo{position:absolute;left:53%;top:41%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:radial-gradient(circle,rgba(203,162,101,.4),transparent 66%);animation:mf-halo 2.6s ease-out infinite;z-index:2}
@keyframes mf-halo{0%{transform:scale(.45);opacity:.85}100%{transform:scale(1.7);opacity:0}}
.mf-kmap .mf-mchip{position:absolute;left:12px;right:12px;bottom:12px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:12px 15px;border-radius:11px;background:rgba(8,10,18,.74);backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);border:1px solid var(--mf-hair)}
.mf-kmap .mf-mchip .mf-mc-n{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--mf-ink);font-weight:400}
.mf-kmap .mf-mchip .mf-mc-a{font-size:10px;color:var(--mf-muted);margin-top:3px;letter-spacing:.03em}
.mf-kmap .mf-mchip .mf-mc-go{display:inline-flex;align-items:center;gap:7px;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--mf-gold);white-space:nowrap;font-weight:500;text-decoration:none}
.mf-kmap .mf-mchip .mf-mc-go svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6}

.mf-tl{width:100%;position:relative;padding-left:2px}
.mf-trow{display:grid;grid-template-columns:66px 1fr;gap:16px;padding:14px 0;align-items:start}
.mf-trow .mf-tt{font-weight:400;font-size:16px;color:var(--mf-gold);letter-spacing:.02em}
.mf-trow .mf-tc{position:relative;padding-left:22px}
.mf-trow .mf-tc::before{content:"";position:absolute;left:0;top:6px;width:7px;height:7px;border-radius:50%;border:1px solid var(--mf-gold);background:var(--mf-bg)}
.mf-trow .mf-tc::after{content:"";position:absolute;left:3px;top:13px;bottom:-14px;width:1px;background:var(--mf-hair)}
.mf-trow:last-child .mf-tc::after{display:none}
.mf-trow .mf-tl2{font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--mf-ink);font-weight:400;line-height:1.5}

.mf-splist{width:100%;display:flex;flex-direction:column;gap:0}
.mf-sprow{display:grid;grid-template-columns:46px 1fr;gap:14px;align-items:start;padding:17px 0;border-bottom:1px solid var(--mf-hair)}
.mf-sprow:last-child{border-bottom:0}
.mf-sprow .mf-spnum{font-size:12px;letter-spacing:.2em;color:var(--mf-gold);font-weight:500;padding-top:4px}
.mf-sprow .mf-snm{font-weight:400;font-size:18px;letter-spacing:.05em;text-transform:uppercase;line-height:1.25}
.mf-sprow .mf-srl{font-size:12px;color:var(--mf-muted);margin-top:4px;font-weight:300;letter-spacing:.04em}

.mf-menu{width:100%;display:flex;flex-direction:column;gap:0}
.mf-mc{padding:16px 0;border-bottom:1px solid var(--mf-hair)}
.mf-mc:last-child{border-bottom:0}
.mf-mc .mf-mcat{font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:500;margin-bottom:6px}
.mf-mc .mf-mdesc{font-size:13.5px;line-height:1.6;color:var(--mf-muted);font-weight:300}

.mf-rtext{font-size:13.5px;line-height:1.7;color:var(--mf-muted);font-weight:300;margin-bottom:6px}
.mf-rform{width:100%;display:flex;flex-direction:column;gap:15px;margin-top:22px}
.mf-fld{display:flex;flex-direction:column;gap:8px}
.mf-fld span{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--mf-gold);font-weight:500}
.mf-fld input{background:rgba(255,255,255,.03);border:1px solid var(--mf-hair);border-radius:8px;padding:14px;color:var(--mf-ink);font-family:var(--mf-sans);font-size:14px;font-weight:300;outline:none;transition:border-color .2s}
.mf-fld input::placeholder{color:var(--mf-faint)}
.mf-fld input:focus{border-color:var(--mf-line);background:rgba(255,255,255,.05)}
.mf-rchoice{display:flex;gap:10px;margin-top:2px}
.mf-rchoice .mf-rc{flex:1;text-align:center;padding:13px;border:1px solid var(--mf-hair);border-radius:8px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--mf-muted);font-weight:400;cursor:pointer}
.mf-rchoice .mf-rc.on{border-color:var(--mf-line);color:var(--mf-gold);background:rgba(203,162,101,.07)}
.mf-rdone{width:100%;margin-top:22px;padding:20px;border:1px solid var(--mf-line);border-radius:10px;background:rgba(203,162,101,.06);color:var(--mf-ink);font-size:13.5px;letter-spacing:.05em;text-align:center}

.mf-closing{justify-content:center;align-items:center;text-align:center}
.mf-closing .mf-ctext{font-weight:300;font-size:clamp(24px,6.6vw,32px);line-height:1.4;letter-spacing:.05em;text-transform:uppercase;margin:30px 0 26px}
.mf-closing .mf-script{font-family:var(--mf-script);font-size:42px;color:var(--mf-gold);line-height:1.24;letter-spacing:.01em}
/* KOMPAKT KAPANIS: uzun kapanis metinleri icin. Varsayilan boyutlar kisa ornek
   metne gore secilmis; uzun metinde sahne tasip alttan/ustten kirpiliyor
   (bkz. compactClosing). El yazisi da sabit 42px'ten viewport'a baglandi. */
.mf-closing.mf-compact .mf-ctext{font-size:clamp(19px,5.4vw,26px);margin:22px 0 20px}
.mf-closing.mf-compact .mf-script{font-size:clamp(26px,7.6vw,32px)}

/* ═══ SLOGAN MESAJ FONTUYLA ═══ (bkz. plainClosingScript). El yazısı kalkınca
   satırın kendi ölçüsü de kalkmalı: Great Vibes'in 32px'i Jost'un 32px'i degildir
   (x-yuksekligi cok daha kucuk), sadece aileyi degistirmek sloganı mesajdan daha
   iri gosterirdi. Bu yuzden .mf-ctext'in TUM tipografisi kopyalanır — kompakt
   olcusuyle birlikte. Renk disarida: --mf-gold koyu murekkepte zaten siyaha
   doner, koyu paletde ise altin vurgu satırın tek ayrimi olarak kalır. */
.mf-closing .mf-script.mf-plain{font-family:var(--mf-sans);font-weight:300;font-size:clamp(24px,6.6vw,32px);line-height:1.4;letter-spacing:.05em;text-transform:uppercase}
.mf-closing.mf-compact .mf-script.mf-plain{font-size:clamp(19px,5.4vw,26px)}

/* ═══ KALIN YAZI ═══ Ogelerin cogu kendi font-weight'ini yazdigi icin koke
   agirlik vermek yetmez; hepsi tek seferde ezilir. Secici ozgullugu (0,2,0),
   tekil kurallarin (0,1,0) uzerinde. */
.meridian-flow[data-weight="bold"]{font-weight:700}
.meridian-flow[data-weight="bold"] *{font-weight:700}
/* Musteri "davetiyeyi acin" etiketinin haric kalmasini istedi. */
.meridian-flow[data-weight="bold"] .mf-copen .mf-ol{font-weight:500}
/* Great Vibes'in bold kesimi yok: 700 verilirse tarayici sahte kalinlastirma
   yapar ve el yazisinin ince tirnaklari bozulur. Kendi agirliginda kalir. */
.meridian-flow[data-weight="bold"] .mf-closing .mf-script{font-weight:400}
/* Jost'un 700 kesimi VAR: satır mesaj fontuna gectiginde ustteki istisna gecersiz
   kalir, yoksa slogan kalin mesajin altinda tek basina ince kalirdi. */
.meridian-flow[data-weight="bold"] .mf-closing .mf-script.mf-plain{font-weight:700}

/* "Aşağı Kaydır" hapı. Eskiden 9px soluk bir yazıydı (opacity .6) ve dipteki marka
   imzasıyla üst üste biniyordu — müşteri "çok görünmüyor" dedi. Müzik düğmesiyle
   aynı hizada ve boyda (alttan 20px, 44px); dokununca bir sonraki sahneye kayar.
   Görünürlüğü apply() yönetir, ilk karede yanıp sönmesin diye gizli başlar. */
.mf-next{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 20px);transform:translateX(-50%);z-index:30;
  display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 20px 0 22px;border-radius:999px;
  border:1px solid var(--mf-line);background:rgba(8,10,18,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
  color:var(--mf-gold);font-family:var(--mf-sans);font-size:11px;letter-spacing:.3em;text-transform:uppercase;font-weight:500;
  white-space:nowrap;cursor:pointer;opacity:0;visibility:hidden;pointer-events:none;-webkit-tap-highlight-color:transparent}
.mf-next svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;animation:mf-bob 2s ease-in-out infinite}
.mf-next:active{background:rgba(8,10,18,.75)}

.mf-langsw{position:absolute;top:calc(env(safe-area-inset-top,0px) + 16px);right:16px;z-index:40;display:flex;align-items:center;gap:9px;
  font-size:10px;letter-spacing:.22em;font-weight:500;color:var(--mf-faint);pointer-events:auto;user-select:none}
.mf-langsw span{cursor:pointer;transition:color .2s}
.mf-langsw span.on{color:var(--mf-gold)}
.mf-langsw .mf-lsep{width:1px;height:10px;background:var(--mf-hair);cursor:default}
`,pt=`

/* ═══════════════ KOYU MÜREKKEP — AÇIK ZEMİNLİ DAVETİYELER ═══════════════
   Tema koyu zemine göre kurulu: yazı krem, vurgular altın. Açık bir zemin
   bağlandığında (bkz. frames) bu palet okunmuyor — altın parlak turuncu üstünde
   1,2:1, soluk gövde 1,1:1. Burası tüm yazı ailesini siyaha çevirir.

   HİYERARŞİ RENKTEN OPAKLIĞA GEÇER: koyu paletde başlık/vurgu/gövde ayrımını
   altın-krem-gri yapıyordu; hepsi siyah olunca ayrım siyahın opaklığıyla
   korunur (gövde %72 → 5,0:1, hâlâ AA).

   HARİTA KARTI DIŞARIDA: .mf-kmap kendi KOYU yüzeyidir (#0b0f1a) ve üstündeki
   yazı ona göre açık olmalı — kartın içinde değişkenler temanın aslına döner,
   yoksa siyah üstüne siyah yazılırdı. */
.meridian-flow[data-ink="dark"]{--mf-ink:#000;--mf-muted:rgba(0,0,0,.72);--mf-faint:rgba(0,0,0,.5);
  --mf-gold:#000;--mf-line:rgba(0,0,0,.42);--mf-hair:rgba(0,0,0,.18);--mf-bg:#f0771a}
/* Karelerin ARKASINDAKİ yüzeyler de zeminin tonuna çekilir: kare yüklenene
   kadar (ya da kenar payında) tasarımın lacivertinin sızmaması için. */
.meridian-flow[data-ink="dark"] .mf-goldwrap{background:#f0771a}
.meridian-flow[data-ink="dark"] .mf-stage{background:#f0771a}
/* .mf-gold bir DEĞİŞKEN değil, background-clip:text ile çizilen altın degrade —
   --mf-gold'u siyaha çevirmek buna dokunmaz, ayrıca kapatılır. */
.meridian-flow[data-ink="dark"] .mf-gold{background-image:none;-webkit-background-clip:border-box;background-clip:border-box;color:#000}
/* Vinyet koyu zeminde derinlik veriyordu; turuncuda kenarları yakıyor, hafifletilir. */
.meridian-flow[data-ink="dark"] .mf-vig{background:radial-gradient(130% 100% at 50% 36%,transparent 58%,rgba(0,0,0,.20) 100%)}
/* Dolu düğme altın degradeydi — turuncu üstünde okunmuyor; siyah gövdeye döner. */
.meridian-flow[data-ink="dark"] .mf-btn.solid{background:#000;color:#F7E9D8;border-color:#000}
/* "Aşağı Kaydır" hapının koyu camı açık zeminde leke olur; açık cam + siyah yazı. */
.meridian-flow[data-ink="dark"] .mf-next{background:rgba(255,255,255,.3)}
.meridian-flow[data-ink="dark"] .mf-next:active{background:rgba(255,255,255,.45)}
/* Form alanları koyu zeminde beyazın %3'üydü (neredeyse görünmez). Açık zeminde
   alanın kendisi AÇIK bir panel olmalı ki kutu olduğu anlaşılsın. */
.meridian-flow[data-ink="dark"] .mf-fld input{background:rgba(255,255,255,.22);border-color:rgba(0,0,0,.28);color:#000}
.meridian-flow[data-ink="dark"] .mf-fld input:focus{background:rgba(255,255,255,.34);border-color:rgba(0,0,0,.55)}
.meridian-flow[data-ink="dark"] .mf-fld input::placeholder{color:rgba(0,0,0,.45)}
.meridian-flow[data-ink="dark"] .mf-cdcell{background:rgba(255,255,255,.14)}
.meridian-flow[data-ink="dark"] .mf-rchoice .mf-rc.on{background:rgba(0,0,0,.08);color:#000}
.meridian-flow[data-ink="dark"] .mf-rdone{background:rgba(255,255,255,.18)}
/* Harita kartı kendi koyu yüzeyi — tema paleti burada geri gelir. */
.meridian-flow[data-ink="dark"] .mf-kmap{--mf-ink:#F2F0E9;--mf-muted:#8a91a2;--mf-faint:#5a6070;
  --mf-gold:#CBA265;--mf-line:rgba(203,162,101,.5);--mf-hair:rgba(203,162,101,.16)}
`;export{kt as MeridianInvitationFlow};
