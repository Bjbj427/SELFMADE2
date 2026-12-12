const $=i=>document.getElementById(i),I={1:"images/white-duo-container.jpg",2:"images/white-tee-closeup.jpg",3:"images/white-seated-container.jpg",4:"images/white-and-track-duo.jpg",5:"images/gout-7-back.jpg",6:"images/jersey-duo.jpg",7:"images/jersey-low-angle.jpg"};
/* PLACEHOLDER products: edit names, prices and crops. i=photo, z=zoom, x/y=focus */
const P=[
{n:"Self Made Jersey Black Red",p:245000,t:"New",i:7,z:"150%",x:"50%",y:"42%"},
{n:"Gout 7 Jersey Orange Black",p:245000,t:"New",i:5,z:"170%",x:"50%",y:"38%"},
{n:"Self Made Jersey Duo",p:245000,i:6,z:"170%",x:"30%",y:"62%"},
{n:"SM Logo Tee White",p:85000,t:"New",i:2,z:"210%",x:"22%",y:"58%"},
{n:"SM Panel Track Pant Black",p:145000,t:"New",i:1,z:"260%",x:"6%",y:"78%"},
{n:"Leopard Print Denim Short",p:210000,t:"New",i:1,z:"260%",x:"88%",y:"80%"},
{n:"Layered Sleeve Tee White",p:95000,i:3,z:"190%",x:"50%",y:"40%"},
{n:"Chain Star Pendant",p:120000,i:3,z:"340%",x:"52%",y:"47%"},
{n:"Gold Frame Sunglasses",p:110000,i:2,z:"340%",x:"22%",y:"24%"},
{n:"Platform Canvas Sneaker Black",p:130000,i:1,z:"300%",x:"88%",y:"97%"}];
const SZ=["S","M","L","XL","2XL"];let cart=[];
const CAT=["jerseys","jerseys","jerseys","tees","bottoms","bottoms","tees","accessories","accessories","accessories"];
const W=new Set();let Q="";
const card=(x,k)=>`<article class="p" data-k="${k}"><div class="ph"><button class="hrt" data-h="${k}" aria-label="Save">${W.has(k)?"♥":"♡"}</button>${x.t?`<span class="badge">${x.t}</span>`:""}<i style="--im:url(../${I[x.i]});--z:${x.z};--x:${x.x};--y:${x.y}"></i></div><div class="sz">${SZ.map(s=>`<button data-s="${s}">${s}</button>`).join("")}</div><h3>${x.n}</h3><p class="pr">₦${x.p.toLocaleString()}</p><button class="add">Add to bag</button></article>`;
$("rail").innerHTML=P.map(card).join("");
let F="all";function shop(){$("pg").innerHTML=P.map((x,k)=>[x,k]).filter(([x,k])=>(F=="all"||CAT[k]==F||(F=="saved"&&W.has(k)))&&(!Q||x.n.toLowerCase().includes(Q))).map(([x,k])=>card(x,k)).join("");document.querySelectorAll("#fl button").forEach(b=>b.classList.toggle("on",b.dataset.f==F))}
document.addEventListener("click",e=>{const f=e.target.closest("[data-f]");if(f){F=f.dataset.f;Q="";$("sq").value="";shop()}});
const V=["shop","collections","story","help"];
function route(){const h=location.hash.slice(1),v=V.includes(h)?h:"home";document.querySelectorAll(".view").forEach(e=>e.hidden=e.id!=="v-"+v);if(v!=="home"||!h||h==="home")scrollTo(0,0);else{const el=$(h);if(el)el.scrollIntoView()}}
addEventListener("hashchange",route);shop();route();
const pop=$("pop");function shut(){pop.hidden=true;try{sessionStorage.setItem("pop","1")}catch(_){}}
try{if(!sessionStorage.getItem("pop"))setTimeout(()=>{pop.hidden=false},3500)}catch(_){setTimeout(()=>{pop.hidden=false},3500)}
$("px").onclick=shut;$("no").onclick=shut;pop.onclick=e=>{if(e.target===pop)shut()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")shut()});
$("pform").onsubmit=e=>{e.preventDefault();$("pm").textContent="You’re on the list. We’ll email you before the next drop.";$("pe").value="";setTimeout(shut,2200)};
function bag(b){$("count").textContent=cart.length;$("items").innerHTML=cart.length?cart.map((x,i)=>`<li><span>${x.n} (${x.z})</span><span>₦${x.p.toLocaleString()}<button data-r="${i}">Remove</button></span></li>`).join(""):"<li>Your cart is empty.</li>";$("total").textContent="₦"+cart.reduce((a,b)=>a+b.p,0).toLocaleString()}
const dr=o=>{$("drawer").classList.toggle("open",o);$("veil").classList.toggle("open",o);$("drawer").setAttribute("aria-hidden",!o)};
document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const c=t.closest(".p");
if(t.dataset.h){const k=+t.dataset.h;W.has(k)?W.delete(k):W.add(k);document.querySelectorAll(`[data-h="${k}"]`).forEach(b=>b.textContent=W.has(k)?"♥":"♡");$("hc").textContent=W.size;return}
if(t.dataset.s){c.querySelectorAll(".sz button").forEach(b=>b.classList.toggle("on",b===t&&!t.classList.contains("on")))}
else if(t.classList.contains("add")){const z=c.querySelector(".sz .on");if(!z){const r=c.querySelector(".sz");r.classList.remove("shake");void r.offsetWidth;r.classList.add("shake");return}cart.push({...P[c.dataset.k],z:z.dataset.s});bag();setTimeout(()=>dr(true),200)}
else if(t.dataset.r){cart.splice(t.dataset.r,1);bag()}});
$("open").onclick=()=>dr(true);$("close").onclick=()=>dr(false);$("veil").onclick=()=>{dr(false);mn(false)};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){dr(false);mn(false)}});
$("co").onclick=()=>{$("items").innerHTML="<li>Checkout isn’t connected yet. Payments open at launch.</li>"};
$("pv").onclick=()=>$("rail").scrollBy({left:-340,behavior:"smooth"});$("nx").onclick=()=>$("rail").scrollBy({left:340,behavior:"smooth"});
$("form").onsubmit=e=>{e.preventDefault();$("msg").textContent="You’re on the list. We’ll email you before the next drop.";$("email").value=""};
const mn=o=>{$("menu").classList.toggle("open",o);$("veil").classList.toggle("open",o);$("menu").setAttribute("aria-hidden",!o)};$("mb").onclick=()=>mn(true);$("mc").onclick=()=>mn(false);document.querySelectorAll(".mn a").forEach(a=>a.addEventListener("click",()=>mn(false)));
bag();
// Hero slideshow
(function(){const slides=document.querySelectorAll('.strip .hs');let cur=0;slides[0].classList.add('active');setInterval(()=>{slides[cur].classList.remove('active');cur=(cur+1)%slides.length;slides[cur].classList.add('active');},10000);})();
