const $=id=>document.getElementById(id);
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* PIECES: add yours here. n=name, p=price in naira, c=category, a=front photo, b=back photo (shows on hover), t=label, sold=true for sold out */
const P=[
{c:"shirts"},{c:"shirts"},{c:"jackets"},{c:"hoodies"},
{c:"hoodies"},{c:"sweatshirts"},{c:"shorts"},{c:"pants"},
{c:"pants"},{c:"hats"},{c:"sets"},{c:"sets"}];
const SH={shirts:"tee",jackets:"coat",hoodies:"hood",sweatshirts:"hood",shorts:"pants",pants:"pants",hats:"hat",sets:"tee"};
const SZ=["S","M","L","XL","2XL"];
const S={
tee:'M30 10 L10 24 L20 38 L30 32 V90 H70 V32 L80 38 L90 24 L70 10 Q50 24 30 10Z',
hood:'M32 12 Q50 2 68 12 L92 30 L84 52 L72 46 V92 H28 V46 L16 52 L8 30Z M38 14 Q50 32 62 14',
coat:'M34 8 L50 24 L66 8 L92 22 L86 94 H14 L8 22Z M50 24 V94',
pants:'M26 8 H74 L80 94 H56 L50 40 L44 94 H20Z'};
S.hat="M14 62 H90 M22 62 Q22 30 52 30 Q82 30 82 62";
let cart=[],f="all";

/* marquees */
const w="Self made. Limited runs. Black and white. Heavyweight cotton. ";
$("m1").innerHTML=$("m2").innerHTML=(w.split(". ").filter(Boolean).map(x=>`<span>${x}.</span>`).join("")).repeat(4);

/* hero letters */
document.querySelectorAll(".ln").forEach((l,k)=>{const t=l.textContent;l.textContent="";[...t].forEach((c,i)=>{const s=document.createElement("span");s.className="ch";s.style.setProperty("--i",i+k*4);s.textContent=c===" "?"\u00a0":c;l.appendChild(s)})});

/* reveal observer */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
function grid(){
 const g=$("grid");
 g.innerHTML=P.map((x,i)=>({x,i})).filter(o=>f=="all"||o.x.c==f).map(({x,i},k)=>{
  const live=x.n&&x.p&&!x.sold;
  const art=x.a?`<img class="pa" src="${x.a}" alt="${x.n||""}">`+(x.b?`<img class="pb" src="${x.b}" alt="">`:""):`<svg viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="${S[SH[x.c]]}"/></svg><em class="soon">Photo coming soon</em>`;
  return `<article class="card" style="--d:${k%4}"><div class="art${x.a?"":" empty"}" data-cur><span class="tag">${x.sold?"Sold out":(x.t||"")}</span>${art}</div><div class="info"><div><b>${x.n||"New piece"}</b><span>${x.p?"₦"+x.p.toLocaleString():"Price coming soon"}</span></div><button class="add" data-i="${i}"${live?"":" disabled"}><i>${x.sold?"Sold out":live?"Add to bag":"Coming soon"}</i></button></div>${live?`<div class="szs">${SZ.map(s=>`<button class="sz" data-s="${s}">${s}</button>`).join("")}</div>`:""}</article>`}).join("");
 g.querySelectorAll(".card").forEach(c=>io.observe(c));
}
document.querySelectorAll(".cols div").forEach(d=>io.observe(d));

/* story words */
const q=$("q");q.innerHTML=q.textContent.split(" ").map(x=>`<span>${x}</span>`).join(" ");
const words=[...q.children];

/* bag */
function bag(bumpIt){
 $("count").textContent=cart.length;
 if(bumpIt){$("count").classList.remove("bump");void $("count").offsetWidth;$("count").classList.add("bump")}
 $("items").innerHTML=cart.length?cart.map((x,i)=>`<li><span>${x.n} (${x.z})</span><span>₦${x.p.toLocaleString()}<button data-r="${i}">Remove</button></span></li>`).join(""):'<li>Your bag is empty. Add a piece from the collection.</li>';
 $("total").textContent="₦"+cart.reduce((a,b)=>a+b.p,0).toLocaleString();
}
function drawer(o){$("drawer").classList.toggle("open",o);$("veil").classList.toggle("open",o);$("drawer").setAttribute("aria-hidden",!o);if(o)$("close").focus()}
document.addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 if(t.dataset.s){const on=t.classList.contains("on");t.parentNode.querySelectorAll(".sz").forEach(b=>b.classList.remove("on"));if(!on)t.classList.add("on")}
 if(t.dataset.i){const c=t.closest(".card"),z=c.querySelector(".sz.on");if(!z){const r=c.querySelector(".szs");r.classList.remove("shake");void r.offsetWidth;r.classList.add("shake");return}cart.push({...P[t.dataset.i],z:z.dataset.s});bag(true);setTimeout(()=>drawer(true),250)}
 if(t.dataset.r){cart.splice(t.dataset.r,1);bag()}
 if(t.dataset.f){f=t.dataset.f;document.querySelectorAll(".filters button").forEach(b=>b.setAttribute("aria-pressed",b===t));grid()}
});
$("open").onclick=()=>drawer(true);$("close").onclick=()=>drawer(false);$("veil").onclick=()=>drawer(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape")drawer(false)});
$("checkout").onclick=()=>{$("items").innerHTML='<li>Checkout isn’t connected yet. Payments will open at launch.</li>'};
$("form").onsubmit=e=>{e.preventDefault();$("msg").textContent="You’re on the list. We’ll email you before the next drop.";$("email").value=""};

/* cursor + hero split */
const hero=$("hero");
let tx=50,x=50,mx=0,my=0,hovering=false,cx=0,cy=0;
hero.addEventListener("pointermove",e=>{hovering=true;tx=e.clientX/innerWidth*100});
hero.addEventListener("pointerleave",()=>hovering=false);

/* scroll */
let last=0;
function onScroll(){
 const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 $("bar").style.transform=`scaleX(${h>0?y/h:0})`;
 last=y;
 const r=q.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.3)));
 const n=Math.round(p*words.length);words.forEach((s,i)=>s.classList.toggle("on",i<n));
}
addEventListener("scroll",onScroll,{passive:true});

/* frame loop */
function tick(t){
 if(!hovering&&!RM)tx=50+22*Math.sin(t/2200);
 x+=(tx-x)*.08;hero.style.setProperty("--x",x.toFixed(2)+"%");
 requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* magnetic buttons */
document.addEventListener("pointermove",e=>{
 document.querySelectorAll(".add,.checkout").forEach(b=>{
  const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
  b.style.transform=Math.hypot(dx,dy)<90&&!RM?`translate(${dx*.2}px,${dy*.3}px)`:"";
 });
});

/* preloader */
grid();bag();onScroll();document.querySelector(".sp").src=document.querySelector(".ph img:last-child").src;
function start(){document.body.classList.remove("lock");$("pre").classList.add("done");setTimeout(()=>{hero.classList.add("go");onScroll()},450)}
if(RM){start()}else{
 const t0=performance.now();
 (function c(t){const p=Math.min(1,(t-t0)/1700);$("num").textContent=Math.round(p*p*(3-2*p)*100);p<1?requestAnimationFrame(c):setTimeout(start,250)})(t0);
}
