import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, Code2, Database, GitBranch, Github, Layers3, Linkedin, Mail, Menu, Workflow, X } from 'lucide-react';
import { Link, Route, Switch, useLocation, useParams, Router as WouterRouter } from 'wouter';
import brandMark from './brand.jpg';
import { profileLinks } from '@/lib/profile';

const { email, github, linkedin } = profileLinks;

function syncCanonical(path?: string) {
  const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const existingOgUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  const configuredSiteUrl = import.meta.env.VITE_SITE_URL?.trim();

  if (!path || !configuredSiteUrl) {
    existingCanonical?.remove();
    existingOgUrl?.remove();
    return;
  }

  try {
    const siteUrl = new URL(configuredSiteUrl);
    if (!['https:', 'http:'].includes(siteUrl.protocol)) throw new Error('Unsupported site URL protocol');
    const canonicalUrl = new URL(path, `${siteUrl.origin}/`).href;
    const canonical = existingCanonical ?? document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = canonicalUrl;
    if (!canonical.isConnected) document.head.appendChild(canonical);

    const ogUrl = existingOgUrl ?? document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    ogUrl.content = canonicalUrl;
    if (!ogUrl.isConnected) document.head.appendChild(ogUrl);
  } catch {
    existingCanonical?.remove();
    existingOgUrl?.remove();
  }
}

type Project = {
  slug: string; title: string; year: string; summary: string; outcome: string;
  tags: string[]; visual: 'flight' | 'code' | 'chat'; deck: string;
  context: string; objective: string; implementation: string[]; approach: string[];
  results: string; technologies: { name: string; role: string }[];
};

const projects: Project[] = [
  {
    slug: 'flight-safety-risk-analysis', title: 'Integrated Flight Safety and Risk Analysis', year: '2026',
    summary: 'A predictive risk assessment system exploring how aviation datasets can surface potential safety risks.',
    outcome: '91.2% accuracy · 0.88 F1-score · 10-fold cross-validation',
    tags: ['Python', 'Scikit-learn', 'Tableau', 'Plotly'], visual: 'flight',
    deck: 'Comparing classification models and turning their findings into an interactive view of risk.',
    context: 'Aviation safety analysis can benefit from examining patterns in historical data. This project explored predictive risk assessment using aviation datasets, with the intent of making analytical findings easier to inspect.',
    objective: 'Develop a system that identifies potential flight-safety risks, compare two classification approaches, and communicate risk scores and findings through interactive visualizations.',
    implementation: [
      'Prepared a predictive risk assessment workflow using Python and Scikit-learn.',
      'Implemented Random Forest and Logistic Regression models for comparison.',
      'Created interactive Tableau and Plotly dashboards to present risk scores and analytical findings.',
      'Presented the work as research into proactive incident prevention—not as a deployed aviation operations system.',
    ],
    approach: ['The models frame the task as risk classification, estimating whether a record belongs to a risk category.', '10-fold cross-validation evaluates each model across multiple train/validation splits rather than relying on one split.', 'Accuracy reports the share of correct predictions overall; the F1-score combines precision and recall, offering a useful view when the balance between missed risks and false alerts matters.', 'Dashboard views make model output and analytical findings easier to explore.'],
    results: 'The project reported 91.2% accuracy and a 0.88 F1-score using 10-fold cross-validation. These are model-evaluation results for this academic project. They are not measures of data-pipeline performance or evidence of operational deployment.',
    technologies: [{name:'Python',role:'Data preparation and model workflow.'},{name:'Scikit-learn',role:'Random Forest and Logistic Regression implementation and evaluation.'},{name:'Tableau',role:'Interactive dashboard presentation.'},{name:'Plotly',role:'Interactive charts for risk scores and findings.'}],
  },
  {
    slug: 'llm-powered-code-reviewer', title: 'LLM-Powered Code Reviewer', year: '2025',
    summary: 'A code-review platform that turns submitted Python and Java code into correction suggestions and contextual explanations.',
    outcome: 'API-integrated review flow for clearer, more approachable debugging.',
    tags: ['Python', 'OpenAI API', 'REST APIs'], visual: 'code',
    deck: 'A practical application workflow: submit code, request analysis, return useful feedback.',
    context: 'Early-stage developers can find programming errors difficult to diagnose and understand. This project explored a more approachable way to get contextual code feedback.',
    objective: 'Build a platform for reviewing Python and Java submissions that generates correction suggestions and explains programming errors in context.',
    implementation: ['Built application logic to accept Python and Java code submissions.', 'Integrated the OpenAI API to analyze submitted code.', 'Returned correction suggestions alongside contextual explanations of identified programming errors.', 'Automated the review workflow to make debugging more understandable for early-stage developers.'],
    approach: ['A submission enters the application as code for review.', 'The application integrates with the OpenAI API to request an analysis.', 'The resulting output is presented as a correction suggestion with an explanation, connecting an API response to a practical developer workflow.', 'The project demonstrates API integration and automation; no claims are made about production deployment or review accuracy.'],
    results: 'The verified capability is an automated review workflow for Python and Java code that provides suggestions and contextual explanations. Quantitative performance results were not specified.',
    technologies: [{name:'Python',role:'Application and review-workflow logic.'},{name:'OpenAI API',role:'Code analysis integration.'},{name:'REST APIs',role:'Connecting application behavior with the external analysis service.'}],
  },
  {
    slug: 'career-guidance-chatbot', title: 'Career Guidance Chatbot', year: '2024',
    summary: 'A conversational tool that recommends career paths based on a person’s skills, interests, and target roles.',
    outcome: 'NLP input processing combined with classification and transparent rules.',
    tags: ['Python', 'Flask', 'NLTK', 'Scikit-learn'], visual: 'chat',
    deck: 'A backend workflow that transforms natural-language input into relevant career suggestions.',
    context: 'Career choices can be difficult to map to an individual’s skills and interests. This project explored how natural-language processing and decision logic could support more relevant recommendations.',
    objective: 'Develop an AI-driven chatbot that processes user input and recommends career paths aligned with skills, interests, and target roles.',
    implementation: ['Built a Flask application for the chatbot experience.', 'Used NLP techniques to process natural-language user input.', 'Applied a Naive Bayes classifier and rule-based decision logic.', 'Generated recommendations intended to be more interpretable and relevant to each user profile.'],
    approach: ['A user describes their skills, interests, and target roles in natural language.', 'NLTK-based processing prepares the input for the classification workflow.', 'A Naive Bayes classifier contributes a predicted category; rule-based logic filters or shapes the resulting suggestions.', 'The application presents career recommendations based on the processed profile.'],
    results: 'The project demonstrates a recommendation flow that combines natural-language input, classification, and rule-based logic. No quantitative recommendation-quality metrics were specified.',
    technologies: [{name:'Python',role:'Application logic and processing workflow.'},{name:'Flask',role:'Backend framework for the chatbot.'},{name:'NLTK',role:'Natural-language input processing.'},{name:'Scikit-learn',role:'Naive Bayes classification.'}],
  },
];

const navItems = [
  ['Work', 'projects'], ['Experience', 'experience'], ['Toolkit', 'skills'], ['Research', 'research'], ['Contact', 'contact'],
];

function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    if (!open) return;
    navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);
  const hrefFor = (id: string) => location === '/' ? `#${id}` : `/#${id}`;
  return <header className="topbar">
    <div className="wrap nav">
      <Link href="/" className="wordmark" aria-label="Gowtham Reddy Syamala — home" data-testid="link-home">
        <img className="brand-mark" src={brandMark} alt="" width="42" height="42"/><span>Gowtham Reddy</span>
      </Link>
      <nav ref={navRef} className={`nav-links${open ? ' open' : ''}`} aria-label="Main navigation" id="primary-navigation">
        {navItems.map(([label, id]) => <a key={id} href={hrefFor(id)} onClick={() => setOpen(false)} data-testid={`link-nav-${id}`}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <ThemeToggle/><a className="nav-contact" href={hrefFor("contact")}>Get in touch <ArrowUpRight size={15}/></a>
        <button ref={toggleRef} className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)} data-testid="button-mobile-menu">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </div><ScrollProgress/>
  </header>;
}

function DataFlow({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? 'case-visual' : 'hero-art'} role="img" aria-label="Conceptual data flow: source, transform, validate, serve. This illustrates engineering interests, not a deployed pipeline.">
    <div className={compact ? 'art-frame' : 'art-frame'}>
      <span className="art-caption">Conceptual workflow / not production infrastructure</span>
      <svg className="flow-svg" viewBox="0 0 500 360" aria-hidden="true">
        <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#536dfe" /></marker></defs>
        <path d="M95 110 C 170 110, 165 170, 230 170 S 300 230, 365 230" fill="none" stroke="#536dfe" strokeWidth="2" markerEnd="url(#arrow)" className="flow-path" />
        <path d="M95 250 C 170 250, 165 190, 230 190 S 300 130, 365 130" fill="none" stroke="#97a2b2" strokeWidth="1.5" strokeDasharray="3 7" />
        <g className="flow-node"><rect x="34" y="81" width="122" height="58" rx="2" fill="#f5f4ef" stroke="#17202c" /><circle cx="53" cy="110" r="6" fill="#c6f36b" /><text x="67" y="107" fill="#121923" fontSize="10" fontFamily="DM Mono">SOURCE</text><text x="67" y="122" fill="#657080" fontSize="8" fontFamily="DM Mono">raw inputs</text></g>
        <g className="flow-node"><rect x="181" y="141" width="127" height="58" rx="2" fill="#121923" /><circle cx="201" cy="170" r="6" fill="#536dfe" /><text x="216" y="167" fill="#f5f4ef" fontSize="10" fontFamily="DM Mono">TRANSFORM</text><text x="216" y="182" fill="#b8c0c9" fontSize="8" fontFamily="DM Mono">shape & process</text></g>
        <g className="flow-node"><rect x="344" y="91" width="122" height="58" rx="2" fill="#f5f4ef" stroke="#17202c" /><circle cx="363" cy="120" r="6" fill="#c6f36b" /><text x="377" y="117" fill="#121923" fontSize="10" fontFamily="DM Mono">VALIDATE</text><text x="377" y="132" fill="#657080" fontSize="8" fontFamily="DM Mono">check outputs</text></g>
        <g className="flow-node"><rect x="344" y="201" width="122" height="58" rx="2" fill="#f5f4ef" stroke="#17202c" /><circle cx="363" cy="230" r="6" fill="#536dfe" /><text x="377" y="227" fill="#121923" fontSize="10" fontFamily="DM Mono">SERVE</text><text x="377" y="242" fill="#657080" fontSize="8" fontFamily="DM Mono">useful outcomes</text></g>
        <text x="36" y="304" fill="#657080" fontSize="8" fontFamily="DM Mono">PYTHON / SQL / ETL / APIS</text>
        <text x="407" y="304" fill="#657080" fontSize="8" fontFamily="DM Mono">FIG. 01</text>
      </svg>
      {!compact && <div className="art-stamp">RAW DATA<br />→<br />USEFUL</div>}
    </div>
  </div>;
}

function FlightVisual() {
  return <div className="flight-graphic" aria-hidden="true">
    <svg viewBox="0 0 360 190">
      <circle cx="180" cy="95" r="65" fill="none" stroke="#9ba9d8" strokeDasharray="2 5" />
      <circle cx="180" cy="95" r="42" fill="none" stroke="#aeb8d6" />
      <path d="M30 130 C80 120 103 46 153 76 S232 158 323 45" fill="none" stroke="#536dfe" strokeWidth="2" strokeDasharray="6 5" />
      <path d="M172 91 l16 4 -12 4 -7 16 -4 -1 2 -14 -12 -4 1 -3 13 1 6 -9 3 1z" fill="#121923" />
      <circle cx="85" cy="110" r="5" fill="#c6f36b" stroke="#121923" />
      <circle cx="280" cy="78" r="5" fill="#536dfe" stroke="#121923" />
      <text x="23" y="162" fontSize="9" fill="#657080" fontFamily="DM Mono">RISK CLASSIFICATION</text>
      <text x="234" y="172" fontSize="9" fill="#657080" fontFamily="DM Mono">MODEL COMPARISON</text>
      <path d="M23 174H115" stroke="#121923" strokeWidth=".7" />
    </svg>
  </div>;
}
function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'flight') return <div className="project-visual"><span className="visual-label">01 / Predictive analysis</span><FlightVisual /></div>;
  if (type === 'code') return <div className="project-visual"><span className="visual-label">02 / Code feedback flow</span><div className="code-window" aria-label="Illustrative code review preview">
    <div className="code-top"><i /><i /><i /></div><div><span className="code-muted">review(</span><span className="code-accent">submission</span><span className="code-muted">)</span></div>
    <div><span className="code-muted">→ </span>analyze<span className="code-muted">(code)</span></div>
    <div className="code-muted"># correction suggestion</div><div><span className="code-accent">explain</span><span className="code-muted">(issue, context)</span></div>
  </div></div>;
  return <div className="project-visual"><span className="visual-label">03 / Input → recommendation</span><div className="chat-preview" aria-label="Illustrative career guidance conversation">
    <div className="chat-head"><span className="chat-avatar">CG</span> CAREER GUIDANCE / SESSION</div>
    <div className="bubble">I enjoy working with data and solving problems.</div>
    <div className="bubble answer">Let’s connect your interests with possible roles.</div>
    <div className="bubble">Skills · interests · target roles</div>
  </div></div>;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <article className="project-card" data-testid={`card-project-${project.slug}`}>
    <ProjectVisual type={project.visual} />
    <div className="project-info">
      <div className="project-topline"><span>Selected work / 0{index + 1}</span><span>{project.year}</span></div>
      <h3>{project.title}</h3><p>{project.summary}</p>
      <div className="project-outcome">{project.outcome}</div>
      <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <Link className="project-link" href={`/projects/${project.slug}`} data-testid={`link-case-${project.slug}`}>Read case study <ArrowRight size={15} /></Link>
    </div>
  </article>;
}

const stages = [
  { name: 'INGEST', label: 'Collect the signals', detail: 'Read records from APIs, SQL databases and files. Keep original values intact.', icon: '↘' },
  { name: 'TRANSFORM', label: 'Make the data consistent', detail: 'Normalize values, validate required fields and remove duplicates.', icon: '◎' },
  { name: 'SERVE', label: 'Deliver something useful', detail: 'Aggregate clean records into outputs that a person or application can trust.', icon: '↗' },
] as const;
const rawRows = [{id:'S01',value:' 120 ',city:'HYD'},{id:'S02',value:'85',city:'CHE'},{id:'S01',value:' 120 ',city:'HYD'},{id:'S03',value:'',city:'HYD'},{id:'S04',value:'210',city:'BLR'}];
const validRows = rawRows.filter((r,i,a)=>r.value.trim() && a.findIndex(x=>x.id===r.id)===i).map(r=>({...r,value:String(Number(r.value.trim()))}));
function SignalLab() {
  const [stage,setStage]=useState(0);
  const rows=stage===0?rawRows:validRows;
  return <div className="signal-lab" aria-label="Interactive sample data pipeline">
    <div className="lab-top"><span><span className="lab-led"/> SIGNAL LAB <small> / EXAMPLE 001</small></span><span>DEMO DATA</span></div>
    <div className="lab-figure" aria-hidden="true">
      <svg viewBox="0 0 420 225" role="presentation"><defs><pattern id="labgrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity=".11"/></pattern></defs><rect width="420" height="225" fill="url(#labgrid)"/>
      {[0,1,2,3,4].map((n)=><path key={n} className={`lab-stream ${stage===1&&n>2?'dim-stream':''}`} d={`M 20 ${35+n*37} C 120 ${35+n*37}, 130 ${98+n*7}, 205 112 S 302 ${55+n*27}, 400 ${55+n*27}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeOpacity=".52"/>)}
      {[0,1,2,3,4].map((n)=><g key={n}><circle cx="20" cy={35+n*37} r="4" fill="currentColor"/><circle cx="400" cy={55+n*27} r={stage===2?5:3} fill={stage===2?'#f7ba58':'currentColor'}/></g>)}
      <g className="lab-core"><circle cx="210" cy="112" r="57" fill="#132a46" stroke="#a9c8d8" strokeDasharray="2 7"/><circle cx="210" cy="112" r="36" fill="#89edd5" stroke="#132a46" strokeWidth="1"/><text x="210" y="120" textAnchor="middle" fontSize="29" fontWeight="700" fill="#132a46">{stages[stage].icon}</text></g>
      <text x="24" y="215" fontSize="9" fill="currentColor">INPUT</text><text x="360" y="215" fontSize="9" fill="currentColor">OUTPUT</text></svg>
    </div>
    <div className="lab-stages" role="group" aria-label="Explore pipeline stages">{stages.map((s,i)=><button key={s.name} type="button" aria-pressed={stage===i} onClick={()=>setStage(i)}><span>0{i+1}</span>{s.name}</button>)}</div>
    <div className="lab-content"><h3>{stages[stage].label}</h3><p>{stages[stage].detail}</p><div className="lab-data" aria-live="polite">{stage<2?<><span className="data-label">RECORDS / {rows.length}</span><table><thead><tr><th>ID</th><th>VALUE</th><th>CITY</th></tr></thead><tbody>{rows.map((r,i)=><tr key={`${r.id}-${i}`} className={stage===0&&(i===2||i===3)?'invalid-row':''}><td>{r.id}</td><td>{r.value.trim()||'NULL'}</td><td>{r.city}</td></tr>)}</tbody></table></>:<><span className="data-label">AGGREGATE / VALID RECORDS</span><div className="lab-total"><strong>{validRows.reduce((n,r)=>n+Number(r.value),0)}</strong><span>total value<br/>{validRows.length} unique records</span></div></>}</div></div>
  </div>;
}

type SideProject = { title:string; subtitle:string; category:string; style:string; href:string; tags:string[]; detail:string };
const sideProjects: SideProject[] = [
 {title:'UnBraid',subtitle:'Audio, untangled.',category:'Products',style:'sound',href:'https://github.com/s-gowtham-reddy/UnBraid',tags:['FastAPI','React','Demucs'],detail:'Separate a track into stems, then isolate, mix, loop and export individual channels.'},
 {title:'Meet the Cat',subtitle:'An internet-sized conversation.',category:'Products',style:'cat',href:'https://github.com/s-gowtham-reddy/meet-the-cat',tags:['React','Node.js','Socket.IO'],detail:'An anonymous one-to-one chat experience with real-time matching and cat-themed interactions.'},
 {title:'IoT Telemetry',subtitle:'Sensors → systems.',category:'Data systems',style:'telemetry',href:'https://github.com/s-gowtham-reddy/gowthamreddy-homeassistant-mqtt',tags:['Python','MQTT','Mosquitto'],detail:'Stream temperature, humidity and CPU readings into Home Assistant using MQTT.'},
];
const filters=['All work','AI & ML','Data systems','Products'] as const;
function SideArtwork({style}:{style:string}) {return <div className={`side-art ${style}`} aria-hidden="true">{style==='sound'?<div className="wave-stack">{Array.from({length:4},(_,j)=><div className="wave-row" key={j}>{Array.from({length:48},(_,i)=><i key={i} style={{height:`${10+Math.abs(Math.sin(i*.41+j*1.5)+Math.sin(i*.9+j))*20}px`}}/>)}</div>)}</div>:style==='cat'?<div className="cat-scene"><div className="cat-head"><i/><i/><span>·ᴗ·</span></div><div className="cat-message">meow<span>•••</span></div></div>:<div className="telemetry-scene"><span>MQTT →</span><div>{[35,68,48,94,52,80,70,33,73,88,55,34].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div><span>LIVE SIGNALS / ILLUSTRATION</span></div>}</div>}
function WorkGallery() {
  const [filter,setFilter]=useState<typeof filters[number]>('All work');
  const shown=filter==='All work'||filter==='AI & ML'?projects:filter==='Data systems'?[projects[0]]:[];
  const side=sideProjects.filter(p=>filter==='All work'||p.category===filter);
  return <section className="section work-section" id="projects"><div className="wrap"><div className="section-top"><span>01 / THE WORK</span><span>2024 — 2026</span></div><div className="work-heading"><h2>Selected work<span>.</span></h2><p>Real problems, curious experiments, and the occasional idea worth turning into software.</p></div><div className="filter-line"><div className="gallery-filters" role="group" aria-label="Filter projects">{filters.map(f=><button key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</button>)}</div><span aria-live="polite">{shown.length+side.length} PROJECTS</span></div><div className="project-gallery">{shown.map((p)=><ProjectCard key={p.slug} project={p} index={projects.indexOf(p)}/>)}{side.map(p=><article key={p.title} className="project-card side-project"><SideArtwork style={p.style}/><div className="project-info"><div className="project-topline"><span>{p.category}</span><span>PERSONAL BUILD</span></div><h3>{p.title}</h3><p>{p.detail}</p><div className="project-outcome">{p.subtitle}</div><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><a className="project-link" href={p.href} target="_blank" rel="noreferrer">Explore source <ArrowUpRight size={17}/></a></div></article>)}</div></div></section>;
}
function SignalField(){
 const [running,setRunning]=useState(true); const [mode,setMode]=useState<'flow'|'network'>('flow');
 const canvas=useRef<HTMLCanvasElement>(null), pointer=useRef({x:0,y:0});
 useEffect(()=>{const el=canvas.current;if(!el)return;const ctx=el.getContext('2d');if(!ctx)return;let w=0,h=0,t=0,frame=0;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const resize=()=>{const r=el.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2);w=r.width;h=r.height;el.width=w*dpr;el.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};resize();
 const draw=()=>{ctx.clearRect(0,0,w,h);const cx=w*.49,cy=h*.49,scale=Math.min(w/580,h/465);ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);
 const a=t*.24+pointer.current.x*.27;const b=pointer.current.y*.12;
 const project=(x:number,y:number,z:number)=>{const c=Math.cos(a),sn=Math.sin(a),xx=x*c-z*sn,zz=x*sn+z*c;return [xx, y*.84+zz*(.43+b),zz]};
 const points=(u:number,v:number)=>{if(mode==='network'){const q=(v-.5)*Math.PI;return [Math.cos(u)*Math.cos(q)*175,Math.sin(q)*175,Math.sin(u)*Math.cos(q)*175]};const rad=110+(v-.5)*110+22*Math.sin(3*u+t*.38+v*4);return [rad*Math.cos(u),65*Math.sin(u*2+t*.4+v*4)+(v-.5)*66,rad*Math.sin(u)]};
 for(let j=0;j<49;j++){const v=j/48;ctx.beginPath();for(let i=0;i<=220;i++){const u=i/220*Math.PI*2;const [x,y,z]=points(u,v);const [px,py]=project(x,y,z);if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)}ctx.lineWidth=j%8===0?1.25:.69;ctx.strokeStyle=j%8===0?'#3156e8':'rgba(49,86,232,.30)';ctx.stroke();}
 for(let j=0;j<18;j++){const v=j/17,u=(t*.48+j*2.39996)%(Math.PI*2);const [x,y,z]=points(u,v);const [px,py]=project(x,y,z);ctx.beginPath();ctx.arc(px,py,j%5===0?4:2.1,0,Math.PI*2);ctx.fillStyle=j%5===0?'#ef7749':'#3156e8';ctx.fill();}
 ctx.restore();if(running&&!reduced){t+=.014;frame=requestAnimationFrame(draw)}};let ro=new ResizeObserver(()=>{resize();if(!running||reduced)draw()});ro.observe(el);draw();return()=>{ro.disconnect();cancelAnimationFrame(frame)}},[mode,running]);
 return <figure className="signal-field"><canvas ref={canvas} aria-hidden="true" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5}}}/><span className="art-axis axis-top">Y / 01</span><span className="art-axis axis-bottom">X / 02</span><figcaption className="field-legend">Fig. 01 — A study in data flow.</figcaption><div className="field-controls" role="group" aria-label="Data sculpture controls"><button onClick={()=>setMode('flow')} aria-pressed={mode==='flow'}>Flow</button><button onClick={()=>setMode('network')} aria-pressed={mode==='network'}>Network</button><button onClick={()=>setRunning(!running)} aria-pressed={!running}>{running?'Pause':'Play'}</button></div></figure>
}
function ThemeToggle(){const [dark,setDark]=useState(()=>{try{return localStorage.getItem('gowtham-portfolio-theme')==='dark'}catch{return false}});useEffect(()=>{document.documentElement.dataset.portfolioTheme=dark?'dark':'light';try{localStorage.setItem('gowtham-portfolio-theme',dark?'dark':'light')}catch{}},[dark]);return <button type="button" className="theme-switch" aria-label={dark?'Switch to light theme':'Switch to dark theme'} aria-pressed={dark} onClick={()=>setDark(v=>!v)}>{dark?'☀':'☾'}</button>}
function GuidedTour(){const tour=[{id:'projects',title:'Work',copy:'See the projects I’ve built.'},{id:'experience',title:'Experience',copy:'Read about my CredInsight internship.'},{id:'skills',title:'Toolkit',copy:'Explore my engineering stack.'},{id:'research',title:'Research',copy:'Read about my flight-safety work.'},{id:'contact',title:'Contact',copy:'Start a conversation.'}];const [open,setOpen]=useState(false),[step,setStep]=useState(0);return <div className="tour-wrap">{!open?<button className="tour-start" onClick={()=>{setOpen(true);setStep(0);document.getElementById(tour[0].id)?.scrollIntoView()}}>Take the tour <span>↗</span></button>:<div className="tour-panel" role="region" aria-label="Guided portfolio tour"><button className="tour-close" aria-label="Close tour" onClick={()=>setOpen(false)}>×</button><small>{step+1}/{tour.length} · {tour[step].title}</small><p>{tour[step].copy}</p><button className="tour-next" onClick={()=>{if(step===tour.length-1){setOpen(false);return}const n=step+1;setStep(n);document.getElementById(tour[n].id)?.scrollIntoView()}}>{step===tour.length-1?'Finish tour':'Next stop →'}</button></div>}</div>}
function ScrollProgress(){const [progress,setProgress]=useState(0);useEffect(()=>{const update=()=>{const h=document.documentElement.scrollHeight-window.innerHeight;setProgress(h>0?window.scrollY/h:0)};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}},[]);return <div className="reading-progress" aria-hidden="true"><i style={{transform:`scaleX(${progress})`}}/></div>}

function LocalClock(){const [now,setNow]=useState(new Date());useEffect(()=>{const timer=setInterval(()=>setNow(new Date()),30000);return()=>clearInterval(timer)},[]);return <>{new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(now)} IST</>}
function Home() {
 useEffect(()=>{document.title='Gowtham Reddy Syamala — Data Engineer';syncCanonical('/');if(window.location.hash){const id=window.location.hash.slice(1);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView());}},[]);
 return <div className="site-shell atelier"><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content">
   <section className="hero atlas-hero" id="about"><div className="wrap"><div className="hero-overline"><span>HYDERABAD, INDIA <span className="local-clock"><LocalClock/></span></span><span className="status"><i/> OPEN TO OPPORTUNITIES</span></div><div className="cinematic-hero"><div className="cinematic-copy"><div className="identity-name">Hello, I'm</div><h1 id="hero-title">Gowtham<br/><em>Reddy<span>.</span></em></h1><div className="hero-role">Data engineer & software developer</div><p className="hero-intro">I turn raw data into meaningful systems. From Python backends and SQL to machine learning and data workflows, I like figuring out how the pieces fit together.</p><div className="hero-actions"><a className="button" href="#projects">Explore my work <ArrowDown size={18}/></a><a className="icon-link" aria-label="GitHub" href={github} target="_blank" rel="noreferrer"><Github size={22}/></a><a className="icon-link" aria-label="LinkedIn" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={22}/></a></div></div><SignalField/></div><div className="hero-foot"><span>DATA IN MOTION. ENGINEERING WITH INTENT.</span><GuidedTour/></div></div></section>
   <WorkGallery />
   <section className="section lab-section"><div className="wrap"><div className="editorial-lab"><div><span className="eyebrow">THE ENGINEER'S WORKBENCH</span><h2>What happens between<br/>raw and refined<span>.</span></h2><p>A small working example of an ETL pipeline: five synthetic records enter, three unique records leave. Explore the process, not just the result.</p></div><details className="lab-disclosure"><summary>Try the interactive lab <ArrowUpRight size={19}/></summary><SignalLab/></details></div></div></section>
   <section className="section experience-section" id="experience"><div className="wrap"><div className="section-top"><span>02 / EXPERIENCE</span><span>DEC 2025 — JUN 2026</span></div><div className="work-heading"><h2>Experience<span>.</span></h2><p>From translating product requirements to shipping backend code, I learned what it takes to develop with a real engineering team.</p></div><article className="experience-panel"><div className="experience-side"><span className="eyebrow">01 / INTERNSHIP</span><h3>CredInsight</h3><p>Technology Private Ltd.</p><span className="job">Software Engineer Intern</span><span className="place">CHENNAI, INDIA<br/>DEC 2025 — JUN 2026</span></div><div className="experience-body"><h3>Backend engineering for a live stock insights platform.</h3><ul className="responsibility-list"><li>Developed and maintained Python backend components.</li><li>Built and consumed REST APIs connecting frontend and backend services.</li><li>Wrote data-processing scripts and collaborated on features, debugging and code reviews.</li><li>Used Git throughout the development workflow.</li></ul><p className="experience-tech">Python / REST APIs / Data processing / Git</p></div></article></div></section>
   <section className="section skill-section" id="skills"><div className="wrap"><div className="section-top"><span>03 / TOOLKIT</span><span>THE ENGINEERING STACK</span></div><div className="work-heading"><h2>My toolkit<span>.</span></h2><p>The languages, databases and platforms I use or study, grouped by how they fit together.</p></div><div className="skill-grid"><SkillGroup number="01" title="Programming" content="Python · SQL · Java" icon={<Code2 size={25}/>}/><SkillGroup number="02" title="Data engineering" content="Databricks · ETL pipelines" icon={<Workflow size={25}/>}/><SkillGroup number="03" title="Databases" content="SQL Server · MySQL · Oracle · MongoDB" icon={<Database size={25}/>}/><SkillGroup number="04" title="Backend & APIs" content="Flask · REST APIs · OpenAI API" icon={<Layers3 size={25}/>}/><SkillGroup number="05" title="AI & ML" content="NLP · Scikit-learn · Random Forest · Logistic Regression" icon={<BookOpen size={25}/>}/><SkillGroup number="06" title="Development tools" content="AWS · Git · Linux · Jupyter Notebook" icon={<GitBranch size={25}/>}/></div></div></section>
   <section className="section research-section" id="research"><div className="wrap"><div className="section-top"><span>04 / RESEARCH</span><span>ICECBE / 2026</span></div><article className="paper-feature"><div className="paper-illustration"><div className="paper-orbit"/><span>91.2<strong>%</strong></span><small>ACCURACY / PROJECT EVALUATION</small><div className="metric-pair"><div><b>0.88</b><small>F1-SCORE</small></div><div><b>10-fold</b><small>CROSS-VALIDATION</small></div></div></div><div className="paper-copy"><span className="eyebrow">MARCH 2026 / CONFERENCE RESEARCH</span><h2>What if data could help us understand flight risk?</h2><h3>An Integrated Flight Safety and Risk Analysis System Using Machine Learning</h3><p>Presented at ICECBE 2026, organized by K.S.R. College of Engineering in collaboration with INTI International University, Malaysia. This academic project compared machine-learning models and presented predictive risk findings through dashboards.</p><Link className="project-link" href="/projects/flight-safety-risk-analysis">Read the case study <ArrowRight size={19}/></Link></div></article></div></section>
   <section className="section foundation-section" id="education"><div className="wrap"><div className="section-top"><span>05 / FOUNDATIONS</span><span>EDUCATION & CERTIFICATIONS</span></div><div className="foundation-grid"><div><h2>Background<span>.</span></h2><p>From a computer science degree with a data science specialization to hands-on engineering projects.</p></div><div className="foundation-list"><article><span>2022 — 2026</span><h3>Sathyabama Institute of Science and Technology</h3><p>B.E. Computer Science & Engineering (Data Science), Chennai</p><strong>8.0 / 10 GPA</strong></article><article><span>2020 — 2022</span><h3>Sri Chaitanya Junior College</h3><p>Board of Intermediate Education, Khammam</p><strong>93%</strong></article><article><span>CREDENTIALS</span><h3>Oracle Certified Foundation Associate</h3><p>Machine Learning Course · Cognibot</p></article></div></div></div></section>
   <Contact/>
 </main></div>;
}

function SkillGroup({number,title,content,icon}:{number:string;title:string;content:string;icon:ReactNode}) {
  return <article className="skill-group"><h3>{icon}<span>{number}</span>{title}</h3><p>{content}</p></article>;
}

function Contact() {
  return <footer className="contact" id="contact">
    <div className="wrap"><div className="contact-grid">
      <div><span className="eyebrow">Contact / next conversation</span><h2>Have a data problem worth solving?</h2><p>I’m interested in Data Engineer and Junior Data Engineer opportunities, and in teams building useful data workflows and software. If my experience could fit what you’re working on, let’s talk.</p></div>
      <div className="contact-actions">
        <a className="contact-link" href={`mailto:${email}`} data-testid="link-email"><span><Mail size={17}/>{email}</span><ArrowUpRight size={16}/></a>
        <a className="contact-link" href={github} target="_blank" rel="noopener noreferrer" data-testid="link-github"><span><Github size={17}/>GitHub</span><ArrowUpRight size={16}/></a>
        <a className="contact-link" href={linkedin} target="_blank" rel="noopener noreferrer" data-testid="link-linkedin"><span><Linkedin size={17}/>LinkedIn</span><ArrowUpRight size={16}/></a>
      </div>
    </div><div className="contact-footer"><span>© {new Date().getFullYear()} GOWTHAM REDDY SYAMALA</span><span>FROM RAW DATA TO RELIABLE SYSTEMS</span><a className="footer-top" href="#main-content" onClick={(event)=>{event.preventDefault();window.scrollTo({top:0,behavior:'smooth'});}} data-testid="link-back-to-top">Back to top ↑</a></div></div>
  </footer>;
}

function ProjectPage() {
  const params = useParams<{slug:string}>();
  const project = projects.find(item => item.slug === params.slug);
  useEffect(() => {
    document.title = project ? `${project.title} — Gowtham Reddy Syamala` : 'Page not found — Gowtham Reddy Syamala';
    syncCanonical(project ? `/projects/${project.slug}` : undefined);
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const summary = project
      ? `${project.deck} A project case study by Gowtham Reddy Syamala.`
      : 'The requested page could not be found. Explore Gowtham Reddy Syamala’s Data Engineering portfolio.';
    description?.setAttribute('content', summary);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', summary);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute('content', document.title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute('content', summary);
    return () => { document.title = 'Gowtham Reddy Syamala — Data Engineer Portfolio'; };
  }, [project]);
  if (!project) return <NotFound />;
  const currentIndex = projects.findIndex(p=>p.slug===project.slug);
  const next = projects[(currentIndex + 1) % projects.length];
  return <div className="site-shell atelier"><Header /><main>
    <section className="case-hero"><div className="wrap">
      <Link className="back-link" href="/#projects"><ArrowLeft size={14}/> All projects</Link>
      <div className="case-hero-grid"><div><span className="eyebrow">Case study / {project.year}</span><h1>{project.title}</h1><p className="case-deck">{project.deck}</p><div className="case-meta">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><ProjectVisual type={project.visual}/></div>
    </div></section>
    <div className="case-main"><div className="wrap case-layout">
      <nav className="case-toc" aria-label="Case study contents"><span>On this page</span>{[['context','Context & problem'],['objective','Objective'],['implementation','My implementation'],['approach','Technical approach'],['technologies','Technologies'],['results','Verified results'],['limits','Scope & limits']].map(([id,label])=><a href={`#${id}`} key={id}>{label}</a>)}</nav>
      <article className="case-sections">
        <section id="context"><span className="eyebrow">01 / The problem space</span><h2>Context and problem</h2><p>{project.context}</p></section>
        <section id="objective"><span className="eyebrow">02 / What I set out to do</span><h2>Objective</h2><p>{project.objective}</p></section>
        <section id="implementation"><span className="eyebrow">03 / Contribution</span><h2>My implementation</h2><ul>{project.implementation.map((item,i)=><li key={i}>{item}</li>)}</ul></section>
        <section id="approach"><span className="eyebrow">04 / How the pieces fit</span><h2>Technical approach</h2><ul>{project.approach.map((item,i)=><li key={i}>{item}</li>)}</ul>{project.visual==='flight'&&<div className="result-box"><div className="result-stat"><strong>91.2%</strong><span>ACCURACY</span></div><div className="result-stat"><strong>0.88</strong><span>F1-SCORE</span></div><div className="result-stat"><strong>10-fold</strong><span>CROSS-VALIDATION</span></div></div>}</section>
        <section id="technologies"><span className="eyebrow">05 / Technology roles</span><h2>Technologies and their roles</h2><div className="tool-roles">{project.technologies.map(tool=><div className="tool-role" key={tool.name}><strong>{tool.name}</strong><span>{tool.role}</span></div>)}</div></section>
        <section id="results"><span className="eyebrow">06 / Evidence</span><h2>Verified results</h2><p>{project.results}</p></section>
        <section id="limits"><span className="eyebrow">07 / Scope & limits</span><h2>What this project does—and doesn’t—claim</h2><p>This case study is limited to the work and outcomes documented in my project record. It does not imply an operational deployment, unreported dataset scale, business impact, or performance beyond the verified results above.</p>{project.visual==='flight'&&<p>The reported model metrics belong to this academic flight-safety project only; they should not be read as measures of production data engineering.</p>}</section>
        <div className="case-next"><div><small>Next case study</small><strong>{next.title}</strong></div><Link className="button" href={`/projects/${next.slug}`}>Read next <ArrowRight size={15}/></Link></div>
      </article>
    </div></div>
    <Contact />
  </main></div>;
}

function NotFound() {
  return <div className="site-shell atelier"><Header/><main className="not-found"><div className="not-found-inner"><span className="eyebrow">404 / Not found</span><h1>This page isn’t in the dataset.</h1><p>The address may have changed, or the page may not exist. Head back to the portfolio to continue exploring.</p><Link href="/" className="button" data-testid="link-not-found-home">Return to home <ArrowRight size={15}/></Link></div></main><Contact/></div>;
}

function App() {
  return <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/projects/:slug" component={ProjectPage} />
      <Route component={NotFound} />
    </Switch>
  </WouterRouter>;
}

export default App;
