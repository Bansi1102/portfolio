/* ===== EDIT YOUR CONTENT HERE ===== */
var RESUME_URL = "assets/Bansi_Bhadja_Resume.pdf"; // put your resume PDF at this path in the repo, or change the path
var EMAIL = "bansibhadja62@gmail.com";
var SKILLS = [
 ["Generative AI and NLP", ["LLMs","RAG","LangChain","LoRA / QLoRA","PEFT","Azure OpenAI","Llama 3.1","Mistral","Ollama","Hugging Face","Sentence-Transformers","FAISS","Vanna AI","Text-to-SQL","Prompt Engineering","Medical NER"]],
 ["Machine Learning and MLOps", ["XGBoost","scikit-learn","SHAP","TimeSeriesSplit","Feature Engineering","Evidently","Prometheus","FP-Growth","PyTorch","TensorFlow"]],
 ["Backend and Deployment", ["FastAPI","Flask","Pydantic","REST APIs","JWT","Docker","Gunicorn","systemd","NGINX","Azure VM (Linux)"]],
 ["Programming Languages", ["Python","SQL","JavaScript"]],
 ["Data and Databases", ["SQL Server","SQLAlchemy","pymssql","DuckDB","SQLite","SQLGlot","Elasticsearch","Pandas","NumPy"]],
 ["Privacy, Tools and AI-assisted dev", ["Microsoft Presidio","spaCy NER","PHI de-identification","Git","PaddleOCR","Cursor","Warp","Google Antigravity"]]
];
var PROJECTS = [
 {n:"HealthCoder AI Platform",big:1,role:"Contributor, Panva Technology Solutions",d:"A claims-intelligence platform that helps billing teams code claims correctly, predict payer behavior and resolve denials.",
  f:["Clinical coding RAG, payer behavior ML and NCCI compliance checks","AI claim review and a payer-policy Q&A bot","Three-tier caching: memory, disk and database","FP-Growth mining across 9 pipelines and a medical NER documentation assistant"],t:["FastAPI","XGBoost","FAISS","Azure OpenAI","SQL Server"]},
 {n:"RCM Claim Predict Rules Engine",role:"Builder",d:"A deterministic claim-scrubbing engine that returns a strict pass or fail before a claim is submitted.",
  f:["16+ rule types: NCCI PTP, MUE, add-on codes, modifiers, LCD/NCD, place of service","Under 25 ms per 100-line batch","Audit-trail persistence with SQL Server and SQLite fallback"],t:["FastAPI","SQLAlchemy","Pandas","Docker"]},
 {n:"RCM Copilot",role:"Builder",d:"Ask questions about revenue-cycle data in plain English and get a validated answer with chart specs.",
  f:["8-stage Text-to-SQL pipeline with SQLGlot validation (read-only, table allowlist, 5,000-row cap)","Separate database and FAISS index per tenant","Fallbacks for LLM rate limits and malformed JSON"],t:["Flask","Vanna AI","Azure OpenAI","FAISS","DuckDB"]},
 {n:"EOB to EDI 835 Pipeline",role:"Builder",d:"Converts scanned explanation-of-benefits documents into X12 835 files.",
  f:["OCR, payer-specific parsers and balance reconciliation","Human-review queue for low-confidence extractions"],t:["PaddleOCR","Azure Document Intelligence","Qwen2.5-VL"]}
];
var TIMELINE = [
 {t:"Software Engineer (AI/ML)",o:"Panva Technology Solutions Pvt. Ltd., Vadodara",w:"June 2024 to present",l:["Built tenant-isolated XGBoost models (R² about 0.96 to 0.98) with SHAP and time-based validation","Built daily retraining MLOps with drift alerts, versioned artifacts and one-step rollback","Fine-tuned two Llama 3.1 models with LoRA/QLoRA on about 50k examples (about 97% NCCI validation accuracy)","Moved legacy Flask APIs to FastAPI without breaking existing clients","Protected PHI with Presidio and spaCy redaction before any LLM call"]},
 {t:"Software Engineering Intern",o:"Larsen & Toubro (L&T), Vadodara",w:"3 months",l:["Built internal tools in ASP.NET, C# and JavaScript, including a file-weight to Excel utility","Developed “Insightly”, a data-insights tool using Microsoft Azure AI"]},
 {t:"Software Engineering Intern",o:"Sparsh Technology, Vadodara",w:"1 month",l:["Completed a C# mini-project applying object-oriented programming"]},
 {t:"B.Tech, Computer Science and Engineering",o:"Parul University, Vadodara",w:"Aug 2021 to Apr 2024",l:["CGPA: 8.16 / 10"]},
 {t:"Diploma, Computer Science and Engineering",o:"The Maharaja Sayajirao University of Baroda",w:"Aug 2018 to May 2021",l:["CGPA: 7.70 / 10"]}
];
var HL = [
 ["276s to 4.2s","Pattern-analytics API response time, cold"],["~97%","NCCI validation accuracy after fine-tuning"],["R² 0.96 to 0.98","Payment prediction models, by dataset"],["< 25 ms","Per 100-line claim batch in the rules engine"],
 ["Introduction to IoT","NPTEL, IIT Kharagpur"],["Cyber Security","Google (Coursera)"]
];
/* ===== RENDER ===== */
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
$("#skgrid").innerHTML=SKILLS.map(function(g){return '<div class="gl skc rv"><h3>'+esc(g[0])+'</h3><div class="tags">'+g[1].map(function(x){return '<span class="tag">'+esc(x)+'</span>'}).join("")+'</div></div>'}).join("");
$("#feat").innerHTML=PROJECTS.map(function(p){return '<article class="gl pc rv'+(p.big?' big':'')+'"><h3>'+esc(p.n)+'</h3><div class="meta">Role: '+esc(p.role)+'</div><p>'+esc(p.d)+'</p><ul>'+p.f.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul><div class="tags">'+p.t.map(function(x){return '<span class="tag">'+esc(x)+'</span>'}).join("")+'</div><div class="row"><a class="btn s" href="https://github.com/Bansi1102" target="_blank" rel="noopener">GitHub profile</a><span class="pill">Live demo and source are private (client work)</span></div></article>'}).join("");
$("#tl").innerHTML=TIMELINE.map(function(e){return '<div class="gl ti rv"><h3>'+esc(e.t)+'</h3><div class="w">'+esc(e.o)+' · '+esc(e.w)+'</div><ul>'+e.l.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div>'}).join("");
$("#hl").innerHTML=HL.map(function(h){return '<div class="gl hc rv"><b>'+esc(h[0])+'</b><span>'+esc(h[1])+'</span></div>'}).join("");

/* resume buttons: download RESUME_URL if set, otherwise a pre-filled email request */
document.querySelectorAll("[data-resume]").forEach(function(a){
 if(RESUME_URL){a.href=RESUME_URL;a.setAttribute("download","Bansi_Bhadja_Resume.pdf")}
 else{a.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Resume request")}
});
/* contact form -> mailto */
$("#cf").addEventListener("submit",function(e){e.preventDefault();var f=e.target;
 location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent(f.s.value)+"&body="+encodeURIComponent(f.m.value+"\n\n"+f.n.value+" ("+f.e.value+")");
 $("#cn").textContent="Your email app should open now. If it doesn’t, write to "+EMAIL+"."});
/* nav */
var mb=$("#menu"),lk=$("#links");
mb.onclick=function(){var o=lk.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
lk.addEventListener("click",function(e){if(e.target.tagName==="A"){lk.classList.remove("open");mb.setAttribute("aria-expanded","false")}});
var secs=["home","about","skills","projects","experience","contact"];
var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){document.querySelectorAll(".links a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});
secs.forEach(function(id){so.observe(document.getElementById(id))});
/* reveal + counters */
var ro=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");ro.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el){ro.observe(el)});
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var co=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);var el=x.target,n=+el.dataset.n,s=el.dataset.s,t0=null;
 if(reduce){el.textContent=n+s;return}
 (function step(t){t0=t0||t;var p=Math.min((t-t0)/1100,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(step)})(performance.now())})});
document.querySelectorAll("[data-n]").forEach(function(el){co.observe(el)});
/* 3D tilt on project cards (desktop pointer only) */
if(matchMedia("(hover:hover)").matches&&!reduce){document.querySelectorAll(".pc").forEach(function(c){
 c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="rotateY("+(x*7)+"deg) rotateX("+(-y*7)+"deg) translateZ(6px)"});
 c.addEventListener("pointerleave",function(){c.style.transform=""})})}
/* hero 3D: one interactive object, paused when off-screen */
(function(){var host=$("#stage");
 try{
  var R=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});
  R.setPixelRatio(Math.min(devicePixelRatio,1.75));host.appendChild(R.domElement);
  var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,100);C.position.z=7;
  var core=new THREE.Mesh(new THREE.TorusKnotGeometry(1.35,.42,160,24),new THREE.MeshStandardMaterial({color:0xff7eb6,metalness:.45,roughness:.3,emissive:0x6e1a4a}));
  var wire=new THREE.Mesh(new THREE.IcosahedronGeometry(2.5,1),new THREE.MeshBasicMaterial({color:0xb18cff,wireframe:true,transparent:true,opacity:.35}));
  var g=new THREE.Group();g.add(core,wire);S.add(g);
  S.add(new THREE.AmbientLight(0xffffff,.6));var L=new THREE.PointLight(0xb18cff,2.2,30);L.position.set(4,4,6);S.add(L);
  var pn=240,pp=new Float32Array(pn*3);for(var i=0;i<pn*3;i++)pp[i]=(Math.random()-.5)*14;
  var pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pp,3));
  var pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffc2de,size:.035,transparent:true,opacity:.7}));S.add(pts);
  var mx=0,my=0,vis=true,raf,spin=0;
  function size(){var w=host.clientWidth,h=host.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
  size();addEventListener("resize",size);
  host.addEventListener("pointermove",function(e){var r=host.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5});
  function frame(t){raf=0;if(!vis)return;t*=.001;
   spin+=.004;g.rotation.y=spin+mx*1.2;g.rotation.x+=((my*.8)-g.rotation.x)*.05;g.position.y=Math.sin(t)*.12;
   wire.rotation.z=t*.12;pts.rotation.y=t*.03;R.render(S,C);if(!reduce)raf=requestAnimationFrame(frame)}
  new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame)}).observe(host);
  raf=requestAnimationFrame(frame);
 }catch(err){$("#fb").style.display="grid"}
})();
