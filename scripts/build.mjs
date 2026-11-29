import fs from 'node:fs';
import path from 'node:path';
function generate(projects){
const files={};
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const colors=["#b65a92","#9561c2","#a7704d"];
const text=(x,y,v,sz=16,cl="ink",anchor="middle",weight=600)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${weight>=600?"Georgia, serif":"Verdana, sans-serif"}" font-size="${sz}" font-weight="${weight}" class="${cl}">${esc(v)}</text>`;
const svg=(w,h,title,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(title)}</title><defs><linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#bc6a9d"/><stop offset=".5" stop-color="#9d73d1"/><stop offset="1" stop-color="#c48d6a"/></linearGradient><radialGradient id="glow"><stop stop-color="#d788b8" stop-opacity=".28"/><stop offset="1" stop-color="#d788b8" stop-opacity="0"/></radialGradient></defs><style>.ink{fill:#875079}.muted{fill:#856b89}.rose{fill:#b05288}.lilac{fill:#8955b6}.gold{fill:#97613c}.pulse{animation:breath 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.dash{animation:dash 14s linear infinite}@keyframes breath{50%{opacity:.4;transform:scale(1.13)}}@keyframes dash{to{stroke-dashoffset:-96}}@media(prefers-color-scheme:dark){.ink{fill:#efc5e4}.muted{fill:#c5a9d2}.rose{fill:#f19acb}.lilac{fill:#c8a7fb}.gold{fill:#edbc99}}@media(prefers-reduced-motion:reduce){.moving{display:none}.pulse,.dash{animation:none}}</style>${body}</svg>`;
const path=(d,c="#b47da6",width=1.5,extra="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const spark=(x,y,r=5,c="#c18a68")=>`<path d="M${x} ${y-r}Q${x+1} ${y-1} ${x+r} ${y}Q${x+1} ${y+1} ${x} ${y+r}Q${x-1} ${y+1} ${x-r} ${y}Q${x-1} ${y-1} ${x} ${y-r}Z" fill="${c}"/>`;
const packet=(d,c="#d779ab",delay=0,dur=4)=>`<circle class="moving" r="3.5" fill="${c}"><animateMotion path="${d}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle>`;
const glyph=(kind,x,y,c)=>{const shapes={
stream:'M-20 -16H-9L0 -5L10 -16H20M-20 0H-9L0 11L10 0H20M-20 16H-9M10 16H20',
compute:'M-3 -23L-18 3H-2L-7 23L20 -7H5L10 -23Z',
db:'M-22 -14C-22 -25 22 -25 22 -14V16C22 27 -22 27 -22 16ZM-22 -14C-22 -3 22 -3 22 -14M-22 1C-22 12 22 12 22 1',
chart:'M-22 22V-20M-22 22H23M-13 13V4M-3 13V-5M7 13V-13M17 13V-22',
doc:'M-17 -23H7L19 -11V22H-17ZM7 -23V-11H19M-9 -3H11M-9 5H11M-9 13H6',
search:'M11 11L23 23M-1 -18A15 15 0 1 0 -1 12A15 15 0 1 0 -1 -18',
brain:'M0 -22C-11 -29 -23 -17 -20 -7C-31 0 -23 17 -12 16C-9 26 -2 22 0 18C2 22 9 26 12 16C23 17 31 0 20 -7C23 -17 11 -29 0 -22ZM0 -22V18M-13 -7L0 -1L13 -7M-12 9L0 3L12 9',
check:'M-22 0L-8 15L23 -18',
model:'M-20 -16L0 0L20 -16M-20 16L0 0L20 16M0 0V-22M0 0V22',
water:'M-24 3Q-12 -10 0 3T24 3M-24 14Q-12 1 0 14T24 14M-24 -8Q-12 -21 0 -8T24 -8',
shield:'M0 -23L21 -14V1Q21 16 0 25Q-21 16 -21 1V-14ZM-9 0L-2 8L12 -8',
layers:'M-24 -11L0 -24L24 -11L0 2ZM-24 0L0 13L24 0M-24 11L0 24L24 11',
cloud:'M-23 9C-35 -6 -18 -20 -7 -12C-1 -27 22 -20 21 -6C35 -4 31 14 17 14H-20',
sliders:'M-22 -14H22M-22 0H22M-22 14H22M-10 -20V-8M9 -6V6M-3 8V20',
network:'M-20 -14L0 0L20 -14M-20 14L0 0L20 14M0 -22V22',
};return `<g transform="translate(${x} ${y})">${path(shapes[kind]||shapes.network,c,2.4)}</g>`;};
const node=(x,y,kind,label,sub,c)=>`<circle cx="${x}" cy="${y}" r="35" fill="none" stroke="${c}" stroke-opacity=".28" stroke-dasharray="2 6"/><circle cx="${x}" cy="${y}" r="29" fill="none" stroke="${c}" stroke-opacity=".13"/>${glyph(kind,x,y,c)}${spark(x+26,y-29,4,c)}${text(x,y+55,label,17)}${sub?text(x,y+73,sub,12,"muted","middle",400):""}`;
const connection=(d,i=0)=>path(d,"url(#ribbon)",1.8,'class="dash" stroke-dasharray="3 7" opacity=".85"')+packet(d,colors[i%3],-i*.8,4.5+i*.45);
const hero=()=>{let b=`<circle cx="380" cy="105" r="94" fill="url(#glow)"/>`;for(let i=0;i<6;i++){const a=i*Math.PI/3,rot=i*30;const x=380+83*Math.cos(a),y=105+52*Math.sin(a);b+=`<ellipse cx="380" cy="105" rx="86" ry="30" transform="rotate(${rot} 380 105)" fill="none" stroke="url(#ribbon)" stroke-width="1.25" opacity=".58"/><circle cx="${x}" cy="${y}" r="4" fill="${colors[i%3]}"/>`;}
for(let i=0;i<5;i++){const y=56+i*25;const a=`M22 ${y} C137 ${y-50} 240 ${y+50} 330 105`,d=`M430 105 C520 ${y-48} 630 ${y+48} 738 ${y}`;b+=path(a,colors[i%3],1.2,'opacity=".52"')+path(d,colors[(i+1)%3],1.2,'opacity=".52"')+packet(a,colors[i%3],-i*.5,4+i*.6)+packet(d,colors[(i+1)%3],-i*.6,4.5+i*.5);b+=`<circle cx="22" cy="${y}" r="2.7" fill="${colors[i%3]}"/><circle cx="738" cy="${y}" r="2.7" fill="${colors[(i+1)%3]}"/>`;}
b+=`<circle class="pulse" cx="380" cy="105" r="44" fill="none" stroke="#b65a92" stroke-width="1.5" stroke-dasharray="2 5"/><circle cx="380" cy="105" r="31" fill="none" stroke="#9561c2" stroke-width="1.4"/>${glyph("brain",380,105,"#b65a92")}`;[[103,22],[253,29],[512,25],[664,35],[144,187],[608,186],[380,8]].forEach(([x,y],i)=>b+=spark(x,y,i%2?4:7,colors[i%3]));b+=text(103,221,"DATA SYSTEMS",13,"rose")+text(380,221,"INTELLIGENCE",14,"lilac")+text(656,221,"ENGINEERING",13,"gold");return svg(760,240,"Animated data signals converging into intelligent systems",b);};
const linear=(spec,title)=>{let b="";const xs=spec.map((_,i)=>75+i*610/(spec.length-1));for(let i=0;i<spec.length-1;i++){let a=xs[i]+39,z=xs[i+1]-39;const d=`M${a} 65 C${a+30} 38 ${z-30} 92 ${z} 65`;b+=connection(d,i);}spec.forEach((a,i)=>b+=node(xs[i],65,...a,colors[i%3]));return svg(760,150,title,b);};
const review=()=>{let b=connection("M112 80C168 80 173 53 230 53",0)+connection("M306 53C359 53 375 80 424 80",1)+connection("M500 80C560 80 575 53 635 53",2);b+=connection("M268 92C268 157 500 157 673 92",1);b+=node(75,80,"stream","Kafka","Event stream",colors[0])+node(268,53,"compute","Spark","NLP inference",colors[1])+node(462,80,"db","MongoDB","Storage",colors[2])+node(673,53,"chart","Analytics","Insights",colors[0]);b+=text(465,167,"ORCHESTRATION  ·  MODEL MONITORING",12,"muted");return svg(760,183,"Streaming data processing architecture",b);};
const retrieval=()=>{let b=connection("M110 85C165 85 162 43 220 43",0)+connection("M110 85C165 85 162 124 220 124",1)+connection("M290 43C350 43 347 85 395 85",2)+connection("M290 124C350 124 347 85 395 85",1)+connection("M465 85H645",0);b+=node(75,85,"doc","Query","",colors[0]);b+=glyph("search",255,43,colors[1])+text(255,78,"Semantic",15,"lilac");b+=glyph("search",255,124,colors[2])+text(255,159,"Lexical",15,"gold");b+=node(430,85,"brain","LLM","",colors[1])+node(680,85,"check","Assessment","",colors[0]);b+=text(546,71,"context",11,"muted");return svg(760,174,"Hybrid retrieval and generation architecture",b);};
const automl=()=>{let b=connection("M110 65H226",0)+connection("M300 65C350 65 346 39 395 39",1)+connection("M300 65C350 65 346 103 395 103",2)+connection("M465 39C535 39 538 65 645 65",1)+connection("M465 103C535 103 538 65 645 65",0);b+=node(75,65,"db","Dataset","",colors[0])+node(263,65,"sliders","Prepare","",colors[1])+glyph("model",430,39,colors[2])+text(430,68,"Train",14,"gold")+glyph("chart",430,103,colors[0])+text(430,134,"Compare",14,"rose")+node(680,65,"check","Evaluate","",colors[1]);return svg(760,150,"No-code machine learning workflow",b);};
const separator=()=>{let b=path("M40 10C190 10 290 10 350 10","url(#ribbon)",1.1,'opacity=".6"')+path("M410 10H720","url(#ribbon)",1.1,'opacity=".6"')+spark(380,10,7,colors[0])+spark(366,10,3,colors[1])+spark(394,10,3,colors[2]);return svg(760,20,"Decorative separator",b);};
const wordmark=()=>svg(620,76,"AYA EL RHORBA",`<style>.name{fill:#a26591}@media(prefers-color-scheme:dark){.name{fill:#f0c4df}}</style><text x="310" y="52" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="43" font-weight="700" letter-spacing="2.4" class="name">AYA EL RHORBA</text>`);
const assets={"name-editorial":wordmark(),"hero-refined":hero(),systems:linear([["db","Ingest","Sources"],["sliders","Prepare","Quality"],["brain","Model","Intelligence"],["cloud","Serve","Applications"],["chart","Observe","Feedback"]],"Engineering lifecycle"),reviewflow:review(),retrieval:retrieval(),automl:automl(),idriss:linear([["water","Reservoir","Observations"],["model","Forecast","ML / DL"],["chart","Explore","Scenarios"]],"Reservoir forecasting"),clv:linear([["db","Customer data",""],["model","Predict",""],["chart","Quantify risk",""]],"Customer lifetime value"),iot:linear([["network","IoT events",""],["model","Classify",""],["shield","Monitor",""]],"Industrial monitoring"),agentic:linear([["doc","Plan",""],["search","Retrieve",""],["check","Approve",""],["compute","Act",""]],"Target agentic workflow"),lakehouse:linear([["cloud","Ingest",""],["layers","Bronze",""],["layers","Silver",""],["layers","Gold",""]],"Target lakehouse workflow"),divider:separator()};
for(const [name,content] of Object.entries(assets))files[`assets/rose-v3/${name}.svg`]=content;
const pic=(n,alt,width=760)=>`<img src="assets/rose-v3/${n}.svg" alt="${esc(alt)}" width="${width}">`;
const badges=items=>items.filter(([,id])=>id).map(([name])=>`<img src="assets/rose-v2/stack/${name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"")}.svg" alt="${esc(name)}" title="${esc(name)}" width="42" height="42">`).join(" &nbsp; ");
const secondary=["idriss","clv","iot"];
files["README.md"]=`<div align="center">

<h1>${pic("name-editorial","AYA EL RHORBA",510)}</h1>
<p><strong>AI &amp; Data Engineering</strong> &nbsp; ✦ &nbsp; ROSE ATLAS</p>

${pic("hero-refined","Animated rose and lavender intelligence network")}

<p><em>Engineering data. Orchestrating intelligence.</em></p>

<a href="#selected-work">Selected work</a> &nbsp; · &nbsp; <a href="#engineering-toolkit">Toolkit</a> &nbsp; · &nbsp; <a href="#research-frontier">Research</a> &nbsp; · &nbsp; <a href="https://github.com/AYAELRHORBA?tab=repositories">Repositories</a>

</div>

## ✦ About my work

I'm an AI & Data Science student exploring the intersection of reliable data systems, applied machine learning and intelligent automation. I enjoy connecting raw data to useful decisions through reproducible pipelines, thoughtful evaluation and practical applications.

**From data to decisions**

${pic("systems","Ingest, prepare, model, serve and observe")}

## Selected work

${projects.slice(0,3).map((pr,i)=>`### ${String(i+1).padStart(2,"0")} / [${pr.name}](https://github.com/AYAELRHORBA/${pr.slug})\n**${pr.field}**\n\n${pr.summary}\n\n${pic(pr.asset,pr.name+" conceptual system architecture")}\n\n${badges(pr.logos)}\n\n<sub>${pr.stack} · <a href="https://github.com/${pr.fork}">Project source</a></sub>`).join("\n\n"+pic("divider","",760)+"\n\n")}

## More engineering experiments

${projects.slice(3).map((pr,i)=>`### [${pr.name}](https://github.com/AYAELRHORBA/${pr.slug})\n\n${pr.summary}\n\n${pic(secondary[i],pr.name+" conceptual workflow",600)}\n\n${badges(pr.logos)}\n\n<sub>${pr.stack}</sub>`).join("\n\n")}

## Engineering toolkit

**Data systems** &nbsp; · &nbsp; Python, SQL, PySpark, Kafka, Airflow, MongoDB, PostgreSQL

**Intelligent systems** &nbsp; · &nbsp; scikit-learn, TensorFlow, NLP, Sentence Transformers, FAISS, BM25

**Engineering & delivery** &nbsp; · &nbsp; FastAPI, Flask, React, Docker, MLflow, Git

**Analytics & applications** &nbsp; · &nbsp; pandas, NumPy, Power BI, Streamlit, Dash

## Research frontier

### Agentic AI Workflow Orchestration

Exploring LangGraph, MCP, RAG, human approval and auditability.

${pic("agentic","Target workflow: plan, retrieve, approve, act")}

${badges([["LangGraph","langgraph"],["MCP","modelcontextprotocol"],["FastAPI","fastapi"],["PostgreSQL","postgresql"]])}

### Cloud Lakehouse & Data Quality

Exploring AWS S3, PySpark, Airflow and quality gates across Bronze, Silver and Gold layers.

${pic("lakehouse","Target lakehouse architecture")}

${badges([["AWS S3","amazons3"],["PySpark","apachespark"],["Airflow","apacheairflow"],["Docker","docker"]])}

<sub>Both research directions are in development. All diagrams are conceptual illustrations.</sub>

${pic("divider","",760)}

<div align="center">

<strong>✦ Curiosity in every detail. Engineering in every decision. ✦</strong>

<sub>Designed with code · ${projects.length} selected projects · 2 research directions</sub>

</div>
`;
const typeAsset=(id,label,kind="section",center=false)=>{
const title=kind==="section",sub=kind==="sub",italic=kind==="tagline";
const size=title?28:sub?17:italic?19:23;
const width=Math.min(740,Math.max(100,Math.ceil(label.length*size*.72+(title?44:18))));
const height=title?43:sub?27:italic?32:35;
const mark=title?spark(9,20,5,"#b65a92"):"";
const x=center?width/2:title?24:3,anchor=center?"middle":"start";
files["assets/rose-v3/type-"+id+".svg"]=svg(width,height,label,`<style>.display{fill:#98628c}@media(prefers-color-scheme:dark){.display{fill:#edc2e1}}</style>${mark}<text x="${x}" y="${title?30:sub?19:italic?23:26}" text-anchor="${anchor}" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" font-weight="${italic?400:700}" font-style="${italic?"italic":"normal"}" class="display">${esc(label)}</text>`);
return `<img src="assets/rose-v3/type-${id}.svg" alt="${esc(label)}" width="${width}" height="${height}">`;
};
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
let md=files["README.md"];
md=md.replace(/^## (.+)$/gm,(_,title)=>{const label=title.replace(/^✦\s*/,""),id=slug(label);return `<a name="${id}"></a>\n\n<h2>${typeAsset(id,label)}</h2>`;});
md=md.replace(/^### (.*?)\[([^\]]+)\]\((https:\/\/github\.com\/[^)]+)\)$/gm,(_,prefix,name,url)=>`<h3><a href="${esc(url)}">${typeAsset("project-"+slug(name),(prefix+name).trim(),"project")}</a></h3>`);
md=md.replace(/^### (.+)$/gm,(_,label)=>`<h3>${typeAsset("project-"+slug(label),label,"project")}</h3>`);
md=md.replace("<p><strong>AI &amp; Data Engineering</strong> &nbsp; ✦ &nbsp; ROSE ATLAS</p>",`<p>${typeAsset("subtitle","AI & Data Engineering  ·  ROSE ATLAS","sub",true)}</p>`);
md=md.replace("<p><em>Engineering data. Orchestrating intelligence.</em></p>",`<p>${typeAsset("tagline","Engineering data. Orchestrating intelligence.","tagline",true)}</p>`);
files["README.md"]=md;

return files;
}
const root=path.resolve(import.meta.dirname,'..');
const projects=JSON.parse(fs.readFileSync(path.join(root,'data/projects.json'),'utf8'));
const files=generate(projects);
for(const [name,content] of Object.entries(files)){const target=path.join(root,name);if(process.argv.includes('--check')){if(fs.readFileSync(target,'utf8')!==content)throw Error('Stale generated file: '+name);}else{fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,content);}}
console.log('Validated '+Object.keys(files).length+' generated files');
