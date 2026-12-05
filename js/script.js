/* ===== البيانات: حقل video اختياري، ضع مسار الفيديو الخاص بالمركبة (مثال: "./videos/car-4.mp4") ===== */
const D=[
{id:1,type:"car",typeAr:"سيارة",brand:"Lamborghini",brandAr:"لامبورغيني",model:"Aventador LP 780-4 Ultimae",year:2024,category:"رياضية",condition:"جديدة",price:18500000,currency:"ج.م",mileage:"0 كم",transmission:"أوتوماتيك 7 سرعات",fuel:"بنزين",engine:"6.5L V12",image:"./images/car-1.jpg",video:""},
{id:2,type:"car",typeAr:"سيارة",brand:"BMW",brandAr:"بي إم دبليو",model:"X5 xDrive40i M-Sport",year:2024,category:"SUV",condition:"جديدة",price:5400000,currency:"ج.م",mileage:"0 كم",transmission:"أوتوماتيك 8 سرعات",fuel:"بنزين",engine:"3.0L TwinPower Turbo",image:"./images/car-2.jpg",video:""},
{id:3,type:"car",typeAr:"سيارة",brand:"Audi",brandAr:"أودي",model:"RS e-tron GT",year:2024,category:"كهربائية",condition:"جديدة",price:6200000,currency:"ج.م",mileage:"0 كم",transmission:"أوتوماتيك كهربائي",fuel:"كهرباء بالكامل",engine:"Dual Motor Quattro",image:"./images/car-3.jpg",video:""},
{id:4,type:"car",typeAr:"سيارة",brand:"Aston Martin",brandAr:"أستون مارتن",model:"Vantage Coupe",year:2023,category:"رياضية",condition:"مستعملة",price:8900000,currency:"ج.م",mileage:"7,200 كم",transmission:"أوتوماتيك 8 سرعات",fuel:"بنزين",engine:"4.0L V8 Biturbo",image:"./images/car-4.jpg",video:"./videos/car-bg.mp4"},
{id:5,type:"car",typeAr:"سيارة",brand:"Mercedes",brandAr:"مرسيدس",model:"S580 AMG Line",year:2024,category:"سيدان",condition:"جديدة",price:9400000,currency:"ج.م",mileage:"0 كم",transmission:"أوتوماتيك 9 سرعات",fuel:"بنزين",engine:"4.0L V8 Mild-Hybrid",image:"./images/car-5.jpg",video:""},
{id:6,type:"car",typeAr:"سيارة",brand:"Kia",brandAr:"كيا",model:"K5 GT-Line",year:2024,category:"سيدان رياضية",condition:"جديدة",price:2150000,currency:"ج.م",mileage:"0 كم",transmission:"أوتوماتيك 8 سرعات",fuel:"بنزين تيربو",engine:"2.5L Turbo",image:"./images/car-6.jpg",video:""},
{id:7,type:"bike",typeAr:"بايك",brand:"Ducati",brandAr:"دوكاتي",model:"Panigale V4 S",year:2024,category:"سوبر بايك",condition:"جديدة",price:2450000,currency:"ج.م",mileage:"0 كم",transmission:"مانيوال 6 سرعات + Quickshifter",fuel:"بنزين",engine:"1103cc V4",image:"./images/bike-1.jpg",video:"./videos/bike-bg.mp4"},
{id:8,type:"bike",typeAr:"بايك",brand:"Harley-Davidson",brandAr:"هارلي ديفيدسون",model:"Pan America 1250 Special",year:2023,category:"مغامرات",condition:"مستعملة",price:1320000,currency:"ج.م",mileage:"6,400 كم",transmission:"مانيوال 6 سرعات",fuel:"بنزين",engine:"1252cc Revolution Max",image:"./images/bike-2.jpg",video:""},
{id:9,type:"bike",typeAr:"بايك",brand:"Zero",brandAr:"زيرو",model:"SR/S Sport",year:2024,category:"كهربائي",condition:"جديدة",price:1680000,currency:"ج.م",mileage:"0 كم",transmission:"أوتوماتيك كهربائي",fuel:"كهرباء بالكامل",engine:"ZF75-10 Electric Motor",image:"./images/bike-3.jpg",video:""},
{id:10,type:"bike",typeAr:"بايك",brand:"Royal Enfield",brandAr:"رويال إنفيلد",model:"Continental GT 650",year:2023,category:"كافيه ريسر",condition:"مستعملة",price:690000,currency:"ج.م",mileage:"4,800 كم",transmission:"مانيوال 6 سرعات",fuel:"بنزين",engine:"648cc Parallel Twin",image:"./images/bike-4.jpg",video:""},
{id:11,type:"bike",typeAr:"بايك",brand:"Harley-Davidson",brandAr:"هارلي ديفيدسون",model:"Fat Boy 114",year:2024,category:"كروزر",condition:"جديدة",price:1950000,currency:"ج.م",mileage:"0 كم",transmission:"مانيوال 6 سرعات",fuel:"بنزين",engine:"1868cc Milwaukee-Eight 114",image:"./images/bike-5.jpg",video:""},
{id:12,type:"bike",typeAr:"بايك",brand:"Ducati",brandAr:"دوكاتي",model:"Monster SP",year:2024,category:"رياضي",condition:"جديدة",price:1490000,currency:"ج.م",mileage:"0 كم",transmission:"مانيوال 6 سرعات",fuel:"بنزين",engine:"937cc Testastretta",image:"./images/bike-6.jpg",video:""}
];

/* ---------- Helpers ---------- */
const $=i=>document.getElementById(i),F=n=>n.toLocaleString('en-US');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* U(): resolves a media path (embedded copy if the page was built as a single file, otherwise the file next to index.html) */
const BLOBS={};
const U=p=>{
 const m=window.MEDIA&&window.MEDIA[p];if(!m)return p;
 if(m.slice(0,10)!=="data:video")return m;
 if(BLOBS[p])return BLOBS[p];
 try{const i=m.indexOf(","),mt=m.slice(5,m.indexOf(";")),bin=atob(m.slice(i+1)),u=new Uint8Array(bin.length);
  for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);
  return BLOBS[p]=URL.createObjectURL(new Blob([u],{type:mt}))}catch(e){return m}
};
const byId=id=>D.find(c=>c.id===id);
const nm=c=>`${c.brandAr} ${c.model}`;
let tt;function toast(m){const t=$("ts");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2800)}
function fb(el,n){const d=document.createElement('div');d.className='fb';d.textContent=n;el.replaceWith(d)}
function pic(c){return `<img src="${U(c.image)}" alt="${nm(c)}" loading="lazy" onerror="fb(this,'${c.brand} ${c.model}')">`}
/* picks mp4 or webm depending on what the browser can decode */
function vsrc(v,path){const base=path.replace(/\.(mp4|webm)$/,"");const mp4=v.canPlayType('video/mp4; codecs="avc1.42E01E"')!=="";return {a:U(base+(mp4?".mp4":".webm")),b:U(base+(mp4?".webm":".mp4"))}}

/* ---------- Views (cars / bikes) ---------- */
let cur="car";
const intros={};
document.querySelectorAll(".intro").forEach(el=>{
 const t=el.closest(".view").dataset.type,img=el.querySelector("img"),v=el.querySelector("video"),pp=el.querySelector(".pp");
 const o=intros[t]={el,img,v,loaded:false,user:false};
 img.onerror=()=>el.classList.add("bad");img.src=U(el.dataset.img);
 v.muted=true;
 v.addEventListener("playing",()=>{el.classList.add("live");el.classList.remove("paused","blocked")});
 v.addEventListener("loadeddata",()=>{if(!o.user&&!el.closest(".view").hidden)v.play().catch(()=>{})});
 v.addEventListener("error",()=>{if(!v.dataset.alt&&v.dataset.b){v.dataset.alt=1;v.src=v.dataset.b}else el.classList.remove("live")});
 pp.onclick=()=>{if(v.paused){o.user=false;v.play().catch(()=>{})}else{o.user=true;v.pause();el.classList.add("paused")}};
 el.querySelector(".cue").onclick=()=>$(t+"-sc").scrollIntoView({behavior:reduce?"auto":"smooth"});
 new IntersectionObserver(es=>es.forEach(e=>{if(e.target.closest(".view").hidden)return;if(e.isIntersecting)playIntro(t);else v.pause()}),{threshold:.15}).observe(el);
});
function playIntro(t){
 const o=intros[t];if(!o||o.user)return;
 if(!o.loaded){o.loaded=true;const s=vsrc(o.v,o.el.dataset.vid);o.v.dataset.b=s.b;o.v.src=s.a}
 const p=o.v.play();
 if(p&&p.catch)p.catch(()=>{
  o.el.classList.add("paused","blocked");
  const retry=()=>{if(!o.user&&!o.el.closest(".view").hidden)o.v.play().catch(()=>{})};
  ["pointerdown","touchstart","keydown","click"].forEach(k=>addEventListener(k,retry,{once:true,passive:true}));
 });
}
function setView(t,fromHash){
 if(t!=="car"&&t!=="bike")t="car";
 const first=document.querySelector(".view").dataset.type;
 const changed=t!==cur;cur=t;
 document.querySelectorAll(".view").forEach(v=>{const on=v.dataset.type===t;v.hidden=!on;if(on&&changed){v.classList.remove("enter");void v.offsetWidth;v.classList.add("enter")}});
 document.querySelectorAll(".sw [data-go]").forEach(b=>b.setAttribute("aria-selected",b.dataset.go===t));
 document.querySelectorAll(".rail [data-go]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.go===t));
 const other=t==="car"?"bike":"car";intros[other].v.pause();
 if(changed||!fromHash)scrollTo({top:0,behavior:"auto"});
 playIntro(t);obs();q();
 if(!fromHash){try{history.replaceState(null,"","#"+(t==="car"?"cars":"bikes"))}catch(e){}}
 document.body.dataset.view=t;
 document.title=(t==="car"?"العربيات":"البايك")+" | معرض النخبة";
}
let busy=false;
function go(t){
 if(t===cur||busy)return;
 if(reduce){setView(t);return}
 busy=true;const w=$("wipe");$("wipet").textContent=t==="car"?"العربيات":"البايك";
 w.className="wipe in";
 setTimeout(()=>{setView(t);w.className="wipe out";setTimeout(()=>{w.className="wipe";busy=false},620)},600);
}
document.addEventListener("click",e=>{
 const g=e.target.closest("[data-go]");if(g){e.preventDefault();go(g.dataset.go);return}
 if(e.target.closest("[data-tour]"))startTour();
});
addEventListener("hashchange",()=>setView(location.hash==="#bikes"?"bike":"car",true));

/* ---------- Section state ---------- */
const TITLES={car:"العربيات",bike:"البايك"};
const S={car:{q:"",b:"",c:"",d:"",s:"",sel:1,cmp:[]},bike:{q:"",b:"",c:"",d:"",s:"",sel:7,cmp:[]}};
function mount(t){
 const list=D.filter(c=>c.type===t),uniq=k=>[...new Set(list.map(c=>c[k]))];
 const opt=(vs,all)=>`<option value="">${all}</option>`+vs.map(v=>`<option>${v}</option>`).join("");
 $(t+"-sc").innerHTML=`<div class="ch rv"><h2 class="t">${TITLES[t]}</h2><span><b id="${t}-n">0</b> نتيجة</span></div>
 <div class="fl rv"><div class="ctl">
  <input data-k="q" type="search" placeholder="ابحث بالاسم أو الموديل…" aria-label="بحث">
  <select data-k="b" aria-label="الماركة">${opt(uniq("brandAr"),"كل الماركات")}</select>
  <select data-k="c" aria-label="الفئة">${opt(uniq("category"),"كل الفئات")}</select>
  <select data-k="d" aria-label="الحالة"><option value="">كل الحالات</option><option>جديدة</option><option>مستعملة</option></select>
  <select data-k="s" aria-label="الترتيب"><option value="">الترتيب: الأحدث</option><option value="a">السعر: الأقل أولًا</option><option value="d">السعر: الأعلى أولًا</option></select>
  <button class="btn g sm rim rs" data-reset="1">مسح الفلاتر</button></div></div>
 <div class="pv rim" id="${t}-pv"></div>
 <div class="grid" id="${t}-gr" aria-live="polite"></div>`;
 const root=$(t+"-sc");
 root.addEventListener("input",e=>{if(e.target.dataset.k==="q"){S[t].q=e.target.value.trim().toLowerCase();render(t)}});
 root.addEventListener("change",e=>{const k=e.target.dataset.k;if(k&&k!=="q"){S[t][k]=e.target.value;render(t)}});
 root.addEventListener("click",e=>{
  if(e.target.closest("[data-reset]")){Object.assign(S[t],{q:"",b:"",c:"",d:"",s:""});root.querySelectorAll("[data-k]").forEach(x=>x.value="");render(t);return}
  const a=e.target.closest("[data-a]");if(!a)return;const id=+a.dataset.id;
  if(a.dataset.a==="det")openM(id);
  else if(a.dataset.a==="pv"){S[t].sel=id;render(t)}
  else if(a.dataset.a==="cmp"){const c=S[t].cmp,i=c.indexOf(id);if(i>-1)c.splice(i,1);else{c.push(id);if(c.length>2)c.shift()}render(t)}
 });
 render(t);
}
function render(t){
 const s=S[t];
 let l=D.filter(c=>c.type===t&&(!s.b||c.brandAr===s.b)&&(!s.c||c.category===s.c)&&(!s.d||c.condition===s.d)&&(!s.q||(c.brand+c.brandAr+c.model).toLowerCase().includes(s.q)));
 if(s.s)l=[...l].sort((a,b)=>s.s==="a"?a.price-b.price:b.price-a.price);
 if(l.length&&!l.some(c=>c.id===s.sel))s.sel=l[0].id;
 $(t+"-gr").innerHTML=l.length?l.map((c,i)=>card(c,s,i)).join(""):`<div class="empty"><h3>مفيش نتائج مطابقة</h3><p>جرّب تغيّر الفلاتر أو كلمة البحث.</p></div>`;
 $(t+"-n").textContent=F(l.length);
 $(t+"-pv").hidden=!l.length;if(l.length)$(t+"-pv").innerHTML=pvHTML(byId(s.sel),s);
 obs();
}
function card(c,s,i){const inCmp=s.cmp.includes(c.id);return `<article class="c rv rim tilt${c.id===s.sel?" sel":""}" data-tilt="5" data-id="${c.id}" style="--i:${i%4}"><div class="ph">${pic(c)}<div class="tag"><span class="${c.condition==="جديدة"?"n":""}">${c.condition}</span><span>${c.typeAr}</span></div></div>
<div class="cb"><h3>${c.brandAr}<span class="mdl">${c.model}</span><small>${c.year} · ${c.category}</small></h3><div class="pr"><span class="cprice" data-v="${c.price}">${F(c.price)}</span><small>${c.currency}</small></div>
<div class="sp2"><span>${c.engine}</span><span>${c.fuel}</span><span>${c.mileage}</span></div>
<div class="acts"><button class="btn full rim" data-a="det" data-id="${c.id}">التفاصيل</button><button class="btn g sm rim" data-a="pv" data-id="${c.id}">معاينة سريعة</button><button class="btn g sm rim" data-a="cmp" data-id="${c.id}" aria-pressed="${inCmp}">${inCmp?"في المقارنة":"قارن"}</button></div></div></article>`}
function pvHTML(c,s){
 const m=s.cmp.map(byId).filter(Boolean);
 let cmp=`<h4>المقارنة</h4><p class="hint">اضغط "قارن" على مركبتين لعرض المقارنة هنا${m.length===1?` (اخترت ${nm(m[0])})`:""}.</p>`;
 if(m.length===2){const [a,b]=m,r=(k,f,low)=>`<tr><th>${k}</th><td class="${low&&a.price<b.price?"best":""}">${f(a)}</td><td class="${low&&b.price<a.price?"best":""}">${f(b)}</td></tr>`;
  cmp=`<h4>مقارنة سريعة</h4><table><tr><th></th><td><b>${a.brandAr}</b></td><td><b>${b.brandAr}</b></td></tr>${r("الموديل",x=>`<span dir="ltr">${x.model}</span>`)}${r("السعر",x=>F(x.price),1)}${r("السنة",x=>x.year)}${r("المحرك",x=>`<span dir="ltr">${x.engine}</span>`)}${r("الوقود",x=>x.fuel)}${r("الحالة",x=>x.condition)}${r("المسافة",x=>x.mileage)}</table>`}
 return `<div class="pvm"><div class="ph">${pic(c)}</div><div class="pvi"><h3>${c.brandAr}<span class="mdl">${c.model}</span><small>${c.year} · ${c.category} · ${c.condition}</small></h3><div class="pr">${F(c.price)}<small>${c.currency}</small></div>
 <div class="sp2"><span>${c.engine}</span><span>${c.transmission}</span><span>${c.fuel}</span></div><div class="acts"><button class="btn rim" data-a="det" data-id="${c.id}">التفاصيل</button><button class="btn g rim" onclick="openM(${c.id},true)">احجز تجربة</button></div></div></div><div class="pvc">${cmp}</div>`;
}

/* ---------- Scroll showcase: vehicles appear one after another as the visitor scrolls ---------- */
const SH={};
function mountShow(t){
 const list=D.filter(c=>c.type===t),el=$(t+"-show"),n=list.length;
 el.style.setProperty("--n",n);
 const pad=k=>String(k).padStart(2,"0");
 const seq=[...new Set(list.map(c=>c.brand))].map(b=>`<span>${b}</span><em>✦</em>`).join(""),half=seq+seq;
 $(t+"-mq").innerHTML=half+half;
 el.innerHTML=`<div class="stage">${list.map((c,i)=>`<article class="sl" data-i="${i}" aria-label="${nm(c)}">
  <div class="sbg"><img src="${U(c.image)}" alt="${nm(c)}" onerror="fb(this,'${c.brand} ${c.model}')"></div>
  <div class="ghost" aria-hidden="true">${c.brand.toUpperCase()}</div>
  <div class="si"><div class="sn"><b>${pad(i+1)}</b> / ${pad(n)}</div>
   <h2>${c.brandAr}<span class="mdl">${c.model}</span></h2>
   <div class="pr"><span class="cnt" data-v="${c.price}">${F(c.price)}</span><small>${c.currency}</small></div>
   <div class="sp2"><span>${c.year}</span><span>${c.engine}</span><span>${c.fuel}</span><span>${c.mileage}</span></div>
   <div class="row"><button class="btn rim" data-a="det" data-id="${c.id}">التفاصيل</button><button class="btn g rim" data-a="book" data-id="${c.id}">احجز تجربة</button></div></div>
 </article>`).join("")}
 <div class="dots" role="tablist" aria-label="تنقل بين المركبات">${list.map((c,i)=>`<button data-k="${i}" aria-label="${nm(c)}" aria-current="false"></button>`).join("")}</div>
 <div class="prog"><i></i></div></div>`;
 SH[t]={el,n,i:-2,sp:0,slides:[...el.querySelectorAll(".sl")],dots:[...el.querySelectorAll(".dots button")]};
 el.addEventListener("click",e=>{
  const a=e.target.closest("[data-a]");
  if(a){openM(+a.dataset.id,a.dataset.a==="book");return}
  const d=e.target.closest(".dots button");
  if(d){const r=el.getBoundingClientRect(),stageH=innerHeight-64,total=r.height-stageH,p=(+d.dataset.k+.5)/n;
   scrollTo({top:scrollY+r.top-64+p*total,behavior:reduce?"auto":"smooth"})}
 });
}
function countEl(c){
 const to=+c.dataset.v;
 if(reduce){c.textContent=F(to);return}
 const t0=performance.now();
 (function step(now){const k=Math.min(1,(now-t0)/1100),e=1-Math.pow(1-k,4);c.textContent=F(Math.round(to*e));if(k<1)requestAnimationFrame(step)})(t0);
}
function countUp(sl){countEl(sl.querySelector(".cnt"))}
function updateShow(){
 const sh=SH[cur];if(!sh||sh.el.offsetParent===null)return false;
 const r=sh.el.getBoundingClientRect(),stageH=innerHeight-64,total=r.height-stageH;
 const p=Math.max(0,Math.min(1,(64-r.top)/total)),n=sh.n;
 const inView=r.top<innerHeight&&r.bottom>64;
 if(!inView||reduce)sh.sp=p;else sh.sp+=(p-sh.sp)*.11;
 if(Math.abs(p-sh.sp)<.0004)sh.sp=p;
 const x=sh.sp*n;
 sh.slides.forEach((s,i)=>{
  let d=x-(i+.5);if(i===0&&x<.5)d=0;if(i===n-1&&x>n-.5)d=0;
  const ad=Math.abs(d);
  if(ad>=1){if(s._v){s.style.setProperty("--vis","hidden");s.style.setProperty("--o","0");s._v=0}return}
  const a=1-ad,e=a*a*(3-2*a);
  s.style.setProperty("--d",d.toFixed(3));s.style.setProperty("--a",e.toFixed(3));s.style.setProperty("--o",Math.min(1,e*1.7).toFixed(3));s.style.setProperty("--vis","visible");s._v=1;
 });
 const idx=inView?Math.max(0,Math.min(n-1,Math.floor(x))):-1;
 if(idx!==sh.i){
  sh.i=idx;
  sh.slides.forEach((s,k)=>s.classList.toggle("on",k===idx));
  sh.dots.forEach((d,k)=>d.setAttribute("aria-current",k===idx));
  if(idx>-1)countUp(sh.slides[idx]);
 }
 sh.el.style.setProperty("--p",sh.sp.toFixed(4));
 return Math.abs(p-sh.sp)>.0004;
}

/* ---------- Reveal on scroll ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);const pr=e.target.querySelector&&e.target.querySelector(".cprice");if(pr)countEl(pr)}}),{threshold:.1});
function obs(){document.querySelectorAll(".rv:not(.in)").forEach(e=>io.observe(e))}

/* ---------- Modal ---------- */
function openM(id,drive){
 const c=byId(id),v=c.video;
 $("md").innerHTML=`<button class="x" aria-label="إغلاق" onclick="closeM()">×</button>
 <div class="mm" id="mm">${pic(c)}${v?`<div class="tabs"><button aria-pressed="true" data-m="i">صور</button><button aria-pressed="false" data-m="v">معاينة فيديو</button></div>`:""}</div>
 <div class="mb"><div><h2>${c.brandAr}<span class="mdl">${c.model}</span></h2><div class="pr">${F(c.price)}<small>${c.currency}</small></div>
 <div class="kv"><div><small>النوع</small>${c.typeAr}</div><div><small>الحالة</small>${c.condition}</div><div><small>السنة</small>${c.year}</div><div><small>الفئة</small>${c.category}</div><div><small>المحرك</small><span dir="ltr">${c.engine}</span></div><div><small>الوقود</small>${c.fuel}</div><div><small>ناقل الحركة</small>${c.transmission}</div><div><small>المسافة</small>${c.mileage}</div></div></div>
 <form id="lf"><h3>احجز تجربة قيادة</h3><input name="n" required placeholder="الاسم" autocomplete="name"><input name="p" required type="tel" inputmode="tel" placeholder="رقم الموبايل" autocomplete="tel"><input name="d" type="date" aria-label="الموعد المفضل"><button class="btn rim" type="submit">تأكيد الحجز</button></form></div>`;
 $("ov").classList.add("on");
 $("md").onclick=e=>{
  const b=e.target.closest("[data-m]");if(!b)return;
  const m=$("mm");m.querySelectorAll("[data-m]").forEach(x=>x.setAttribute("aria-pressed",x===b));
  const old=m.querySelector("img,video,.fb");let n;
  if(b.dataset.m==="v"){n=document.createElement("video");n.controls=true;n.muted=true;n.loop=true;n.playsInline=true;n.poster=U(c.image);const s=vsrc(n,v);n.src=s.a;n.onerror=()=>{if(n.src!==s.b){n.src=s.b}else toast("ملف الفيديو غير موجود")};n.play().catch(()=>{})}
  else{const t=document.createElement("div");t.innerHTML=pic(c);n=t.firstChild}
  old.replaceWith(n);
 };
 $("lf").onsubmit=e=>{e.preventDefault();closeM();toast("تم الحجز يا "+e.target.n.value+"، هنتصل بيك لتأكيد موعد تجربة القيادة")};
 if(drive)setTimeout(()=>$("lf").n.focus(),60);
}
function closeM(){$("ov").classList.remove("on");const v=$("md").querySelector("video");if(v)v.pause()}
$("ov").onmousedown=e=>{if(e.target===$("ov"))closeM()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeM()});

/* ---------- Pointer + scroll: mist parallax, rim light, tilt, cursor glow (one rAF batch) ---------- */
const root=document.documentElement,glow=$("glow");
let ev=null,pend=0,sY=0,last=null,lastBtn=null;
const resetTilt=el=>{if(el){el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg")}};
function frame(){
 pend=0;
 const h=document.body.scrollHeight-innerHeight;
 root.style.setProperty("--sp",(h>0?Math.min(sY/h,1):0).toFixed(4));
 if(updateShow())q();
 if(!ev)return;
 const e=ev;
 root.style.setProperty("--px",((e.clientX/innerWidth-.5)*2).toFixed(3));
 root.style.setProperty("--py",((e.clientY/innerHeight-.5)*2).toFixed(3));
 glow.style.opacity=1;glow.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;
 const t=e.target&&e.target.closest?e.target:null;if(!t)return;
 const rim=t.closest(".rim");
 if(rim){const r=rim.getBoundingClientRect();rim.style.setProperty("--mx",(e.clientX-r.left)+"px");rim.style.setProperty("--my",(e.clientY-r.top)+"px")}
 const bt=t.closest(".btn");
 if(bt!==lastBtn){if(lastBtn){lastBtn.style.setProperty("--tx","0px");lastBtn.style.setProperty("--ty2","0px")}lastBtn=bt}
 if(bt){const r=bt.getBoundingClientRect();bt.style.setProperty("--tx",((e.clientX-r.left-r.width/2)*.18).toFixed(1)+"px");bt.style.setProperty("--ty2",((e.clientY-r.top-r.height/2)*.28).toFixed(1)+"px")}
 const el=t.closest(".tilt");
 if(el!==last){resetTilt(last);last=el}
 if(el){const r=el.getBoundingClientRect(),k=+el.dataset.tilt||4,x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  el.style.setProperty("--ry",(x*k*2).toFixed(2)+"deg");el.style.setProperty("--rx",(-y*k*2).toFixed(2)+"deg")}
}
const q=()=>{if(!pend){pend=1;requestAnimationFrame(frame)}};
addEventListener("scroll",()=>{sY=scrollY;q()},{passive:true});
addEventListener("resize",q);
if(!reduce){
 if(mouse){
  addEventListener("pointermove",e=>{ev=e;q()},{passive:true});
  document.addEventListener("pointerleave",()=>{glow.style.opacity=0;resetTilt(last);last=null});
 }
}

/* ---------- Silky wheel scrolling (mouse only): the page glides to the target instead of jumping ---------- */
let tY=scrollY,cY=scrollY,sRaf=0,tourOn=false,tourRaf=0;
const smooth=mouse&&!reduce;
function jump(y){scrollTo({top:y,behavior:"instant"})}
function sLoop(){
 const d=tY-cY;
 if(Math.abs(d)<.4){cY=tY;jump(cY);sRaf=0;return}
 cY+=d*.085;jump(cY);sRaf=requestAnimationFrame(sLoop);
}
addEventListener("wheel",e=>{
 if(tourOn){stopTour();return}
 if(!smooth||e.ctrlKey||$("ov").classList.contains("on")||document.body.classList.contains("lock"))return;
 if(e.target.closest&&e.target.closest("select,textarea,.md"))return;
 e.preventDefault();
 const dy=e.deltaMode===1?e.deltaY*32:e.deltaMode===2?e.deltaY*innerHeight:e.deltaY,max=document.documentElement.scrollHeight-innerHeight;
 if(!sRaf){tY=cY=scrollY}
 tY=Math.max(0,Math.min(max,tY+dy*.9));
 if(!sRaf)sRaf=requestAnimationFrame(sLoop);
},{passive:false});
addEventListener("scroll",()=>{if(!sRaf&&!tourOn){tY=cY=scrollY}},{passive:true});

/* ---------- Tour mode: the site plays itself (clean, for screen recording / stories) ---------- */
function startTour(){
 if(tourOn||document.body.classList.contains("lock"))return;
 tourOn=true;cancelAnimationFrame(sRaf);sRaf=0;
 document.body.classList.add("tour");document.documentElement.classList.add("tour");
 jump(0);
 const sh=SH[cur],r=sh.el.getBoundingClientRect(),endY=scrollY+r.top-64+(r.height-(innerHeight-64));
 const t0=performance.now(),dwell=4800,dur=sh.n*3700+1600,tail=2600;
 const ease=k=>-(Math.cos(Math.PI*k)-1)/2;
 (function step(now){
  if(!tourOn)return;
  const t=now-t0;let y;
  if(t<dwell)y=0;
  else if(t<dwell+dur)y=endY*ease((t-dwell)/dur);
  else y=endY;
  jump(y);cY=tY=y;
  if(t>dwell+dur+tail){stopTour();return}
  tourRaf=requestAnimationFrame(step);
 })(t0);
}
function stopTour(){
 if(!tourOn)return;tourOn=false;cancelAnimationFrame(tourRaf);
 document.body.classList.remove("tour");document.documentElement.classList.remove("tour");
}
["pointerdown","touchstart","keydown"].forEach(k=>addEventListener(k,()=>{if(tourOn)stopTour()},{passive:true}));

/* ---------- Custom cursor ring (mouse only) ---------- */
if(mouse&&!reduce){
 const cu=$("cur"),ring=cu.querySelector(".cr"),dot=cu.querySelector(".cd");
 let mx=-100,my=-100,rx=-100,ry=-100;
 addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;cu.style.opacity=1;dot.style.transform=`translate3d(${mx}px,${my}px,0)`;
  cu.classList.toggle("hov",!!(e.target.closest&&e.target.closest("a,button,.c,.tilt,input,select,[data-a]")))},{passive:true});
 document.addEventListener("pointerleave",()=>cu.style.opacity=0);
 (function loop(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.transform=`translate3d(${rx}px,${ry}px,0)`;requestAnimationFrame(loop)})();
}

/* ---------- Init ---------- */
mount("car");mount("bike");mountShow("car");mountShow("bike");
setView(location.hash==="#bikes"?"bike":"car",true);

/* ---------- Preloader: waits for the intro video, then lifts like a curtain ---------- */
(function(){
 const pre=$("pre"),bar=$("plb");document.body.classList.add("lock");
 const t0=performance.now();let done=false,pr=0;
 const fin=()=>{if(done)return;done=true;bar.style.transform="scaleX(1)";
  setTimeout(()=>{pre.classList.add("done");document.body.classList.remove("lock");document.body.classList.add("ready");q();setTimeout(()=>pre.remove(),1200)},380)};
 (function tick(){if(done)return;pr+=(.92-pr)*.035;bar.style.transform=`scaleX(${pr.toFixed(3)})`;requestAnimationFrame(tick)})();
 const v=document.querySelector(".view:not([hidden]) video"),ready=()=>setTimeout(fin,Math.max(0,1500-(performance.now()-t0)));
 if(v.readyState>=3)ready();else{v.addEventListener("canplay",ready,{once:true});v.addEventListener("error",ready,{once:true})}
 setTimeout(fin,6000);
})();
