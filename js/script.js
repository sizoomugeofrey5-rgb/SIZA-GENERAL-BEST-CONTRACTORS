var WA="256788832789",WA2="256786859198",lastMsg="";
var SV=[["🏗️","Building Construction","Complete residential, commercial and institutional buildings built right."],["🧱","Structural Works","Foundations, columns, slabs and walling done to approved plans."],["🎨","Finishing Works","Plastering, painting, ceilings and fittings with a clean, lasting finish."],["✨","Terrazzo","Durable, polished terrazzo floors that look excellent for years."],["🔲","Tiles","Floor and wall tiling for homes, shops, offices and more."],["🔧","Renovations","Give an old building new life with repairs and upgrades."],["📋","General Contracting","One reliable contractor managing your project from start to handover."]];
function cards(id,n){document.getElementById(id).innerHTML=SV.slice(0,n).map(function(s){return '<div class="card"><div class="ico">'+s[0]+'</div><h3>'+s[1]+'</h3><p>'+s[2]+'</p></div>'}).join("")}
cards("homeSvc",6);cards("allSvc",7);
document.getElementById("qs").innerHTML=SV.map(function(s){return "<option>"+s[1]+"</option>"}).join("")+"<option>Other</option>";
function openWA(t,n){window.open("https://wa.me/"+(n||WA)+"?text="+encodeURIComponent(t),"_blank")}
document.addEventListener("click",function(e){var a=e.target.closest("[data-wa]");if(a){e.preventDefault();openWA(a.getAttribute("data-wa"))}});
function getUser(){try{return JSON.parse(localStorage.getItem("siza_user")||"null")}catch(e){return null}}
function setUser(u){try{u?localStorage.setItem("siza_user",JSON.stringify(u)):localStorage.removeItem("siza_user")}catch(e){}}
var cur=getUser();
function refresh(){var u=cur;document.getElementById("authLink").textContent=u?"Hi, "+u.name.split(" ")[0]:"Sign In";
document.getElementById("loginBox").style.display=u?"none":"block";document.getElementById("userBox").style.display=u?"block":"none";
if(u){document.getElementById("hi").textContent="Welcome, "+u.name;document.getElementById("hm").textContent="Signed in as "+u.email;
if(!qn.value)qn.value=u.name;if(!qe.value)qe.value=u.email}}
document.getElementById("lf").onsubmit=function(e){e.preventDefault();cur={name:ln.value.trim(),email:le.value.trim()};setUser(cur);refresh();location.hash="quote"};
document.getElementById("out").onclick=function(){cur=null;setUser(null);refresh()};
document.getElementById("qf").onsubmit=function(e){e.preventDefault();
var m="Hello SIZA General Best Builders and Contractors Company 👷\n\nI found your website and would like a quotation.\n\n"+
"👤 Name: "+qn.value+"\n📞 Phone: "+qp.value+"\n"+(qe.value?"✉️ Email: "+qe.value+"\n":"")+(ql.value?"📍 Location: "+ql.value+"\n":"")+
"🏗️ Service: "+qs.value+"\n📐 Building plan: "+qplan.value+"\n"+(qb.value?"💰 Budget: UGX "+qb.value+"\n":"")+(qd.value?"\n📝 Details: "+qd.value+"\n":"")+
"\nPlease get back to me with the next steps and a quote. Thank you!";lastMsg=m;openWA(m);document.getElementById("sent").style.display="block"};
document.getElementById("copy2").onclick=function(){openWA(lastMsg,WA2)};
var V=["home","about","services","projects","quote","contact","login"];
function route(){var h=(location.hash||"#home").slice(1);if(V.indexOf(h)<0)h="home";
document.querySelectorAll("section[data-view]").forEach(function(s){s.classList.toggle("show",s.dataset.view===h)});
document.querySelectorAll(".menu a").forEach(function(a){a.classList.toggle("on",a.dataset.n===h)});window.scrollTo(0,0)}
addEventListener("hashchange",route);refresh();route();