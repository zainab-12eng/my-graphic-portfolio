var lb=document.getElementById("lb"),lbi=document.getElementById("lbi"),lbc=document.getElementById("lbc"),list=[],cur=0;
function show(i){cur=(i+list.length)%list.length;var s=list[cur],im=s.querySelector("img"),h=s.closest(".proj,.bfig"),c=h&&h.querySelector("h3,figcaption");lbi.src=im.src;lbi.alt=im.alt;lbc.textContent=(c?c.textContent:"")+"  ("+(cur+1)+" / "+list.length+")";lb.classList.add("on")}
document.querySelectorAll("[data-lb] .slot").forEach(function(b){b.addEventListener("click",function(){var root=b.closest("[data-lb]");list=Array.prototype.filter.call(root.querySelectorAll(".slot"),function(x){return !x.closest(".hide")});show(list.indexOf(b))})});
function close(){lb.classList.remove("on")}
document.getElementById("lbx").onclick=close;document.getElementById("lbp").onclick=function(){show(cur-1)};document.getElementById("lbnx").onclick=function(){show(cur+1)};
lb.addEventListener("click",function(e){if(e.target===lb)close()});
document.addEventListener("keydown",function(e){if(!lb.classList.contains("on"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
var fb=document.querySelectorAll(".fb button"),cards=document.querySelectorAll("#grid .proj");
fb.forEach(function(btn){btn.addEventListener("click",function(){fb.forEach(function(x){x.setAttribute("aria-pressed",x===btn)});cards.forEach(function(c){c.classList.toggle("hide",btn.dataset.f!=="all"&&c.dataset.cat!==btn.dataset.f)})})});
var pg=document.querySelectorAll("#viewer .pg"),pi=0,bc=document.getElementById("bc");
function pgo(n){pg[pi].classList.remove("on");pi=(n+pg.length)%pg.length;pg[pi].classList.add("on");bc.textContent=(pi+1)+" / "+pg.length}
document.getElementById("bp").onclick=function(){pgo(pi-1)};document.getElementById("bn").onclick=function(){pgo(pi+1)};
