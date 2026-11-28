import{r,j as e}from"./vendor-react-DqIFySmy.js";/*! Invitely — in-vitely.com | Copyright (c) 2026 Yusuf Bilge Özpolat, Ceren Ünlü. Tüm hakları saklıdır / All rights reserved. Bu dosyanın kopyalanması, değiştirilerek veya marka adı değiştirilerek yeniden yayınlanması yasaktır. Unauthorised copying or redeployment is prohibited. destek@in-vitely.com */const m=new Date("2026-10-31T19:30:00+03:00"),b="Kardeşimin Büyülü Doğum Günü",f=[{className:"hp-clip hp-clip--ticket",kicker:"PERON 9 3/4",title:"Biletiniz Hazır",text:"31 Ekim, 19.30 - Koyu pelerinler, asalar ve meraklı kalpler kabul edilir."},{className:"hp-clip hp-clip--notice",kicker:"DUYURU",title:"Büyülü Yaş Günü",text:"Kardeşimin doğum günü kutlaması için Sihirli Salon bu gece konuklarını ağırlıyor."},{className:"hp-clip hp-clip--wanted",kicker:"ARANIYOR",title:"En İyi Kostüm",text:"Seçici Şapka jüri koltuğunda. En etkileyici kostüme gece sonunda ödül var."},{className:"hp-clip hp-clip--potion",kicker:"İKSİR DERSİ",title:"Tatlı Masası",text:"Kaymak birası, balkabağı tartı ve çikolatalı kurbağalar menüde."}];function l(){const a=Math.max(0,m.getTime()-Date.now()),p=Math.floor(a/864e5),i=Math.floor(a%864e5/36e5),n=Math.floor(a%36e5/6e4);return[{label:"Gün",value:p},{label:"Saat",value:i},{label:"Dakika",value:n}]}function s({src:a,alt:p,className:i}){const[n,o]=r.useState(!0);return n?e.jsx("img",{src:a,alt:p,className:i,onError:()=>o(!1),loading:"lazy"}):null}function y(){const[a,p]=r.useState("yes"),[i,n]=r.useState(""),[o,d]=r.useState(!1),[h,c]=r.useState(l);r.useEffect(()=>{const t=window.setInterval(()=>c(l()),6e4);return()=>window.clearInterval(t)},[]);const x=t=>{t.preventDefault(),d(!0)};return e.jsxs("main",{className:"hp-invite-page",children:[e.jsx("style",{children:u}),e.jsx("div",{className:"hp-starry-layer","aria-hidden":"true"}),e.jsx("div",{className:"hp-page-grain","aria-hidden":"true"}),e.jsxs("section",{className:"hp-invite-sheet","aria-label":"Harry Potter temalı dijital davetiye",children:[e.jsxs("div",{className:"hp-masthead",children:[e.jsx("span",{children:"GÜNLÜK BÜYÜCÜ"}),e.jsx("strong",{children:"Özel Davet Sayısı"}),e.jsx("span",{children:"31 Ekim 2026"})]}),e.jsxs("div",{className:"hp-hero-grid",children:[e.jsxs("div",{className:"hp-hero-copy",children:[e.jsx("p",{className:"hp-eyebrow",children:"Baykuş postasıyla teslim edildi"}),e.jsx("h1",{children:b}),e.jsxs("div",{className:"hp-movie-banner","aria-label":"Harry Potter teması",children:[e.jsx("span",{children:"Harry Potter"}),e.jsx("strong",{children:"Doğum Günü Özel Gösterimi"})]}),e.jsx("p",{className:"hp-lede",children:"Hogwarts mektubu geldi. Pelerinini tak, asanı yanına al ve Peron 9 3/4 kupürlerinin arasından geçen bu büyülü doğum günü kutlamasına katıl."}),e.jsxs("div",{className:"hp-seal-row","aria-label":"Etkinlik özeti",children:[e.jsxs("div",{children:[e.jsx("span",{children:"Tarih"}),e.jsx("strong",{children:"31 Ekim"})]}),e.jsxs("div",{children:[e.jsx("span",{children:"Saat"}),e.jsx("strong",{children:"19.30"})]}),e.jsxs("div",{children:[e.jsx("span",{children:"Mekan"}),e.jsx("strong",{children:"Sihirli Salon"})]})]}),e.jsxs("div",{className:"hp-actions",children:[e.jsx("a",{href:"#hp-rsvp",className:"hp-button hp-button--primary",children:"Katılımı Bildir"}),e.jsx("a",{href:"https://maps.google.com/?q=Sihirli%20Salon%20Istanbul",className:"hp-button hp-button--ghost",target:"_blank",rel:"noreferrer",children:"Konumu Aç"})]})]}),e.jsxs("div",{className:"hp-collage","aria-label":"Davetiye kupür kolajı",children:[e.jsx(s,{src:"/themes/harry-potter/official-hero.jpg",alt:"Harry Potter temalı resmi görsel",className:"hp-official-art hp-official-art--hero"}),e.jsx(s,{src:"/themes/harry-potter/official-poster.jpg",alt:"Harry Potter film posteri",className:"hp-official-art hp-official-art--poster"}),e.jsx(s,{src:"/themes/harry-potter/official-crest.png",alt:"Harry Potter arma görseli",className:"hp-official-art hp-official-art--crest"}),e.jsxs("div",{className:"hp-brand-poster","aria-label":"Harry Potter film posteri stili",children:[e.jsxs("div",{className:"hp-poster-sky","aria-hidden":"true",children:[e.jsx("span",{className:"hp-poster-moon"}),e.jsx("span",{className:"hp-poster-castle"})]}),e.jsxs("div",{className:"hp-poster-title",children:[e.jsx("span",{children:"Harry"}),e.jsx("span",{children:"Potter"})]}),e.jsx("p",{children:"Birthday Edition"})]}),e.jsxs("div",{className:"hp-letter",children:[e.jsx("span",{className:"hp-letter-stamp",children:"H"}),e.jsx("p",{children:"Sayın davetli,"}),e.jsx("strong",{children:"Büyücülük ve Doğum Günü Sanatları gecesine kabul edildiniz."}),e.jsx("small",{children:"Yanınızda bir tutam merak ve bol kahkaha getirmeniz rica olunur."})]}),f.map(t=>e.jsxs("article",{className:t.className,children:[e.jsx("span",{children:t.kicker}),e.jsx("h2",{children:t.title}),e.jsx("p",{children:t.text})]},t.title)),e.jsxs("div",{className:"hp-moon-card","aria-hidden":"true",children:[e.jsx("span",{}),e.jsx("i",{}),e.jsx("b",{})]})]})]}),e.jsxs("div",{className:"hp-bottom-grid",children:[e.jsxs("section",{className:"hp-panel hp-panel--schedule","aria-labelledby":"hp-program-title",children:[e.jsx("p",{className:"hp-section-kicker",children:"Gece Planı"}),e.jsx("h2",{id:"hp-program-title",children:"Kupür kupür program"}),e.jsxs("ol",{className:"hp-timeline",children:[e.jsxs("li",{children:[e.jsx("time",{children:"19.30"}),e.jsx("span",{children:"Büyülü karşılama ve doğum günü fotoğrafları"})]}),e.jsxs("li",{children:[e.jsx("time",{children:"20.15"}),e.jsx("span",{children:"Seçici Şapka oyunları"})]}),e.jsxs("li",{children:[e.jsx("time",{children:"21.00"}),e.jsx("span",{children:"Pasta, iksirler ve dilek seremonisi"})]})]})]}),e.jsxs("section",{className:"hp-panel hp-panel--countdown","aria-labelledby":"hp-countdown-title",children:[e.jsx("p",{className:"hp-section-kicker",children:"Geri Sayım"}),e.jsx("h2",{id:"hp-countdown-title",children:"Baykuşlar yola çıkmadan"}),e.jsx("div",{className:"hp-countdown",children:h.map(t=>e.jsxs("div",{children:[e.jsx("strong",{children:String(t.value).padStart(2,"0")}),e.jsx("span",{children:t.label})]},t.label))}),e.jsxs("div",{className:"hp-house-row","aria-label":"Hogwarts evleri",children:[e.jsx("span",{children:"Gryffindor"}),e.jsx("span",{children:"Slytherin"}),e.jsx("span",{children:"Ravenclaw"}),e.jsx("span",{children:"Hufflepuff"})]})]}),e.jsxs("section",{className:"hp-panel hp-panel--rsvp",id:"hp-rsvp","aria-labelledby":"hp-rsvp-title",children:[e.jsx("p",{className:"hp-section-kicker",children:"Cevap Postası"}),e.jsx("h2",{id:"hp-rsvp-title",children:"Baykuşuna not bırak"}),e.jsxs("form",{onSubmit:x,className:"hp-rsvp-form",children:[e.jsxs("label",{children:[e.jsx("span",{children:"Ad Soyad"}),e.jsx("input",{value:i,onChange:t=>n(t.target.value),placeholder:"Örn. Luna Lovegood",required:!0})]}),e.jsx("div",{className:"hp-choice-group","aria-label":"Katılım durumu",children:[["yes","Geliyorum"],["maybe","Belki"],["no","Gelemiyorum"]].map(([t,g])=>e.jsx("button",{type:"button",className:a===t?"is-selected":"",onClick:()=>p(t),children:g},t))}),e.jsx("button",{type:"submit",className:"hp-submit",children:"Cevabı Gönder"}),o?e.jsxs("p",{className:"hp-rsvp-note",role:"status",children:[i.trim()||"Davetli"," için cevap kaydedildi:"," ",a==="yes"?"Geliyorum":a==="maybe"?"Belki":"Gelemiyorum","."]}):null]})]})]})]})]})}const u=`
.hp-invite-page {
  min-height: 100dvh;
  overflow-x: hidden;
  position: relative;
  color: #25160d;
  background:
    radial-gradient(circle at 18% 12%, rgba(186, 141, 52, 0.34), transparent 24%),
    radial-gradient(circle at 82% 2%, rgba(42, 92, 82, 0.34), transparent 22%),
    linear-gradient(145deg, #120c09 0%, #27150e 46%, #061512 100%);
  font-family: Inter, "Segoe UI", Arial, sans-serif;
  padding: clamp(18px, 3vw, 42px);
}

.hp-starry-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image:
    radial-gradient(circle, rgba(245, 221, 160, 0.86) 0 1px, transparent 1.5px),
    radial-gradient(circle, rgba(255, 255, 255, 0.62) 0 1px, transparent 1.5px);
  background-position: 0 0, 36px 54px;
  background-size: 94px 94px, 132px 132px;
  opacity: 0.28;
}

.hp-page-grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.12;
  mix-blend-mode: screen;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' seed='8'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E");
}

.hp-invite-sheet {
  position: relative;
  z-index: 1;
  width: min(1180px, 100%);
  min-height: calc(100dvh - clamp(36px, 6vw, 84px));
  margin: 0 auto;
  padding: clamp(18px, 3.2vw, 42px);
  border: 1px solid rgba(92, 59, 31, 0.42);
  background:
    linear-gradient(90deg, rgba(80, 47, 20, 0.08) 1px, transparent 1px),
    linear-gradient(0deg, rgba(80, 47, 20, 0.06) 1px, transparent 1px),
    radial-gradient(circle at 20% 18%, rgba(255, 243, 203, 0.82), transparent 34%),
    linear-gradient(135deg, #ead9ac 0%, #d4bc83 45%, #bb8d4f 100%);
  background-size: 32px 32px, 32px 32px, auto, auto;
  box-shadow: 0 28px 90px rgba(0, 0, 0, 0.46), inset 0 0 80px rgba(82, 47, 20, 0.16);
}

.hp-invite-sheet::before,
.hp-invite-sheet::after {
  content: "";
  position: absolute;
  inset: 10px;
  pointer-events: none;
  border: 1px solid rgba(54, 34, 18, 0.22);
}

.hp-invite-sheet::after {
  inset: 18px;
  border-style: dashed;
  opacity: 0.4;
}

.hp-masthead {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 12px;
  align-items: center;
  border-top: 4px double rgba(48, 30, 16, 0.64);
  border-bottom: 4px double rgba(48, 30, 16, 0.64);
  padding: 10px 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(10px, 1.4vw, 13px);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.hp-masthead strong {
  font-size: clamp(22px, 5vw, 54px);
  line-height: 0.94;
  letter-spacing: 0;
  text-transform: none;
  text-align: center;
}

.hp-masthead span:last-child {
  text-align: right;
}

.hp-hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(280px, 0.95fr) minmax(320px, 1.15fr);
  gap: clamp(24px, 4vw, 56px);
  align-items: center;
  padding: clamp(26px, 5vw, 72px) 0 clamp(18px, 4vw, 48px);
}

.hp-hero-copy h1 {
  max-width: 11ch;
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(54px, 10vw, 122px);
  font-weight: 900;
  letter-spacing: 0;
  line-height: 0.82;
  color: #211207;
  text-shadow: 2px 2px 0 rgba(255, 243, 203, 0.48);
}

.hp-eyebrow,
.hp-section-kicker,
.hp-clip span {
  margin: 0 0 12px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.hp-lede {
  max-width: 54ch;
  margin: 24px 0 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(18px, 2.2vw, 24px);
  line-height: 1.45;
}

.hp-movie-banner {
  position: relative;
  width: min(430px, 100%);
  margin-top: 22px;
  padding: 13px 16px 13px 54px;
  border: 1px solid rgba(42, 25, 12, 0.62);
  background:
    linear-gradient(90deg, #2b120a, #5b1d13 52%, #1b110d);
  color: #f7dc88;
  box-shadow: 7px 7px 0 rgba(66, 38, 16, 0.22);
}

.hp-movie-banner::before {
  content: "";
  position: absolute;
  left: 18px;
  top: 10px;
  width: 18px;
  height: 54px;
  background: #f7dc88;
  clip-path: polygon(58% 0, 100% 0, 67% 38%, 100% 38%, 22% 100%, 48% 52%, 18% 52%);
  filter: drop-shadow(0 0 9px rgba(247, 220, 136, 0.55));
}

.hp-movie-banner span {
  display: block;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(25px, 3vw, 38px);
  font-weight: 900;
  line-height: 0.92;
}

.hp-movie-banner strong {
  display: block;
  margin-top: 8px;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.hp-seal-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 28px;
}

.hp-seal-row div {
  min-height: 82px;
  padding: 14px;
  border: 1px solid rgba(44, 27, 12, 0.36);
  background: rgba(255, 245, 210, 0.42);
  box-shadow: inset 0 0 24px rgba(72, 42, 18, 0.1);
}

.hp-seal-row span {
  display: block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(37, 22, 13, 0.62);
}

.hp-seal-row strong {
  display: block;
  margin-top: 10px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(20px, 2.6vw, 31px);
  line-height: 1;
}

.hp-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.hp-button,
.hp-submit {
  display: inline-flex;
  min-height: 46px;
  align-items: center;
  justify-content: center;
  border: 1px solid #25160d;
  padding: 0 18px;
  color: inherit;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.12em;
  text-decoration: none;
  text-transform: uppercase;
  cursor: pointer;
}

.hp-button--primary,
.hp-submit {
  background: #25160d;
  color: #f5e3af;
  box-shadow: 6px 6px 0 rgba(111, 70, 27, 0.28);
}

.hp-button--ghost {
  background: rgba(255, 244, 205, 0.32);
}

.hp-collage {
  position: relative;
  min-height: 620px;
}

.hp-letter,
.hp-clip,
.hp-moon-card,
.hp-official-art,
.hp-brand-poster {
  position: absolute;
  border: 1px solid rgba(46, 28, 14, 0.32);
  box-shadow: 0 18px 35px rgba(47, 27, 10, 0.18);
}

.hp-official-art {
  display: block;
  z-index: 2;
  object-fit: cover;
  background: #1a1009;
  filter: sepia(0.18) saturate(0.88) contrast(1.04);
}

.hp-official-art--hero {
  right: 3%;
  top: 7%;
  width: min(255px, 48%);
  aspect-ratio: 4 / 5;
  transform: rotate(5deg);
  border: 10px solid #f0ddb0;
}

.hp-official-art--poster {
  left: 4%;
  bottom: 3%;
  width: min(210px, 44%);
  aspect-ratio: 2 / 3;
  transform: rotate(-7deg);
  border: 8px solid #e4c783;
}

.hp-official-art--crest {
  right: 20%;
  bottom: 13%;
  z-index: 4;
  width: min(130px, 28%);
  aspect-ratio: 1;
  object-fit: contain;
  transform: rotate(8deg);
  padding: 8px;
  background: rgba(246, 231, 181, 0.84);
}

.hp-brand-poster {
  right: 0;
  top: 15%;
  z-index: 6;
  width: min(300px, 56%);
  min-height: 430px;
  overflow: hidden;
  transform: rotate(5deg);
  border: 9px solid #e8cf8f;
  background:
    radial-gradient(circle at 50% 22%, rgba(246, 226, 152, 0.32), transparent 22%),
    linear-gradient(180deg, #071411 0%, #120d12 46%, #2c0d09 100%);
  color: #f7dc88;
}

.hp-brand-poster::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(110deg, transparent 0 42%, rgba(255, 239, 174, 0.26) 43% 44%, transparent 45% 100%),
    radial-gradient(circle at 50% 12%, rgba(255, 245, 188, 0.26), transparent 30%);
  pointer-events: none;
}

.hp-poster-sky {
  position: absolute;
  inset: 0;
}

.hp-poster-moon {
  position: absolute;
  left: 50%;
  top: 38px;
  width: 72px;
  height: 72px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: #f7dc88;
  box-shadow: 0 0 34px rgba(247, 220, 136, 0.58);
}

.hp-poster-castle {
  position: absolute;
  left: 50%;
  bottom: 104px;
  width: 220px;
  height: 126px;
  transform: translateX(-50%);
  background:
    linear-gradient(#0b1514, #0b1514) 0 66px / 100% 60px no-repeat,
    linear-gradient(#0b1514, #0b1514) 12px 24px / 24px 102px no-repeat,
    linear-gradient(#0b1514, #0b1514) 54px 38px / 34px 88px no-repeat,
    linear-gradient(#0b1514, #0b1514) 134px 16px / 26px 110px no-repeat,
    linear-gradient(#0b1514, #0b1514) 180px 44px / 28px 82px no-repeat;
  clip-path: polygon(0 100%, 0 54%, 8% 54%, 8% 18%, 20% 18%, 20% 54%, 28% 54%, 28% 30%, 43% 30%, 43% 54%, 58% 54%, 58% 10%, 73% 10%, 73% 54%, 83% 54%, 83% 36%, 96% 36%, 96% 54%, 100% 54%, 100% 100%);
  filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.58));
}

.hp-poster-title {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 46px;
  display: grid;
  justify-items: center;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(38px, 5vw, 54px);
  font-weight: 900;
  line-height: 0.78;
  text-shadow: 0 3px 0 #4b180f, 0 10px 26px rgba(0, 0, 0, 0.55);
}

.hp-brand-poster p {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 15px;
  margin: 0;
  text-align: center;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.hp-letter {
  left: 8%;
  top: 5%;
  z-index: 8;
  width: min(330px, 72%);
  padding: 30px 28px;
  transform: rotate(-4deg);
  background:
    linear-gradient(135deg, rgba(255,255,255,0.28), transparent 42%),
    #ead8a8;
  clip-path: polygon(0 3%, 8% 0, 20% 2%, 33% 0, 47% 3%, 59% 1%, 72% 3%, 86% 0, 100% 4%, 98% 100%, 82% 97%, 68% 100%, 54% 98%, 40% 100%, 24% 97%, 8% 100%, 0 96%);
}

.hp-letter p {
  margin: 0 0 16px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 20px;
  font-style: italic;
}

.hp-letter strong {
  display: block;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(28px, 4.4vw, 46px);
  line-height: 0.96;
}

.hp-letter small {
  display: block;
  margin-top: 22px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hp-letter-stamp {
  position: absolute;
  right: 22px;
  top: 20px;
  display: grid;
  width: 52px;
  height: 52px;
  place-items: center;
  border: 2px solid rgba(121, 36, 21, 0.62);
  border-radius: 50%;
  color: #7a2415;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 28px;
  font-weight: 900;
}

.hp-clip {
  z-index: 2;
  width: min(245px, 52%);
  padding: 18px;
  background:
    linear-gradient(rgba(44, 27, 12, 0.05) 1px, transparent 1px),
    #f2dfad;
  background-size: 100% 7px;
  clip-path: polygon(0 2%, 11% 0, 24% 2%, 38% 0, 52% 3%, 64% 1%, 77% 3%, 91% 0, 100% 4%, 98% 96%, 89% 100%, 75% 97%, 61% 100%, 48% 98%, 33% 100%, 18% 97%, 0 100%);
}

.hp-clip h2 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 30px;
  line-height: 0.95;
}

.hp-clip p {
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 1.5;
}

.hp-clip--ticket {
  right: 2%;
  top: 0;
  z-index: 7;
  transform: rotate(6deg);
  background-color: #e2c37d;
}

.hp-clip--notice {
  right: 0;
  top: 42%;
  z-index: 5;
  transform: rotate(-8deg);
}

.hp-clip--wanted {
  left: 0;
  bottom: 9%;
  z-index: 6;
  transform: rotate(7deg);
  background-color: #d7a860;
}

.hp-clip--potion {
  right: 7%;
  bottom: 1%;
  z-index: 7;
  transform: rotate(4deg);
  background-color: #d7d0a0;
}

.hp-moon-card {
  right: 20%;
  top: 23%;
  z-index: 1;
  width: 230px;
  aspect-ratio: 1;
  transform: rotate(9deg);
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 46%, #f6e7b5 0 18%, transparent 19%),
    radial-gradient(circle at 42% 42%, transparent 0 20%, rgba(11, 28, 27, 0.94) 21%),
    #102824;
}

.hp-moon-card::before {
  content: "";
  position: absolute;
  inset: 18px;
  border: 1px solid rgba(246, 231, 181, 0.38);
}

.hp-moon-card span,
.hp-moon-card i,
.hp-moon-card b {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #f6e7b5;
  box-shadow: 28px 32px 0 #f6e7b5, 76px -8px 0 #f6e7b5, 112px 46px 0 #f6e7b5, 158px 18px 0 #f6e7b5;
}

.hp-moon-card span { left: 44px; top: 54px; }
.hp-moon-card i { left: 70px; bottom: 62px; }
.hp-moon-card b { right: 58px; top: 138px; }

.hp-bottom-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.1fr 0.8fr 1fr;
  gap: 16px;
  align-items: stretch;
}

.hp-panel {
  padding: clamp(18px, 2.4vw, 28px);
  border: 1px solid rgba(44, 27, 12, 0.36);
  background: rgba(255, 244, 205, 0.42);
  box-shadow: inset 0 0 32px rgba(72, 42, 18, 0.08);
}

.hp-panel h2 {
  margin: 0 0 18px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(28px, 3vw, 42px);
  line-height: 1;
}

.hp-timeline {
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.hp-timeline li {
  display: grid;
  grid-template-columns: 58px 1fr;
  gap: 14px;
  align-items: baseline;
  padding-bottom: 13px;
  border-bottom: 1px dashed rgba(44, 27, 12, 0.3);
}

.hp-timeline time {
  font-weight: 900;
}

.hp-countdown {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.hp-countdown div {
  min-height: 104px;
  display: grid;
  place-items: center;
  padding: 10px;
  background: rgba(37, 22, 13, 0.9);
  color: #f5e3af;
}

.hp-countdown strong {
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(34px, 4vw, 52px);
  line-height: 1;
}

.hp-countdown span {
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.hp-house-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-top: 14px;
}

.hp-house-row span {
  min-height: 30px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(37, 22, 13, 0.24);
  color: #f8e7b3;
  font-size: 9px;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hp-house-row span:nth-child(1) { background: #7a1f14; }
.hp-house-row span:nth-child(2) { background: #123d2d; }
.hp-house-row span:nth-child(3) { background: #18385f; }
.hp-house-row span:nth-child(4) { background: #6f5318; }

.hp-rsvp-form {
  display: grid;
  gap: 14px;
}

.hp-rsvp-form label {
  display: grid;
  gap: 8px;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hp-rsvp-form input {
  width: 100%;
  min-height: 45px;
  border: 1px solid rgba(44, 27, 12, 0.44);
  background: rgba(255, 249, 225, 0.72);
  padding: 0 12px;
  color: #25160d;
  font: 700 15px Inter, "Segoe UI", Arial, sans-serif;
  outline: none;
}

.hp-rsvp-form input:focus {
  box-shadow: 0 0 0 4px rgba(37, 22, 13, 0.12);
}

.hp-choice-group {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.hp-choice-group button {
  min-height: 40px;
  border: 1px solid rgba(44, 27, 12, 0.44);
  background: rgba(255, 249, 225, 0.4);
  color: #25160d;
  font-size: 11px;
  font-weight: 900;
  cursor: pointer;
}

.hp-choice-group button.is-selected {
  background: #7a2415;
  color: #f5e3af;
}

.hp-submit {
  width: 100%;
}

.hp-rsvp-note {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 16px;
  font-style: italic;
  line-height: 1.4;
}

@media (max-width: 900px) {
  .hp-hero-grid,
  .hp-bottom-grid {
    grid-template-columns: 1fr;
  }

  .hp-collage {
    min-height: 560px;
  }

  .hp-bottom-grid {
    margin-top: 12px;
  }
}

@media (max-width: 620px) {
  .hp-invite-page {
    padding: 0;
  }

  .hp-invite-sheet {
    min-height: 100dvh;
    padding: 16px;
  }

  .hp-invite-sheet::before,
  .hp-invite-sheet::after {
    display: none;
  }

  .hp-masthead {
    grid-template-columns: 1fr;
    gap: 4px;
    text-align: center;
  }

  .hp-masthead span:last-child {
    text-align: center;
  }

  .hp-hero-copy h1 {
    max-width: 9ch;
  }

  .hp-seal-row,
  .hp-choice-group {
    grid-template-columns: 1fr;
  }

  .hp-collage {
    min-height: 720px;
  }

  .hp-letter {
    left: 2%;
    top: 34px;
    width: 82%;
  }

  .hp-brand-poster {
    right: 2%;
    top: 410px;
    z-index: 6;
    width: 52%;
    min-height: 286px;
  }

  .hp-poster-castle {
    bottom: 88px;
    width: 180px;
    height: 105px;
  }

  .hp-poster-title {
    bottom: 40px;
  }

  .hp-official-art--hero {
    right: 2%;
    top: 205px;
    width: 46%;
  }

  .hp-official-art--poster {
    left: 2%;
    bottom: 118px;
    width: 43%;
  }

  .hp-official-art--crest {
    right: 4%;
    bottom: 118px;
    width: 25%;
  }

  .hp-clip {
    width: 64%;
  }

  .hp-clip--ticket {
    right: 0;
    top: 250px;
  }

  .hp-clip--notice {
    right: 6%;
    top: 585px;
  }

  .hp-clip--wanted {
    left: 0;
    bottom: 86px;
  }

  .hp-clip--potion {
    right: 0;
    bottom: 0;
  }

  .hp-moon-card {
    right: 5%;
    top: 148px;
    width: 165px;
  }
}
`;export{y as HarryPotterInvitationPage};
