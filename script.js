(function(){
var R=document.documentElement,$=function(i){return document.getElementById(i)};
$("theme").onclick=function(){var d=R.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");R.setAttribute("data-theme",d==="dark"?"light":"dark")};
/* wave lab */
var cv=$("cv"),cx=cv.getContext("2d"),amp=$("amp"),frq=$("frq"),spd=$("spd"),t=0,W,H,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
function css(v){return getComputedStyle(R).getPropertyValue(v).trim()}
function size(){var r=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0)}
function labels(){$("ampO").textContent=amp.value;$("frqO").textContent=frq.value+" Hz";$("spdO").textContent=spd.value+"×";
$("eq").textContent="y = "+amp.value+" · sin(2π · "+frq.value+" · x + φ)"}
function draw(){
cx.clearRect(0,0,W,H);cx.strokeStyle=css("--grid");cx.lineWidth=1;
for(var x=0;x<=W;x+=W/10){cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,H);cx.stroke()}
for(var y=0;y<=H;y+=H/6){cx.beginPath();cx.moveTo(0,y);cx.lineTo(W,y);cx.stroke()}
cx.strokeStyle=css("--muted");cx.beginPath();cx.moveTo(0,H/2);cx.lineTo(W,H/2);cx.stroke();
var A=amp.value/100*(H/2-14),f=+frq.value;
cx.strokeStyle=css("--wave");cx.lineWidth=3.5;cx.lineJoin="round";cx.beginPath();
for(var i=0;i<=W;i+=2){var yy=H/2-A*Math.sin(2*Math.PI*f*i/W+t);i?cx.lineTo(i,yy):cx.moveTo(i,yy)}
cx.stroke();
var px=W*.5,py=H/2-A*Math.sin(Math.PI*f+t);cx.fillStyle=css("--accent");cx.beginPath();cx.arc(px,py,7,0,7);cx.fill()}
function loop(){if(!still)t+=.03*spd.value;draw();requestAnimationFrame(loop)}
[amp,frq,spd].forEach(function(e){e.addEventListener("input",function(){labels();if(still)draw()})});
addEventListener("resize",function(){size();draw()});size();labels();loop();
/* skills */
var S={build:["Tools I use to turn ideas into working pages and apps.",["HTML & CSS","JavaScript","React","WordPress","Python","Microsoft Office"]],
think:["How I approach problems, from equations to data.",["Physics","Mathematics","Data analysis (growing)","Analytical thinking","Critical thinking","Problem solving"]],
work:["How I show up in a team.",["Fast learner","Time management","Teamwork","Communication","Discipline"]]};
function show(k){$("sd").textContent=S[k][0];$("sc").innerHTML="";S[k][1].forEach(function(s){var l=document.createElement("li");l.textContent=s;$("sc").appendChild(l)})}
var tabs=document.querySelectorAll(".tab");
tabs.forEach(function(b){b.onclick=function(){tabs.forEach(function(x){x.setAttribute("aria-selected",x===b)});show(b.dataset.k)}});show("build");
/* sports */
document.querySelectorAll(".sport").forEach(function(b){b.onclick=function(){b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")}});
/* copy */
$("copy").onclick=function(){var m="alisyednoor60@gmail.com";
(navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(function(){$("cmsg").textContent="Email address copied."},function(){$("cmsg").textContent="Copy didn’t work here. Select the address above instead."})};
/* active nav */
var L=document.querySelectorAll(".links a"),io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)L.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(function(s){io.observe(s)});
})();
