'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const github = 'https://github.com/lavanyahd';

const projects = [
  {name:'ScholarLens', category:'ai software cloud', type:'Cloud deployment · Generative AI', key:'scholar', short:'Cloud-deployed, multilingual research assistant.', stack:['React','FastAPI','ChromaDB','Gemini'], description:'Developed an end-to-end React and FastAPI research assistant with REST API integrations, Sentence Transformers embeddings, ChromaDB vector retrieval and the Gemini LLM API. Deployed the frontend to Vercel and backend to Hugging Face Spaces; supports PDF question answering, structured summaries and source-page references.', approach:['PDF ingestion','Vector retrieval','Source-grounded answers','Frontend / backend hosting'], highlights:[['Vercel','Frontend'],['Hugging Face Spaces','Backend']]},
  {name:'CareFlow-MCP', category:'ai software', type:'Applied AI · Healthcare', key:'care', short:'Predictive referral triage & clinician review.', stack:['React','FastAPI','MCP','scikit-learn'], description:'Built a modular NHS-style decision-support prototype using React, FastAPI, SQLite, SQLAlchemy and scikit-learn for referral triage and missed-appointment risk. Integrated MCP, mock FHIR records, clinician review, audit logs, PDF reporting and RAG assistance. Uses synthetic data with human oversight; research prototype, not a clinically deployed system.', approach:['Predictive triage','Missed-appointment risk','MCP / mock FHIR','Human review & audit logs'], highlights:[['0.742','Macro-F1'],['90.5%','Emergency recall']], metricNote:'Logistic regression evaluated on synthetic referral data.'},
  {name:'PM2.5 Forecasting', category:'ai research', type:'MSc · Dissertation', key:'pm', short:'Multimodal air-quality forecasting & mapping.', stack:['Gated CNN','Transformer','U-Net'], description:'Researching multimodal forecasting and high-resolution downscaling under missing-data scenarios using gated CNN encoding, a spatio-temporal Transformer and U-Net decoding with missing-modality dropout.', approach:['Gated spatial encoding','Spatio-temporal modelling','Missing-modality dropout','High-resolution downscaling']},
  {name:'Vision-language Prompt Tuning', category:'ai research', type:'Computer vision · Research', key:'clip', short:'Evaluating CLIP prompts for zero-shot classification.', stack:['CLIP','Zero-shot learning'], description:'Evaluated handcrafted, LLM-generated and learnable CLIP prompts for zero-shot image classification and generalisation.', approach:['Handcrafted prompts','LLM-generated prompts','Learnable prompts','Model evaluation']},
  {name:'Vehicle Re-identification', category:'ai research', type:'Computer vision · Research', key:'vehicle', short:'Cross-camera vehicle matching and evaluation.', stack:['MobileNetV3','ResNet18','VGG16'], description:'Developed cross-camera vehicle matching using MobileNetV3, ResNet18 and VGG16. Assessed retrieval performance using Rank-1 accuracy and mean Average Precision (mAP).', approach:['Deep feature extraction','Cross-camera matching','Rank-1 accuracy','mAP']},
  {name:'Vrithanth', category:'software', type:'Full-stack · Internship', key:'fir', short:'Digital FIR case management & reporting.', stack:['React','Flask / FastAPI','MySQL','Selenium'], description:'Developed a full-stack FIR management system at iSpirit, with real-time case entry, information retrieval and automated reporting. Optimised REST APIs and implemented Selenium automated tests for reliable, maintainable delivery.', approach:['Case data entry','REST APIs','Automated reports','Selenium tests']}
];
const visuals = {
  care:'<div class="ui-side"><b>CareFlow</b><i></i><i></i><i></i><i></i></div><div class="ui-main"><div class="ui-top">Referral triage <span class="ui-pill">Review</span></div><div class="mini-stats"><div><b>!</b>Urgent</div><div><b>◉</b>Routine</div><div><b>✓</b>Review</div></div><div class="mini-table"><div><i></i><span class="urgent">Urgent</span></div><div><i></i><span>Routine</span></div><div><i></i><span>Review</span></div></div></div>',
  scholar:'<div class="pdf"><b>Research PDF</b><i></i><i></i><i></i><i></i><i></i></div><div class="chat"><span>Summarise this paper.</span><span>Key findings from the document…</span><span class="source">↗ Source references</span></div>',
  pm:'<div class="heatmap"></div><div class="model-steps"><span>CNN</span><i>↓</i><span>Transformer</span><i>↓</i><span>U-Net</span></div>',
  clip:'<div class="image-set"><div class="image-tile">◈</div><div class="image-tile">◉</div><div class="image-tile">▲</div><div class="image-tile">✳</div></div><div class="prompts"><b>Text prompts</b><span>Handcrafted</span><span>LLM-generated</span><span>Learnable</span></div>',
  vehicle:'<div class="vehicle-view"><span>Camera A</span></div><span class="vehicle-arrow">↔</span><div class="vehicle-view"><span>Camera B</span></div>',
  fir:'<div class="ui-side"><b>FIR</b><i></i><i></i><i></i><i></i></div><div class="fir-form"><span>Case details</span><i></i><span>Incident category</span><i></i><span class="submit">Generate report</span></div>'
};
const captions = {care:'Referral dashboard concept',scholar:'Document Q&A concept',pm:'Forecasting architecture concept',clip:'Prompt comparison concept',vehicle:'Camera matching concept',fir:'Case management concept'};
function makePreview(project) {
  return '<div class="preview '+project.key+'" aria-hidden="true"><div class="project-window"><div class="window-bar"><i></i><i></i><i></i><span>'+captions[project.key]+'</span></div><div class="visual-body">'+visuals[project.key]+'</div></div></div>';
}
function paintHeatmaps(root=document) {
  $$('.heatmap',root).forEach(map=>{
    if(map.children.length) return;
    for(let y=0;y<11;y++)for(let x=0;x<16;x++){
      const c=document.createElement('i');
      c.className='heat-cell';
      const f=(Math.sin(x*.66+y*.49)+Math.cos(y*.85-x*.19)+Math.sin(x*.43-y*.75))/3;
      const hue=225-(f+1)*81;
      c.style.setProperty('--cell','hsl('+hue+' 70% '+(31+(f+1)*18)+'%)');
      map.append(c);
    }
  });
}
const grid = $('#projects'), dialog = $('#detail');
const tags = items => '<div class="tags">'+items.map(t=>'<span>'+t+'</span>').join('')+'</div>';
const highlights = (p, detailed=false) => p.highlights ? '<div class="project-highlights">'+p.highlights.map(([value,label])=>'<div><b>'+value+'</b><span>'+label+'</span></div>').join('')+'</div>'+(p.metricNote?'<p class="metric-context">'+(detailed?p.metricNote:'Synthetic-data evaluation')+'</p>':'') : '';
projects.forEach(p=>{
  const card=document.createElement('article');
  card.className='project';
  card.dataset.category=p.category;
  card.innerHTML=makePreview(p)+'<div class="project-info"><span class="project-category">'+p.type+'</span><div class="project-title"><h3>'+p.name+'</h3><button class="project-open" aria-label="Details for '+p.name+'">↗</button></div><p>'+p.short+'</p>'+highlights(p)+tags(p.stack)+'</div>';
  $('.project-open',card).addEventListener('click',()=>{
    $('#detailContent').innerHTML='<div class="dialog-content"><p class="kicker"><span></span>'+p.type+'</p><h2 id="detailTitle">'+p.name+'</h2>'+makePreview(p)+'<p class="preview-note">Illustrative project interface — not an actual screenshot or live system.</p><p>'+p.description+'</p>'+highlights(p,true)+'<h3>Engineering focus</h3>'+tags(p.approach)+'<h3>Technology stack</h3>'+tags(p.stack)+'<p><a class="text-link" href="'+github+'" target="_blank" rel="noopener">Explore my GitHub ↗</a></p></div>';
    paintHeatmaps($('#detailContent'));
    dialog.showModal();
  });
  grid.append(card);
});
paintHeatmaps();
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  $$('[data-filter]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
  let count=0;
  $$('.project').forEach(card=>{
    card.hidden=filter!=='all'&&!card.dataset.category.split(' ').includes(filter);
    if(!card.hidden)count++;
  });
  $('#project-count').textContent=count+' '+(count===1?'project':'projects');
}));
$('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});

const skills=[
  {symbol:'☁',name:'Cloud & Deployment',tools:[['amazonwebservices','AWS (practical exposure)',true],['docker','Docker',true],['kubernetes','Kubernetes (familiarity)',true],['layers','Well-Architected (awareness)'],['vercel','Vercel',true],['huggingface','Hugging Face Spaces',true]]},
  {symbol:'↻',name:'Software Delivery',tools:[['git','Git / GitHub',true],['githubactions','CI/CD',true],['githubactions','GitHub Actions',true],['jenkins','Jenkins',true],['link','REST APIs'],['selenium','Selenium',true],['bug','Debugging'],['wrench','Troubleshooting'],['workflow','SDLC']]},
  {symbol:'</>',name:'Programming & Automation',tools:[['python','Python',true],['database','SQL'],['javascript','JavaScript',true],['openjdk','Java',true],['c','C',true],['cplusplus','C++',true],['csharp','C#',true],['code','Scripting'],['workflow','Workflow automation']]},
  {symbol:'✳',name:'AI-assisted Engineering',tools:[['githubcopilot','GitHub Copilot',true],['sparkles','AWS Kiro'],['sparkles','Agentic AI'],['brain','LLM workflows'],['network','Model Context Protocol'],['database','RAG'],['googlegemini','Gemini API',true],['chart','Model evaluation'],['eye','Computer vision']]},
  {symbol:'▣',name:'Applications & Data',tools:[['fastapi','FastAPI',true],['flask','Flask',true],['django','Django',true],['nodedotjs','Node.js',true],['express','Express.js',true],['react','React',true],['mysql','MySQL',true],['postgresql','PostgreSQL',true],['mongodb','MongoDB',true],['sqlite','SQLite',true],['database','ChromaDB'],['pandas','pandas',true],['numpy','NumPy',true]]},
  {symbol:'◈',name:'Security & Reliability',tools:[['shield','Cybersecurity'],['search','Digital forensics'],['check','Data validation'],['alert','Exception handling'],['clipboard','Audit logging'],['person','Human-in-the-loop']]}
];
const skillPictograms={
  layers:'M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  link:'M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 3l-1.7 1.7m2.7 6.3a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21l1.7-1.7',
  bug:'M8 9h8m-7 0V7a3 3 0 0 1 6 0v2m-9 3H4m16 0h-4M7 16H4m16 0h-4m-4-7v9a4 4 0 0 1-8 0v-9',
  wrench:'M14 7a5 5 0 0 0-6.6 6.6L3 18l3 3 4.4-4.4A5 5 0 0 0 17 10l-3 3-3-3 3-3Z',
  workflow:'M6 4v5m0 6v5m12-16v5m0 6v5m-12-8h12',
  database:'M4 5c0-1.1 3.6-2 8-2s8 .9 8 2-3.6 2-8 2-8-.9-8-2Zm0 0v14c0 1.1 3.6 2 8 2s8-.9 8-2V5M4 12c0 1.1 3.6 2 8 2s8-.9 8-2',
  code:'m8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14',
  sparkles:'m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm6 11 .8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14Z',
  brain:'M9 5a3 3 0 0 0-5 2.2A3.5 3.5 0 0 0 4 14a3 3 0 0 0 5 3V5Zm6 0a3 3 0 0 1 5 2.2A3.5 3.5 0 0 1 20 14a3 3 0 0 1-5 3V5ZM9 9h3m3 5h-3m0-9v14',
  network:'M12 8V4m0 16v-4m-4-4H4m16 0h-4M7 7l2 2m6 6 2 2m0-10-2 2m-6 6-2 2',
  chart:'M4 19V5m0 14h16m-12-4 4-4 3 2 5-6',
  eye:'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Zm7-1a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z',
  shield:'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-11 2 2 4-4',
  search:'M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm6-2 4 4',
  check:'m5 12 4 4L19 6',
  alert:'M12 9v4m0 4h.01M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z',
  clipboard:'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 12h8m-8 4h8',
  person:'M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z'
};
const skillBrandUrls={
  amazonwebservices:'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg',
  csharp:'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg'
};
function skillIcon(icon,brand){
  if(brand)return '<img class="skill-logo" src="'+(skillBrandUrls[icon]||'https://cdn.simpleicons.org/'+icon)+'" alt="" loading="lazy" decoding="async">';
  return '<svg class="skill-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+skillPictograms[icon]+'"/></svg>';
}
skills.forEach(s=>{
  const card=document.createElement('article');
  card.className='skill-card';
  card.innerHTML='<div class="skill-header"><span class="stat-icon" aria-hidden="true">'+s.symbol.replace('<','&lt;')+'</span><h3>'+s.name+'</h3></div><div class="skill-tiles">'+s.tools.map(([icon,name,brand])=>'<div class="skill-tile">'+skillIcon(icon,brand)+'<span>'+name+'</span></div>').join('')+'</div>';
  $('#skill-grid').append(card);
});
const theme=$('#theme');
function setTheme(mode){
  document.documentElement.dataset.theme=mode;
  theme.textContent=mode==='dark'?'☀':'☾';
  theme.setAttribute('aria-label','Switch to '+(mode==='dark'?'light':'dark')+' theme');
  try{localStorage.setItem('lavanya-portfolio-theme',mode)}catch{}
}
try{setTheme(localStorage.getItem('lavanya-portfolio-theme')==='light'?'light':'dark')}catch{setTheme('dark')}
theme.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const menu=$('.menu-toggle'),nav=$('#nav-links');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
$$('.nav-links a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
if('IntersectionObserver' in window){
  const observe=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting)$$('.nav-links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));
  }),{rootMargin:'-25% 0px -55% 0px'});
  $$('#work,#experience,#skills,#education,#credentials').forEach(s=>observe.observe(s));
}

// Original interactive particle globe; it visualises the chosen workflow, not model results.
const flows={
  agent:{nodes:[['▤','Ingest'],['✳','Coordinate'],['✓','Review']],caption:'Excellencium · Accounts payable automation',color:[189,155,255]},
  rag:{nodes:[['▥','Retrieve'],['◈','Ground'],['↗','Generate']],caption:'ScholarLens · Research paper assistant',color:[129,228,199]},
  delivery:{nodes:[['▣','Code'],['↻','CI/CD'],['☁','Deploy']],caption:'Software delivery workflow · Git, CI/CD and cloud deployment',color:[114,188,255]}
};
let flow='agent';
function renderFlow(key){
  flow=key;
  $('.hero-art').dataset.mode=key;
  $('#workflow').innerHTML=flows[key].nodes.map(([symbol,name])=>'<div class="flow-node"><span aria-hidden="true">'+symbol+'</span>'+name+'</div>').join('<div class="flow-arrow" aria-hidden="true">→</div>');
  $('#flow-caption').textContent=flows[key].caption;
  $$('[data-flow]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.flow===key)));
  if(reducedMotion)drawCore(1200);
}
const canvas=$('#core'),context=canvas.getContext('2d');
let w=0,h=0,ratio=1,px=0,py=0,visible=true;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion=motion.matches;
const points=Array.from({length:156},(_,i)=>{
  const y=1-(i/155)*2, radius=Math.sqrt(Math.max(0,1-y*y)), a=i*Math.PI*(3-Math.sqrt(5));
  return {x:Math.cos(a)*radius,y,z:Math.sin(a)*radius};
});
function resizeCore(){
  w=canvas.clientWidth;h=canvas.clientHeight;
  ratio=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  if(reducedMotion)drawCore(1200);
}
function drawCore(time){
  if(!context||!w||!h)return;
  const c=context, color=flows[flow].color, rgb=color.join(',');
  c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);
  const cx=w/2,cy=h/2, rad=Math.min(w*.285,h*.43),t=time*.00032;
  const glow=c.createRadialGradient(cx,cy,0,cx,cy,rad*1.5);
  glow.addColorStop(0,'rgba('+rgb+',.10)');glow.addColorStop(.65,'rgba('+rgb+',.035)');glow.addColorStop(1,'rgba('+rgb+',0)');
  c.fillStyle=glow;c.fillRect(0,0,w,h);
  c.save();c.translate(cx,cy);
  for(let i=0;i<4;i++){
    c.beginPath();c.ellipse(0,0,rad*(1.03+i*.12),rad*(.55+i*.11),i*Math.PI/4+t*.23,0,Math.PI*2);
    c.strokeStyle='rgba('+rgb+','+(i===0?.36:.15)+')';c.lineWidth=i===0?1.1:.75;c.stroke();
  }
  const angle=t+px*.35, tilt=.18+py*.35;
  const projected=points.map(p=>{
    const x=p.x*Math.cos(angle)-p.z*Math.sin(angle),z=p.x*Math.sin(angle)+p.z*Math.cos(angle);
    const y=p.y*Math.cos(tilt)-z*Math.sin(tilt),depth=p.y*Math.sin(tilt)+z*Math.cos(tilt);
    return {x:x*rad,y:y*rad,z:depth};
  });
  const limit=rad*.25;
  for(let i=0;i<projected.length;i++){
    const a=projected[i];
    for(let j=i+1;j<projected.length;j++){
      const b=projected[j];if(a.z<-.18||b.z<-.18)continue;
      const d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<limit&&Math.abs(a.z-b.z)<.28){
        c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.strokeStyle='rgba('+rgb+','+(.13*(1-d/limit)+.04)+')';c.lineWidth=.7;c.stroke();
      }
    }
  }
  projected.forEach((p,i)=>{
    const radius=(p.z+1)*.72+.6;
    c.beginPath();c.arc(p.x,p.y,radius,0,Math.PI*2);
    c.fillStyle='rgba('+rgb+','+(.16+(p.z+1)*.35)+')';c.fill();
    if(i%17===0&&p.z>.2){c.beginPath();c.arc(p.x,p.y,radius+3,0,Math.PI*2);c.strokeStyle='rgba('+rgb+',.45)';c.stroke()}
  });
  for(let i=0;i<3;i++){
    const theta=t*(1.3+i*.3)+i*2.1, r=rad*(1.04+i*.13), x=r*Math.cos(theta), y=r*.58*Math.sin(theta);
    c.beginPath();c.arc(x,y,3.5,0,Math.PI*2);c.shadowColor='rgb('+rgb+')';c.shadowBlur=12;c.fillStyle='rgb('+rgb+')';c.fill();c.shadowBlur=0;
  }
  c.restore();
}
const art=$('.hero-art');
art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect();px=(e.clientX-r.left-r.width/2)/r.width;py=(e.clientY-r.top-r.height/2)/r.height;});
art.addEventListener('pointerleave',()=>{px=py=0;});
if('ResizeObserver' in window)new ResizeObserver(resizeCore).observe(canvas);else window.addEventListener('resize',resizeCore);
if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting}).observe(art);
motion.addEventListener?.('change',e=>{reducedMotion=e.matches;if(reducedMotion)drawCore(1200)});
function frame(time){if(visible&&!document.hidden&&!reducedMotion)drawCore(time);requestAnimationFrame(frame)}
$$('[data-flow]').forEach(button=>button.addEventListener('click',()=>renderFlow(button.dataset.flow)));
resizeCore();renderFlow('agent');requestAnimationFrame(frame);
