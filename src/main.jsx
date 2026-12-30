import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import './style.css';

const areas = [
  { title: 'Web applications', type: '01 / WEB', stack: 'React · Next.js · TypeScript', description: 'Responsive web experiences, from polished interfaces to production-ready services.' },
  { title: 'Mobile apps', type: '02 / MOBILE', stack: 'React Native · JavaScript', description: 'Cross-platform mobile applications with thoughtful interactions and native integrations.' },
  { title: 'Backend systems', type: '03 / BACKEND', stack: 'Node.js · Python', description: 'Reliable APIs and backend services designed to support end-to-end products.' },
  { title: 'AI features', type: '04 / AI', stack: 'AI integrations · Automation', description: 'Practical AI-powered features and automated workflows integrated into applications.' }
];
const email = 'work.prathamdeveloper@gmail.com';
function Icon({ name, size = 20 }) {
  const paths = {
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>,
    moon: <path d="M20 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 11 11Z"/>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
    diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
    left: <path d="m15 5-7 7 7 7"/>,
    right: <path d="m9 5 7 7-7 7"/>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id); }, []);
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(now);
  const [h, m, s] = time.split(':').map(Number);
  return <div className="clock">
    <div className="clock-label"><span className="live-dot"/> LOCAL TIME <span> / IST</span></div>
    <div className="clock-face" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        {Array.from({length: 60}, (_, i) => <line key={i} x1="100" x2="100" y1={i % 5 === 0 ? 8 : 12} y2={i % 5 === 0 ? 22 : 17} transform={`rotate(${i * 6} 100 100)`} stroke="currentColor" strokeWidth={i % 5 === 0 ? 2 : 1}/>)}
        <g stroke="currentColor" strokeLinecap="round">
          <line x1="100" y1="105" x2="100" y2="53" strokeWidth="5" transform={`rotate(${(h % 12 + m / 60) * 30} 100 100)`}/>
          <line x1="100" y1="109" x2="100" y2="33" strokeWidth="3" transform={`rotate(${(m + s / 60) * 6} 100 100)`}/>
          <line x1="100" y1="115" x2="100" y2="25" stroke="#ff5610" strokeWidth="1.6" transform={`rotate(${s * 6} 100 100)`}/>
          <circle cx="100" cy="100" r="4" fill="currentColor"/>
        </g>
      </svg>
    </div>
    <div className="digital">{time.slice(0,5)}<small>:{time.slice(6)}</small></div>
    <div className="location">Surat, Gujarat, India</div>
  </div>;
}
// An original, projected point-cloud sculpture. Canvas keeps this effect lightweight.
function Sculpture() {
  const canvas = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame, width = 0, height = 0;
    const resize = () => {
      const rect = el.getBoundingClientRect();
      width = rect.width; height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = width * dpr; el.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el); resize();
    const points = [];
    for (let i = 0; i < 160; i++) for (let j = 0; j < 48; j++) {
      const u = i / 160 * Math.PI * 2, v = j / 48 * Math.PI * 2;
      const r = 1.42 + .13 * Math.cos(3*u) + .48 * Math.cos(v);
      points.push([r * Math.cos(u), r * Math.sin(u), .48 * Math.sin(v) + .24 * Math.sin(3*u)]);
    }
    let start = performance.now();
    function draw(t) {
      if (!width || !height) { frame = requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, width, height);
      const elapsed = reduced.matches ? 0 : (t - start) / 1000;
      const a = .75 + Math.sin(elapsed * .32) * .17 + pointer.current.y * .22;
      const b = -.48 + Math.sin(elapsed * .24) * .24 + pointer.current.x * .24;
      const scale = Math.min(width / 4.5, height / 3.7);
      const projected = points.map(([x,y,z]) => {
        const yy = y*Math.cos(a)-z*Math.sin(a), zz = y*Math.sin(a)+z*Math.cos(a);
        const xx = x*Math.cos(b)+zz*Math.sin(b), z2 = -x*Math.sin(b)+zz*Math.cos(b);
        const p = 5.5/(5.5-z2);
        return [width/2 + xx*scale*p, height/2 + yy*scale*p, z2, p];
      }).sort((p,q) => p[2]-q[2]);
      for (const [x,y,z,p] of projected) {
        ctx.beginPath(); ctx.arc(x,y, Math.max(.65, scale*.010*p), 0, Math.PI*2);
        ctx.fillStyle = `rgba(25, 9, 2, ${Math.min(.94, .34 + (z+1.8)*.17)})`; ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, []);
  return <canvas ref={canvas} className="sculpture" aria-label="Animated abstract orbital sculpture" role="img"
    onPointerMove={e => { const r=e.currentTarget.getBoundingClientRect(); pointer.current={x:(e.clientX-r.left)/r.width*2-1,y:(e.clientY-r.top)/r.height*2-1}; }}
    onPointerLeave={() => { pointer.current={x:0,y:0}; }}/>;
}
function App() {
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('portfolio-theme') === 'dark'; } catch { return false; } });
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false); 
  const [expanded, setExpanded] = useState(0);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);
  useEffect(() => { if (!copied) return; const id=setTimeout(()=>setCopied(false), 2500); return ()=>clearTimeout(id); }, [copied]);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); }
    catch { window.location.href = 'mailto:' + email; }
  }
  const change = n => setActive(i => (i+n+areas.length)%areas.length);
  return <div className="frame">
    <header className="header">
      <a className="brand" href="#home"><span className="brand-mark">PM<span>.</span></span><span className="brand-name">Pratham Makwana</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <button className="theme" onClick={()=>setDark(d=>!d)} aria-label={dark?'Switch to light theme':'Switch to dark theme'}><Icon name={dark?'moon':'sun'}/><span>{dark?'Dark':'Light'}</span></button>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="intro-panel">
          <div className="intro-top"><span>PORTFOLIO / 2026</span><span>✳</span></div>
          <div className="intro-content">
            <p className="eyebrow"><span className="line"/> SOFTWARE DEVELOPER</p>
            <h1>Pratham<br/>Makwana<span className="period">.</span></h1>
            <p className="intro-text">I build thoughtful web, mobile and backend experiences.</p>
            <a href="#about" className="text-link">About me <Icon name="diagonal" size={16}/></a>
          </div>
          <Clock/>
        </div>
        <div className="art-panel">
          <div className="art-top"><span>EXPLORER / {String(active+1).padStart(2,'0')}</span><span>PM ©</span></div>
          <div className="orbit" aria-hidden="true"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-ring ring-three"/><span className="cross cross-one">+</span><span className="cross cross-two">+</span></div>
          <Sculpture/>
          <div className="dial" aria-label="Focus area dial">
            {areas.map((a,i)=><button key={a.type} className={i===active?"dial-stop chosen":"dial-stop"} style={{"--angle": i*90 + "deg"}} onClick={()=>setActive(i)} aria-label={a.title} aria-pressed={i===active}>{String(i+1).padStart(2,"0")}</button>)}
          </div>
          <div className="art-bottom">
            <div className="selection" key={active}><span className="mono">{areas[active].type}</span><h2>{areas[active].title}</h2></div>
            <div className="arrows"><button onClick={()=>change(-1)} aria-label="Previous focus area"><Icon name="left"/></button><button onClick={()=>change(1)} aria-label="Next focus area"><Icon name="right"/></button></div>
          </div>
          <div className="steps" aria-label="Select focus area">{areas.map((a,i)=><button key={a.type} className={i===active?'active':''} onClick={()=>setActive(i)} aria-label={a.title} aria-pressed={i===active}/>)}</div>
        </div>
      </section>
      <section className="section work" id="work">
        <div className="section-kicker">01 / WORK</div><h2>Areas of focus<span className="period">.</span></h2>
        <div className="work-list">{areas.map((a,i)=><article className={active===i?'work-row selected':'work-row'} key={a.type}>
          <button onClick={()=>{setActive(i); setExpanded(v=>v===i ? -1 : i);}} aria-expanded={expanded===i}><span className="mono">{String(i+1).padStart(2,'0')}</span><strong>{a.title}</strong><span className="row-icon">{expanded===i?'−':'+'}</span></button>
          {expanded===i&&<div className="row-detail"><p>{a.description}</p><span className="mono">{a.stack}</span></div>}
        </article>)}</div>
      </section>
      <section className="section about" id="about"><div className="section-kicker">02 / ABOUT</div><h2>Behind the work<span className="period">.</span></h2><p>I’m Pratham, a software developer working across React, Next.js, React Native and Node.js. I enjoy taking products from interface through backend, including native integrations, AI features and automated releases.</p><div className="tags">{['React','Next.js','React Native','TypeScript','JavaScript','Python','Node.js'].map(s=><span key={s}>{s}</span>)}</div></section>
      <section className="section contact" id="contact"><div className="section-kicker">03 / CONTACT</div><h2>Let’s connect<span className="period">.</span></h2><a className="contact-email" href={'mailto:'+email}>{email} <Icon name="diagonal"/></a><button className="copy" onClick={copyEmail}>{copied?'Copied!':'Copy email'}</button><span className="sr-only" role="status">{copied?'Email copied':''}</span></section>
    </main>
    <footer><span>© Pratham Makwana</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);



