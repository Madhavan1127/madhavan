(function(){
var PHOTO="images/profile-photo.jpg";
var $=function(s){return document.querySelector(s)};
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};

/* theme */
var MOON='<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>';
var SUN='<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/>';
function paint(){var t=document.documentElement.getAttribute("data-theme");$("#themeIcon").innerHTML=t==="dark"?SUN:MOON;$("#theme").setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme")}
$("#theme").addEventListener("click",function(){var t=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("mm-theme",t)}catch(e){}paint()});
paint();
$("#pic").src=PHOTO;

/* clock */
function tick(){$("#clock").textContent=new Date().toLocaleTimeString("en-US",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit",second:"2-digit",hour12:true}).toLowerCase()+" ist"}
tick();setInterval(tick,1000);

/* hero words */
var h=$("#heroTitle");
h.innerHTML=h.textContent.split(" ").map(function(w,i){return '<span class="hw"><span style="--d:'+i+'">'+w+'</span></span>'}).join(" ");
var st=$("#statement");
st.innerHTML=st.textContent.split(" ").map(function(w){return '<span class="w">'+w+'</span>'}).join(" ");
var words=st.querySelectorAll(".w");

/* ---------- projects ---------- */
var MAIL="mailto:madhavan0327@gmail.com?subject=";
var P=[
{name:"Healthlens.AI",kind:"Work at Crazel",cat:"Healthcare, AI, chronic care",h:"Medical reports, finally in a language people understand.",d:"Upload a report and AI explains it in plain words, tracks the values that matter and answers questions in context, for you or someone you care for.",x:'<div class="stats"><div><b>+50%</b>document uploads</div><div><b>+30%</b>chronic-care engagement</div></div>',href:"#healthlens",cta:"Read the case study",cur:"Read",panel:"#06111d",glow:"radial-gradient(60% 70% at 30% 30%,rgba(127,179,240,.28),transparent 70%)",
 scene:'<div class="ph a" style="left:14%;top:6%"><img class="si" data-img="h_home" alt="HealthLens home dashboard"></div><div class="ph b" style="left:52%;top:11%"><img class="si" data-img="h_chat" alt="HealthLens AI chat"></div><span class="anno" style="left:4%;top:34%">Trends, not just numbers</span><span class="anno" style="right:2%;top:86%">Ask your report anything</span>'},
{name:"ReelsWar",kind:"Work at Crazel",cat:"Social video, competition, community voting",h:"Reels people watch. Battles people decide.",d:"A short-form video platform where creators battle with reels side by side and the community votes for the winner.",x:'<p class="flow">Create <i>→</i> Compete <i>→</i> Get Voted</p>',href:"#reelswar",cta:"Read the case study",cur:"Read",panel:"#160910",glow:"radial-gradient(60% 70% at 30% 30%,rgba(214,63,140,.3),transparent 70%)",
 scene:'<div class="ph a" style="left:14%;top:6%"><img class="si" data-img="rw_home" alt="ReelsWar home battle feed"></div><div class="ph b" style="left:52%;top:11%"><img class="si" data-img="rw_list" alt="ReelsWar battle listing"></div><span class="anno" style="left:4%;top:34%">Two reels, one vote</span><span class="anno" style="right:4%;top:76%">Join or watch and vote</span>'},
{name:"Blaze Live",kind:"Work at Crazel",cat:"Live streaming, creator economy, redesign",h:"Giving creators a reason to go live again tomorrow.",d:"A full redesign across Android, iOS and web: discovery, live sessions, gifting and a virtual economy creators can actually read.",x:'<div class="stats"><div><b>+40%</b>creator retention</div><div><b>+25%</b>monetisation conversion</div></div>',href:"#blaze",cta:"Read the case study",cur:"Read",panel:"#160c04",glow:"radial-gradient(60% 70% at 30% 30%,rgba(255,166,64,.32),transparent 70%)",
 scene:'<div class="ph a" style="left:14%;top:6%"><img class="si" data-img="b_live" alt="Blaze live streaming screen"></div><div class="ph b" style="left:52%;top:11%"><img class="si" data-img="b_discover" alt="Blaze live stream discovery"></div><span class="anno" style="left:4%;top:34%">The stream comes first</span><span class="anno" style="right:4%;top:76%">Creators, front and centre</span>'},
{name:"Raad Transport",kind:"Multi-app platform",cat:"Logistics, six connected experiences",h:"One shipment, five roles, six purpose-built experiences.",d:"A logistics ecosystem connecting factories, heavy-equipment drivers, warehouse teams, owners and RAAD’s operations team.",x:'<p class="flow">Factory <i>→</i> Driver <i>→</i> Warehouse <i>→</i> Owner</p>',href:"#raad",cta:"Read the case study",cur:"Read",panel:"#0A1310",glow:"radial-gradient(60% 70% at 30% 30%,rgba(147,199,172,.28),transparent 70%)",
 scene:'<div class="dk" style="left:5%;top:15%"><img data-img="r_factory" alt="RAAD factory dashboard on web"></div><div class="ph b" style="left:auto;right:6%;top:20%;height:70%"><img class="si" data-img="r_dr_new" alt="RAAD driver app new shipment request"></div><span class="anno" style="left:5%;top:5%">Factory dashboard · Web</span><span class="anno" style="right:5%;top:auto;bottom:4%">Driver app · Mobile</span>'},
{name:"Xpenso",kind:"Mobile app",cat:"Personal finance, UI/UX design",h:"Making everyday money habits feel clear and calm.",d:"An expense tracker that turns scattered spends into a picture people can read at a glance, and act on before the month runs out.",x:'<p class="q">What would make someone open an expense app every day, not just at month end?</p>',href:"#xpenso",cta:"Read the case study",cur:"Read",panel:"#0C0E24",glow:"radial-gradient(60% 70% at 30% 30%,rgba(130,145,255,.32),transparent 70%)",
 scene:'<div class="ph a" style="left:14%;top:6%"><img class="si" data-img="stats" alt="Xpenso statistics screen"></div><div class="ph b" style="left:52%;top:11%"><img class="si" data-img="send" alt="Xpenso send money screen"></div><span class="anno" style="left:4%;top:40%">Weekly trends at a glance</span><span class="anno" style="right:4%;top:80%">Pay a contact in a few taps</span>'}
];
var N=P.length;
$("#stack").innerHTML=P.map(function(p,i){
 var tgt=p.ext?' target="_blank" rel="noopener"':'';
 return '<article class="card">'+
  '<a class="visual" href="'+p.href+'"'+tgt+' data-cursor="'+p.cur+'" style="--panel:'+p.panel+';--glow:'+p.glow+'" aria-label="'+p.name+'. '+p.cta+'"><div class="scene">'+p.scene+'</div></a>'+
  '<div class="info"><div class="top"><span class="idx">'+String(i+1).padStart(2,"0")+' / '+String(N).padStart(2,"0")+'</span><span class="kind"><i></i>'+p.kind+'</span></div>'+
  '<p class="cat"><b>'+p.name+'</b>'+p.cat+'</p><h3>'+p.h+'</h3><p class="d">'+p.d+'</p>'+p.x+
  '<a class="more" href="'+p.href+'"'+tgt+'>'+p.cta+' <span class="arr">→</span></a></div>'+
  '<div class="shade"></div></article>';
}).join("");
var cards=[].slice.call(document.querySelectorAll(".card"));

/* ---------- scroll scene ---------- */
var bar=$("#bar"),heroCopy=$("#heroCopy"),fls=[].slice.call(document.querySelectorAll(".fl")),stmt=$("#about-me"),ticking=false;
function frame(){
 ticking=false;
 var y=scrollY,vh=innerHeight,wide=innerWidth>960;
 bar.classList.toggle("solid",y>40);
 if(rm){words.forEach(function(w){w.classList.add("on")});return}
 heroCopy.style.transform="translateY("+(-y*.12)+"px)";
 heroCopy.style.opacity=clamp(1-y/vh*1.1,0,1);
 var r=st.getBoundingClientRect(),q=clamp((vh*.9-r.top)/(r.height*.9+vh*.2),0,1),k=Math.round(q*words.length);
 for(var i=0;i<words.length;i++)words[i].classList.toggle("on",i<k);
 if(wide){var sr=stmt.getBoundingClientRect();fls.forEach(function(f){f.style.transform="translateY("+(sr.top*parseFloat(f.dataset.s)).toFixed(1)+"px)"})}
 cards.forEach(function(c,i){
  var nx=cards[i+1],sh=c.querySelector(".shade");
  if(!wide||!nx){c.style.transform="";sh.style.opacity=0;return}
  var p=clamp(1-(nx.getBoundingClientRect().top-96)/(vh-96),0,1);
  c.style.transform="scale("+(1-p*.06).toFixed(4)+")";sh.style.opacity=(p*.45).toFixed(3);
 });
}
function req(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
addEventListener("scroll",req,{passive:true});
addEventListener("resize",req);
frame();

/* ---------- lanyard ID card: drag to swing, click to flip ---------- */
var ly=$("#lanyard"),card=$("#idcard"),poly=$("#strapPoly"),hint=$("#dragHint");
var S={th:0,w:0,len:0,lv:0,L:240,drag:false,cw:320,ch:480,ax:0,ay:-130};
function layout(){
 var r=ly.getBoundingClientRect(),small=innerWidth<640;
 S.cw=small?Math.min(280,r.width*.8):Math.min(340,r.width*.8);S.ch=S.cw*(small?1.74:1.5);
 card.style.setProperty("--cw",S.cw+"px");card.style.setProperty("--ch",S.ch+"px");
 S.ax=r.width/2;S.ay=small?-40:-140;
 S.L=Math.max(110,Math.min(r.height-S.ch-S.ay-30,small?150:250));
 hint.style.left=(S.ax-S.cw/2-190)+"px";hint.style.top=(S.ay+S.L+S.ch*.62)+"px";
}
function render(){
 var x=S.ax+S.len*Math.sin(S.th),yy=S.ay+S.len*Math.cos(S.th);
 card.style.transform="translate("+(x-S.cw/2)+"px,"+yy+"px) rotate("+(-S.th)+"rad)";
 var dx=Math.cos(S.th),dy=-Math.sin(S.th);
 poly.setAttribute("points",(S.ax-13)+","+S.ay+" "+(S.ax+13)+","+S.ay+" "+(x+dx*10)+","+(yy+dy*10-12)+" "+(x-dx*10)+","+(yy-dy*10-12));
}
var last=0;
function step(now){
 var dt=Math.min(.032,(now-last)/1000);last=now;
 S.lv+=((S.L-S.len)*120-S.lv*9)*dt;S.len+=S.lv*dt;
 if(!S.drag){S.w+=(-(9.8/(S.L/100))*Math.sin(S.th)*1.1-S.w*1.1)*dt;S.th+=S.w*dt}
 render();requestAnimationFrame(step);
}
layout();
if(rm){S.len=S.L;render()}else{S.len=S.L*.15;S.th=.35;requestAnimationFrame(function(t){last=t;step(t)})}
setTimeout(function(){ly.classList.add("shown")},100);
addEventListener("resize",function(){layout();if(rm){S.len=S.L;render()}});
var pmx=null;
ly.addEventListener("pointermove",function(e){if(S.drag||e.pointerType!=="mouse")return;if(pmx!==null)S.w+=(e.clientX-pmx)*-.0025;pmx=e.clientX});
ly.addEventListener("pointerleave",function(){pmx=null});
var down=null,moved=0,prevTh=0,prevT=0;
card.addEventListener("pointerdown",function(e){if(e.target.closest("a"))return;down={x:e.clientX,y:e.clientY};moved=0;S.drag=true;card.setPointerCapture(e.pointerId);prevTh=S.th;prevT=performance.now();hint.classList.add("hide")});
card.addEventListener("pointermove",function(e){
 if(!S.drag||!down)return;
 moved=Math.max(moved,Math.hypot(e.clientX-down.x,e.clientY-down.y));
 var r=ly.getBoundingClientRect(),px=e.clientX-r.left-S.ax,py=e.clientY-r.top-S.ay;
 var th=clamp(Math.atan2(px,Math.max(40,py)),-1.2,1.2),now=performance.now();
 S.w=(th-prevTh)/Math.max(.008,(now-prevT)/1000);prevTh=th;prevT=now;S.th=th;if(rm)render();
});
function release(){if(!S.drag)return;S.drag=false;if(moved<6)card.classList.toggle("flipped");down=null;S.w=clamp(S.w,-6,6)}
card.addEventListener("pointerup",release);card.addEventListener("pointercancel",release);
card.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();card.classList.toggle("flipped");S.w+=.8}});

/* ---------- cursor bubble ---------- */
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!rm){
 var cur=$("#cursor"),mx=0,my=0,cx=0,cy=0;
 addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY});
 (function loop(){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;cur.style.left=cx+"px";cur.style.top=cy+"px";requestAnimationFrame(loop)})();
 document.querySelectorAll(".visual").forEach(function(v){
  v.addEventListener("mouseenter",function(){cur.textContent=v.dataset.cursor;cur.classList.add("on")});
  v.addEventListener("mouseleave",function(){cur.classList.remove("on")});
 });
}

/* ---------- routing: home and the work history page ---------- */
var homeView=$("#top"),expView=$("#expView"),navWork=$("#navWork"),caseView=$("#caseView");
/* case study: cover phones, reveals, rings, section nav */

var IMG={
 "login": "images/login.jpg",
 "otp": "images/otp.jpg",
 "bank": "images/bank.jpg",
 "limit": "images/limit.jpg",
 "stats": "images/stats.jpg",
 "send": "images/send.jpg",
 "john": "images/john.jpg",
 "pay": "images/pay.jpg",
 "welcome": "images/welcome.jpg",
 "home": "images/home.jpg",
 "lean": "images/lean.jpg",
 "banner": "images/banner.jpg",
 "r_owner_map": "images/r_owner_map.jpg",
 "r_owner_list": "images/r_owner_list.jpg",
 "r_owner_track": "images/r_owner_track.jpg",
 "r_wh_confirm": "images/r_wh_confirm.jpg",
 "r_wh_empty": "images/r_wh_empty.jpg",
 "r_wh_route": "images/r_wh_route.jpg",
 "r_dr_inc": "images/r_dr_inc.jpg",
 "r_dr_new": "images/r_dr_new.jpg",
 "r_dr_online": "images/r_dr_online.jpg",
 "r_factory": "images/r_factory.jpg",
 "r_admin_ship": "images/r_admin_ship.jpg",
 "r_admin_stats": "images/r_admin_stats.jpg",
 "b_old_diamonds": "images/b_old_diamonds.jpg",
 "b_old_live": "images/b_old_live.jpg",
 "b_old_home": "images/b_old_home.jpg",
 "b_old_splash": "images/b_old_splash.jpg",
 "b_end": "images/b_end.jpg",
 "b_live": "images/b_live.jpg",
 "b_profile": "images/b_profile.jpg",
 "b_stats": "images/b_stats.jpg",
 "b_diamonds": "images/b_diamonds.jpg",
 "b_discover": "images/b_discover.jpg",
 "b_feed": "images/b_feed.jpg",
 "b_splash": "images/b_splash.jpg",
 "h_profile": "images/h_profile.jpg",
 "h_report": "images/h_report.jpg",
 "h_trends": "images/h_trends.jpg",
 "h_home": "images/h_home.jpg",
 "h_chat": "images/h_chat.jpg",
 "h_analysing": "images/h_analysing.jpg",
 "h_purpose": "images/h_purpose.jpg",
 "h_ob3": "images/h_ob3.jpg",
 "h_ob2": "images/h_ob2.jpg",
 "h_ob1": "images/h_ob1.jpg",
 "rw_compete": "images/rw_compete.jpg",
 "rw_next": "images/rw_next.jpg",
 "rw_trim": "images/rw_trim.jpg",
 "rw_record": "images/rw_record.jpg",
 "rw_followers": "images/rw_followers.jpg",
 "rw_winner": "images/rw_winner.jpg",
 "rw_profile": "images/rw_profile.jpg",
 "rw_battle": "images/rw_battle.jpg",
 "rw_story": "images/rw_story.jpg",
 "rw_list": "images/rw_list.jpg",
 "rw_home": "images/rw_home.jpg",
 "rw_welcome": "images/rw_welcome.jpg",
 "rw_left": "images/rw_left.jpg",
 "rw_right": "images/rw_right.jpg",
 "xmark": "images/xmark.png",
 "hl_logo": "images/hl_logo.png"
};
[].forEach.call(document.querySelectorAll("img[data-img]"),function(im){im.src=IMG[im.getAttribute("data-img")];im.decoding="async"});
[].forEach.call(document.querySelectorAll(".ring"),function(r){var c=2*Math.PI*44,p=+r.style.getPropertyValue("--p");r.style.setProperty("--c",c.toFixed(2));r.style.setProperty("--o",(c*(1-p/100)).toFixed(2))});
var rvIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");rvIO.unobserve(e.target)}})},{threshold:.18,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".cs .rv").forEach(function(el){rvIO.observe(el)});
/* device mockups: screen wrapper, glare, dynamic island, scroll distance for long screens */
[].forEach.call(document.querySelectorAll(".pf,.tb"),function(d){
 var im=d.querySelector("img.si");
 if(im&&!im.parentNode.classList.contains("sc")){var sc=document.createElement("div");sc.className="sc";im.parentNode.insertBefore(sc,im);sc.appendChild(im)}
 var g=document.createElement("i");g.className="gl";d.appendChild(g);
 if(d.hasAttribute("data-di")){var di=document.createElement("i");di.className="di";d.appendChild(di)}
});
function setDy(){[].forEach.call(document.querySelectorAll(".si.long"),function(im){var sc=im.parentNode;if(!sc.clientHeight)return;im.style.setProperty("--dy",Math.min(0,sc.clientHeight-im.offsetHeight)+"px")})}
[].forEach.call(document.querySelectorAll(".si.long"),function(im){im.addEventListener("load",setDy)});
addEventListener("load",setDy);addEventListener("resize",setDy);
var views=[{el:caseView,key:"xpenso",pre:"x-"},{el:$("#raadView"),key:"raad",pre:"r-"},{el:$("#blazeView"),key:"blaze",pre:"b-"},{el:$("#healthView"),key:"healthlens",pre:"h-"},{el:$("#reelsView"),key:"reelswar",pre:"w-"}];

/* CTA structure: label + arrow circle */
(function(){var A='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
[].forEach.call(document.querySelectorAll(".btn,.pill,.more"),function(el){if(el.querySelector(".ic"))return;var a=el.querySelector(".arr");if(a)a.remove();var t=el.textContent.trim();el.innerHTML='<span class="tx">'+t+'</span><span class="ic" aria-hidden="true">'+A+'</span>'})})();



[].forEach.call(document.querySelectorAll(".aitabs button"),function(bt){bt.addEventListener("click",function(){var g=bt.parentNode;[].forEach.call(g.querySelectorAll("button"),function(x){x.setAttribute("aria-selected",x===bt)});[].forEach.call(document.querySelectorAll(".aipanel"),function(p){p.hidden=p.id!==bt.dataset.tab;if(!p.hidden)p.classList.add("in")})})});
(function(){var v=$("#mvote"),c=$("#mcount"),n=1248,on=false;if(v)v.addEventListener("click",function(){on=!on;v.classList.toggle("on",on);n+=on?1:-1;c.style.transform="translateY(-6px)";c.style.opacity=".3";setTimeout(function(){c.textContent=n.toLocaleString("en-US");c.style.transform="none";c.style.opacity="1"},180)});
var fo=$("#mfollow");if(fo)fo.addEventListener("click",function(){var f=fo.textContent==="Follow";fo.textContent=f?"Following ✓":"Follow";fo.style.background=f?"#2a2a2a":"var(--rg)"});
var t=$("#mtime"),sec=42*3600+20*60+48;if(t)setInterval(function(){sec=Math.max(0,sec-1);var hh=Math.floor(sec/3600),mm=Math.floor(sec%3600/60),ss=sec%60;t.textContent=[hh,mm,ss].map(function(x){return String(x).padStart(2,"0")}).join(":")},1000)})();
[].forEach.call(document.querySelectorAll(".tg"),function(t){function f(){t.classList.toggle("off");t.setAttribute("aria-checked",!t.classList.contains("off"))}t.addEventListener("click",f);t.addEventListener("keydown",function(e){if(e.key===" "||e.key==="Enter"){e.preventDefault();f()}})});
[].forEach.call(document.querySelectorAll(".pipe"),function(p){rvIO.observe(p)});
[].forEach.call(document.querySelectorAll(".flip"),function(f){var ps=f.querySelectorAll(".pf");function sw(){[].forEach.call(ps,function(p){p.classList.toggle("front");p.classList.toggle("back")})}f.addEventListener("click",function(e){if(e.target.closest("a"))return;sw()});f.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();sw()}});if(!rm)setInterval(function(){if(f.offsetParent&&!f.matches(":hover"))sw()},4500)});
[].forEach.call(document.querySelectorAll(".ba"),function(b){var r=b.querySelector("input");r.addEventListener("input",function(){b.style.setProperty("--x",r.value+"%")})});
views.forEach(function(v){v.links=[].slice.call(v.el.querySelectorAll(".cs-links a"));v.secs=v.links.map(function(a){return document.getElementById(a.getAttribute("href").slice(1))});v.prog=v.el.querySelector(".cs-prog")});
function csScroll(){views.forEach(function(v){
 if(v.el.hidden)return;
 var max=document.documentElement.scrollHeight-innerHeight;v.prog.style.width=(max>0?scrollY/max*100:0)+"%";
 var on=-1;v.secs.forEach(function(sc,i){if(sc&&sc.getBoundingClientRect().top<220)on=i});
 v.links.forEach(function(a,i){var was=a.classList.contains("on");a.classList.toggle("on",i===on);if(i===on&&!was){var bar=a.parentNode;bar.scrollTo({left:a.offsetLeft-bar.clientWidth/2+a.clientWidth/2,behavior:rm?"auto":"smooth"})}});
})}
addEventListener("scroll",function(){requestAnimationFrame(csScroll)},{passive:true});
function route(){
 var hh=location.hash.slice(1),onExp=hh==="experience",cur=null;
 views.forEach(function(v){if(hh===v.key||hh.indexOf(v.pre)===0)cur=v});
 homeView.hidden=onExp||!!cur;expView.hidden=!onExp;views.forEach(function(v){v.el.hidden=v!==cur});
 if(cur){navWork.removeAttribute("aria-current");if(hh===cur.key)scrollTo(0,0);else{var ce=document.getElementById(hh);if(ce)ce.scrollIntoView()}setDy();csScroll();req();return}
 if(onExp){navWork.setAttribute("aria-current","page");scrollTo(0,0)}
 else{navWork.removeAttribute("aria-current");if(hh==="top")scrollTo(0,0);else{var el=hh&&document.getElementById(hh);if(el)el.scrollIntoView()}layout()}
 req();
}
addEventListener("hashchange",route);
route();
})();

/* case study clips: load and play only while on screen */
(function(){
 var vs=[].slice.call(document.querySelectorAll("video.si"));if(!vs.length)return;
 var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
  if(e.isIntersecting){if(v.preload!=="auto"){v.preload="auto";v.load()}if(!still){var p=v.play();if(p&&p.catch)p.catch(function(){})}}
  else if(!v.paused)v.pause()})},{threshold:.2});
 vs.forEach(function(v){v.muted=true;v.defaultMuted=true;if(still)v.controls=true;io.observe(v)});
})();

/* Mobile menu */
(function(){
 var btn=document.getElementById("menuBtn"),mm=document.getElementById("mmenu");if(!btn||!mm)return;
 var mq=matchMedia("(max-width:640px)");
 function set(o){mm.classList.toggle("open",o);if(o)mm.removeAttribute("hidden");else mm.setAttribute("hidden","");
  btn.setAttribute("aria-expanded",o);btn.innerHTML=o?"Close<span class=\"mb-x\"> menu</span>":"Menu";document.documentElement.classList.toggle("mm-lock",o);
  var w=document.getElementById("navWork");[].forEach.call(mm.querySelectorAll("a"),function(a){if(a.getAttribute("href")==="#experience"&&w&&w.getAttribute("aria-current"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(o){var f=mm.querySelector("a");if(f)f.focus({preventScroll:true})}}
 btn.addEventListener("click",function(){set(!mm.classList.contains("open"))});
 [].forEach.call(mm.querySelectorAll("a"),function(a){a.addEventListener("click",function(){set(false)})});
 addEventListener("keydown",function(e){if(e.key==="Escape"&&mm.classList.contains("open")){set(false);btn.focus()}});
 (mq.addEventListener?mq.addEventListener.bind(mq,"change"):mq.addListener.bind(mq))(function(e){if(!e.matches)set(false)});
})();
