import fs from 'node:fs';
import path from 'node:path';
function generate(projects){
const files={};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const palette=['#ab618e','#9862ba','#b07a50'];
const svg=(w,h,title,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${esc(title)}</title><style>.signal{animation:travel 3s linear infinite;transform-box:view-box;transform-origin:0 0}@keyframes travel{from{transform:translateX(0)}to{transform:translateX(var(--distance))}}@media(prefers-reduced-motion:reduce){.signal{animation:none}.orbit{display:none}}</style>${body}</svg>`;
const text=(x,y,v,size=17,c=palette[0])=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${size}" fill="${c}">${esc(v)}</text>`;
const flow=(nodes,title)=>{const w=640,h=96,xs=nodes.map((_,i)=>65+i*510/(nodes.length-1));let body='';for(let i=0;i<nodes.length;i++){let x=xs[i],c=palette[i%3];if(i<nodes.length-1){const a=x+17,b=xs[i+1]-17;body+=`<path d="M${a} 31H${b}" fill="none" stroke="#ad88a4" stroke-width="1.6" stroke-dasharray="3 5"/><circle class="signal" cx="${a}" cy="31" r="3.4" fill="${c}" style="--distance:${b-a}px;animation-delay:-${i*.7}s"/>`;}body+=`<circle cx="${x}" cy="31" r="13" fill="none" stroke="${c}" stroke-width="2"/><circle cx="${x}" cy="31" r="4" fill="${c}"/>${text(x,70,nodes[i],17,c)}`;}return svg(w,h,title,body);};
const hero=()=>{let body='';const points=[[70,73],[176,31],[180,113],[320,73],[460,31],[460,113],[570,73]];for(const [i,j] of [[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6],[1,2],[4,5]]){const [a,b]=[points[i],points[j]];body+=`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" fill="none" stroke="${palette[(i+j)%3]}" stroke-width="1.5" opacity=".8"/>`;}for(let i=0;i<points.length;i++){const [x,y]=points[i],c=palette[i%3];body+=`<circle cx="${x}" cy="${y}" r="${i===3?21:7}" fill="none" stroke="${c}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${i===3?8:3}" fill="${c}"/>`;}body+=`<circle cx="320" cy="73" r="31" fill="none" stroke="#ab618e" stroke-dasharray="2 6"/><circle class="orbit" r="4" fill="#b07a50"><animateMotion path="M70 73L176 31L320 73L460 113L570 73" dur="5s" repeatCount="indefinite"/></circle><circle class="orbit" r="3" fill="#9862ba"><animateMotion path="M570 73L460 31L320 73L180 113L70 73" dur="6s" repeatCount="indefinite"/></circle>`;return svg(640,144,'Intelligence network',body);};
const assets={'hero':hero(),'systems':flow(['INGEST','PREPARE','MODEL','SERVE','OBSERVE'],'Engineering lifecycle'),'reviewflow':flow(['KAFKA','SPARK','MONGODB','ANALYTICS'],'ReviewFlow'),'retrieval':flow(['QUERY','RETRIEVE','GENERATE','ASSESS'],'YARAGen'),'automl':flow(['DATASET','PREPARE','TRAIN','EVALUATE'],'DataFlow'),'agentic':flow(['PLAN','RETRIEVE','APPROVE','ACT'],'Agentic AI'),'lakehouse':flow(['INGEST','BRONZE','SILVER','GOLD'],'Cloud Lakehouse')};
for(const [name,content] of Object.entries(assets))files[`assets/rose-v2/${name}.svg`]=content;
const pic=(n,alt)=>`<img src="assets/rose-v2/${n}.svg" alt="${esc(alt)}" width="640">`;
const badges=(items)=>items.filter(([,id])=>id).map(([name])=>`<img src="assets/rose-v2/stack/${name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"")}.svg" alt="${esc(name)}" title="${esc(name)}" width="36" height="36">`).join(" &nbsp; ");
files["README.md"]=`<h1 align="center">Aya El Rhorba</h1>

<p align="center"><strong>AI &amp; Data Engineering</strong> · ROSE ATLAS ✦</p>

<p align="center">
${pic("hero","Animated intelligence network")}
</p>

<p align="center"><em>Engineering data. Orchestrating intelligence.</em></p>

<p align="center"><a href="#selected-work">Selected work</a> · <a href="#engineering-toolkit">Toolkit</a> · <a href="#research-frontier">Research</a> · <a href="https://github.com/AYAELRHORBA?tab=repositories">Repositories</a></p>

## A little about my work

I'm an AI & Data Science student exploring the intersection of reliable data systems, applied machine learning and intelligent automation. I enjoy connecting raw data to useful decisions through reproducible pipelines, thoughtful evaluation and practical applications.

## System thinking

${pic("systems","Engineering lifecycle: ingest, prepare, model, serve, observe")}

I approach engineering as a complete lifecycle — from ingestion and data quality to modeling, delivery and feedback.

## Selected work

${projects.slice(0,3).map((pr,i)=>`### ${String(i+1).padStart(2,"0")} / [${pr.name} — ${pr.field}](https://github.com/AYAELRHORBA/${pr.slug})

${pr.summary}

${pic(pr.asset,pr.name+" illustrative architecture: "+pr.nodes.join(" → "))}

${badges(pr.logos)}

**Stack:** ${pr.stack}

*Forked repository · [Upstream](https://github.com/${pr.fork})*`).join("\n\n")}

### More engineering experiments

${projects.slice(3).map(pr=>`#### [${pr.name}](https://github.com/AYAELRHORBA/${pr.slug})

${pr.summary}

${badges(pr.logos)}

**Stack:** ${pr.stack}`).join("\n\n")}

## Engineering toolkit

| Domain | Technologies |
| --- | --- |
| Data engineering | Python · SQL · PySpark · Kafka · Airflow · MongoDB · PostgreSQL |
| Applied AI | scikit-learn · TensorFlow · NLP · Sentence Transformers · FAISS · BM25 |
| Applications | FastAPI · Flask · React · Streamlit · Dash |
| Analytics & operations | pandas · NumPy · Power BI · MLflow · Docker · Git |

## Research frontier

### Agentic AI Workflow Orchestration

Exploring LangGraph, MCP, RAG, human approval and auditability.

${pic("agentic","Target agent workflow: plan, retrieve, approve, act")}

${badges([["LangGraph","langgraph"],["MCP","modelcontextprotocol"],["FastAPI","fastapi"],["PostgreSQL","postgresql"]])}

### Cloud Lakehouse & Data Quality

Exploring AWS S3, PySpark, Airflow and quality gates across Bronze, Silver and Gold layers.

${pic("lakehouse","Target lakehouse flow: ingest, bronze, silver, gold")}

${badges([["AWS S3","amazons3"],["PySpark","apachespark"],["Airflow","apacheairflow"],["Docker","docker"]])}

Both are in development; the diagrams represent target designs, not deployed systems.

## Portfolio telemetry

**${projects.length}** selected repositories · **${projects.filter(x=>x.fork).length}** acknowledged forks · **2** research directions

<sub>Curated portfolio inventory, not account-wide activity statistics.</sub>

---

<p align="center"><strong>✦ Curiosity in every detail. Engineering in every decision. ✦</strong></p>

<p align="center"><sub>Original animated SVGs · transparent graphics · locally hosted technology logos</sub></p>
`;
return files;
}
const root=path.resolve(import.meta.dirname,'..');
const projects=JSON.parse(fs.readFileSync(path.join(root,'data/projects.json'),'utf8'));
const files=generate(projects);
for(const [name,content] of Object.entries(files)){const target=path.join(root,name);if(process.argv.includes('--check')){if(fs.readFileSync(target,'utf8')!==content)throw Error('Stale generated file: '+name);}else{fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,content);}}
console.log('Validated '+Object.keys(files).length+' generated files');
