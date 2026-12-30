import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import './style.css';

const areas = [
  { title: 'Web applications', type: 'Web development', stack: 'React · Next.js · TypeScript', description: 'Responsive web experiences, from polished interfaces to production-ready services.' },
  { title: 'Mobile apps', type: 'Mobile development', stack: 'React Native · JavaScript', description: 'Cross-platform mobile applications with thoughtful interactions and native integrations.' },
  { title: 'Backend systems', type: 'Backend development', stack: 'Node.js · Python', description: 'Reliable APIs and backend services designed to support end-to-end products.' },
  { title: 'AI features', type: 'AI integrations', stack: 'AI integrations · Automation', description: 'Practical AI-powered features and automated workflows integrated into applications.' }
];
const email = 'work.prathamdeveloper@gmail.com';
const skills = ['React','Next.js','React Native','TypeScript','JavaScript','Python','Node.js'];
const socials = [
  ['LinkedIn', 'https://www.linkedin.com/in/pratham-makwana/'],
  ['LeetCode', 'https://leetcode.com/u/Pratham-Makwana/']
];
function Arrow({ diagonal = false }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d={diagonal?'M6 18 18 6M8 6h10v10':'M5 12h14m-6-6 6 6-6 6'}/></svg>;
}
function AboutArrow() {
  const path = <path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.4"/>;
  return <span className="about-arrow" aria-hidden="true">
    <svg className="about-arrow-current" viewBox="0 0 16 16" width="14" height="14" focusable="false">{path}</svg>
    <svg className="about-arrow-next" viewBox="0 0 16 16" width="14" height="14" focusable="false">{path}</svg>
  </span>;
}
const timeFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
function OrbitClock({ dark }) {
  const [now, setNow] = useState(() => new Date());
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    let timer;
    const tick = () => {
      setNow(new Date());
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    update();
    return () => observer.disconnect();
  }, []);

  const [hour, minute, second] = timeFormat.format(now).split(':');
  const sec = Number(second);
  const cx = size.w / 2;
  const cy = size.h / 2;
  const radius = Math.max(0, Math.min(size.w, size.h) / 2 - 20);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !size.w || !size.h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size.w * dpr);
    canvas.height = Math.round(size.h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size.w, size.h);
    ctx.strokeStyle = dark ? 'rgba(254, 243, 238, 0.16)' : 'rgba(26, 9, 2, 0.14)';
    ctx.lineWidth = 1;
    const rayOuter = Math.max(0, radius - 14);
    for (let i = 0; i <= sec; i++) {
      const angle = Math.PI + (sec - i) * (Math.PI / 30);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + rayOuter * cos, cy + rayOuter * sin);
      ctx.stroke();
    }
  }, [size.w, size.h, sec, cx, cy, radius, dark]);

  const chars = [hour[0], hour[1], '\u00A0', ':', '\u00A0', minute[0], minute[1]];

  return <div ref={boxRef} className="orbit-clock" role="img" aria-label={`India time ${hour}:${minute}:${second}`} style={{ '--orbit-fs': '10px' }}>
    <canvas ref={canvasRef} className="orbit-lines" aria-hidden="true"/>
    <div className="orbit-center" aria-hidden="true">
      {chars.map((ch, idx) => <span key={idx} className={'orbit-ch' + (ch === ':' ? ' is-colon' : '')}>
        <span className="orbit-ch-in">{ch}</span>
      </span>)}
    </div>
    {radius > 0 && Array.from({ length: sec + 1 }, (_, i) => {
      const angle = Math.PI + (sec - i) * (Math.PI / 30);
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      return <span key={i} className="orbit-sec" style={{
        transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px) translate(-50%, -50%)`,
        opacity: 1
      }}>{String(i).padStart(2, '0')}</span>;
    })}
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


function currentPage() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (['work', 'about', 'contact'].includes(path)) return path;
  const hash = window.location.hash.slice(1).toLowerCase();
  return ['work', 'about', 'contact'].includes(hash) ? hash : 'work';
}
function App() {
  const [page, setPage] = useState(currentPage);
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('portfolio-theme') === 'dark'; } catch { return false; } });
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const onPopState = () => setPage(currentPage());
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);
  function navigate(e, targetPage) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const nextPath = targetPage === 'work' ? '/' : '/' + targetPage;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPage(targetPage);
  }
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);
  useEffect(() => { if (!copied) return; const id = setTimeout(()=>setCopied(false), 2500); return ()=>clearTimeout(id); }, [copied]);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); }
    catch { window.location.href = 'mailto:' + email; }
  }
  const change = n => setActive(i => (i+n+areas.length)%areas.length);
  return <main className="portfolio">
    <section className="clock-panel" aria-label="Local clock">
      <div className="clock-location">SURAT, INDIA <span> / IST</span></div>
      <OrbitClock dark={dark}/>
      <div className="clock-controls">
        <button onClick={()=>setDark(d=>!d)} aria-pressed={dark}>INVERT COLOR</button>
        <span>PM<span className="period">.</span> / PORTFOLIO</span>
      </div>
    </section>
    <section className={'right-panel ' + (page === 'work' ? 'work-panel' : page === 'about' ? 'detail-panel about-panel' : 'detail-panel')}>
      <header className="panel-header">
        <nav aria-label="Portfolio navigation">
          {['work','about','contact'].map(p=><a key={p} href={p==='work'?'/':'/'+p} draggable="false" onClick={e=>navigate(e,p)} aria-current={page===p?'page':undefined}>{p}</a>)}
        </nav>
        <a className="header-email" href={'mailto:'+email}>{email} <Arrow diagonal/></a>
      </header>
      {page === 'work' ? <>
        <Sculpture/>
        <div className="work-content" key={active}>
          <span className="work-type">{areas[active].type}</span>
          <h1>{areas[active].title}</h1>
          <p>{areas[active].description}</p>
        </div>
        <div className="work-controls">
          <span className="work-index">{String(active+1).padStart(2,'0')} / {String(areas.length).padStart(2,'0')}</span>
          <div className="work-buttons">
            <button onClick={()=>change(-1)} aria-label="Previous focus area">←</button>
            <div className="work-steps">{areas.map((a,i)=><button key={a.title} onClick={()=>setActive(i)} aria-label={a.title} aria-pressed={active===i}/>)}</div>
            <button onClick={()=>change(1)} aria-label="Next focus area">→</button>
          </div>
        </div>
      </> : page === 'about' ? <div className="about-scroll" key="about">
        <div className="about-row about-head">
          <span aria-hidden="true"/>
          <h1 className="about-title">A bit more<br/>about myself<span className="period">.</span></h1>
        </div>
        <div className="about-row">
          <p className="about-label">Info</p>
          <div className="about-copy">
            <p>I’m Pratham Makwana, a software developer based in Surat, India.</p>
            <p>I build web, mobile and backend applications with React, Next.js, React Native and Node.js — working across interfaces, native integrations, AI features and automated releases.</p>
          </div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Focus</p>
          <div className="about-exp">
            {areas.map(a=><div className="about-exp-item" key={a.title}>
              <span className="about-exp-year">{a.title}</span>
              <span className="about-exp-co">{a.stack}</span>
            </div>)}
          </div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Capabilities</p>
          <div className="about-list">
            {skills.map(s=><span key={s}>{s}</span>)}
          </div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Let’s talk</p>
          <div className="about-links">
            <a href={'mailto:'+email}><span>{email}</span><AboutArrow/></a>
          </div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Social</p>
          <div className="about-links">
            {socials.map(([label, href])=><a key={label} href={href} target="_blank" rel="noopener noreferrer me"><span>{label}</span><AboutArrow/></a>)}
          </div>
        </div>
      </div> : <div className="detail-content" key="contact">
        <span className="detail-kicker">03 / CONTACT</span>
        <h1>Let’s connect<span className="period">.</span></h1>
        <p>For projects, collaborations or a quick hello.</p>
        <a className="email-link" href={'mailto:'+email}>{email} <Arrow diagonal/></a>
        <button className="copy-button" onClick={copyEmail}>{copied?'Copied!':'Copy email'}</button>
        <span className="sr-only" role="status">{copied?'Email copied':''}</span>
      </div>}
    </section>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);



