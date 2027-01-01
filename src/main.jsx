import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import './style.css';
import bgMusic from './assets/the-earth-prelude.m4a';
import atomicHabitsCover from './assets/books/atomic-habits.jpg';
import masteryCover from './assets/books/mastery.jpg';
import coverLinks from './coverLinks.json';

const books = [
  { title: 'Atomic Habits', author: 'James Clear', cover: atomicHabitsCover },
  { title: 'Mastery', author: 'Robert Greene', cover: masteryCover }
];

const coverArtModules = import.meta.glob('./assets/**/*.{webp,jpg,jpeg,png}', { eager: true, import: 'default' });
const coverArtsByArtist = {};
function cleanReleaseTitle(file) {
  return file
    .replace(/\.(webp|jpg|jpeg|png)$/i, '')
    .replace(/\.(jpg|jpeg|png)$/i, '')
    .replace(/^(AZR|DL91)\d+[-_]+/i, '')
    .replace(/[-_](11zon|scaled|final|artwork|cover|art|png|jpg|single|ep)$/gi, '')
    .replace(/[-_](11zon|scaled|final|artwork|cover|art|png|jpg)$/gi, '')
    .replace(/-\d{4}$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
Object.entries(coverArtModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .forEach(([path, src]) => {
    if (path.includes('/books/')) return;
    const parts = path.split('/');
    const artist = parts[parts.length - 2] || 'music';
    const file = parts[parts.length - 1];
    const artistLabel = artist.replace(/-/g, ' ');
    const title = cleanReleaseTitle(file);
    const query = `${artistLabel} ${title}`.trim();
    const appleUrl = coverLinks[`${artist}/${file}`] || `https://music.apple.com/in/search?term=${encodeURIComponent(query)}`;
    const spotifyUrl = `https://open.spotify.com/search/${encodeURIComponent(query)}`;
    const youtubeUrl = `https://music.youtube.com/search?q=${encodeURIComponent(query)}`;
    (coverArtsByArtist[artist] ||= []).push({
      src,
      alt: `${artistLabel} - ${title}`,
      label: `${artistLabel} · ${title}`,
      spotifyUrl,
      youtubeUrl,
      appleUrl
    });
  });
const artistBuckets = Object.values(coverArtsByArtist);
const coverArts = [];
const maxBucket = Math.max(0, ...artistBuckets.map((b) => b.length));
for (let i = 0; i < maxBucket; i++) {
  for (const bucket of artistBuckets) {
    if (bucket[i]) coverArts.push(bucket[i]);
  }
}
const coverArtRows = [[], [], []];
coverArts.forEach((art, idx) => {
  coverArtRows[idx % 3].push(art);
});

const projects = [
  {
    title: 'Recruiting Automation SaaS',
    type: 'Web & Serverless',
    year: '2025 — Present',
    category: 'Web Application / AI Pipeline',
    role: 'Software Engineer · La Net Team',
    stack: 'React · Redux Toolkit · Node.js · Firebase · DeepSeek · Stripe',
    description: 'Multi-tenant recruiting automation platform with a 7-step serverless LLM pipeline supporting 30–120+ leads per day per paid account.',
    highlights: [
      'Built 14 React feature modules (campaigns, inbox, CRM, subscriptions, admin) with Redux Toolkit, RTK Query, and Google OAuth.',
      'Integrated 10 third-party APIs (OpenAI, DeepSeek, Apollo, Apify, Instantly, Stripe) with admin-editable Firestore prompts.',
      'Eliminated cross-campaign query fan-out via precomputed webhook rollups (7–30 reads) and gated GitHub Actions CI/CD.'
    ]
  },
  {
    title: 'Event Mobile Apps',
    type: 'Mobile Development',
    year: '2025 — Present',
    category: 'iOS & Android Apps',
    role: 'Software Engineer · La Net Team',
    stack: 'React Native · Firebase · Socket.IO · Fastlane · Native iOS SDK',
    description: 'Cross-platform event apps published to Google Play and the App Store with facial-recognition check-in, live feeds, and badge printing.',
    highlights: [
      'Shipped attendee check-in/check-out, facial recognition, and live session workflows to Google Play and the App Store.',
      'Implemented real-time feeds, comments, likes, and deep linking via Firebase and Socket.IO.',
      'Built a native iOS SDK bridge for Epson ColorWorks CW-C4000 badge printing alongside AirPrint.'
    ]
  },
  {
    title: 'Karma Realtors',
    type: 'Real Estate Marketplace',
    year: '2025',
    category: 'Mobile Application',
    role: 'React Native Developer',
    stack: 'React Native · TypeScript · TanStack Query · Axios · MMKV · Firebase',
    description: 'iOS and Android real estate marketplace across 21 screen modules with Reels, 360° virtual tours, maps, and four role-based dashboards.',
    highlights: [
      'Built an Axios + MMKV networking layer with queued JWT rotation to prevent token-refresh race conditions across 401s.',
      'Enabled OTA updates with Hot Updater, forced-update checks, universal deep linking, and FCM push notifications.',
      'Automated Play Store and TestFlight releases via Fastlane and GitHub Actions.'
    ]
  },
  {
    title: 'AgriCare AI',
    type: 'AI Mobile Platform',
    year: '2025',
    category: 'Mobile & GenAI',
    role: 'React Native Developer',
    stack: 'React Native · GenAI Image Analysis · OTP · Apple & Google Sign-In',
    description: 'GenAI animal health platform that scores livestock health from photos, flags anomalies, and works offline with automatic sync.',
    highlights: [
      'Built GenAI photo analysis scoring animal health, flagging anomalies, and recommending actions.',
      'Implemented OTP and Apple/Google Sign-In with offline validation and automatic uploads on reconnect.'
    ]
  }
];
const email = 'work.prathamdeveloper@gmail.com';
const skills = [
  'TypeScript', 'JavaScript', 'Python', 'React.js', 'Next.js', 'React Native',
  'Node.js', 'Express.js', 'FastAPI', 'Firebase', 'GCP / Pub/Sub', 'OpenAI & DeepSeek',
  'Stripe', 'Docker / CI/CD'
];
const experiences = [
  ['Jan 2025 — Present', 'Software Engineer · La Net Team Software Solutions Pvt. Ltd.']
];
const education = [
  ['2023 — 2025', 'Master of Computer Applications (MCA) · Parul University'],
  ['2020 — 2023', 'Bachelor of Computer Applications (BCA) · VNSGU, Surat']
];
const socials = [
  ['LinkedIn', 'https://www.linkedin.com/in/pratham-makwana/'],
  ['LeetCode', 'https://leetcode.com/u/Pratham-Makwana/']
];
function Arrow({ diagonal = false }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d={diagonal?'M6 18 18 6M8 6h10v10':'M5 12h14m-6-6 6 6-6 6'}/></svg>;
}
function CoverArtMarquee() {
  const [selectedArt, setSelectedArt] = useState(null);
  return (
    <div className="cover-marquee" aria-label="Music cover art gallery">
      <div className="cover-marquee-tracks">
        {coverArtRows.map((row, rowIdx) => (
          <div
            className="cover-marquee-row"
            key={rowIdx}
            style={{ '--marquee-duration': `${58 + rowIdx * 7}s` }}
          >
            <div className="cover-marquee-track">
              {[...row, ...row].map((art, i) => (
                <button
                  type="button"
                  className="cover-art-card"
                  key={`${rowIdx}-${i}`}
                  onClick={() => setSelectedArt(art)}
                  aria-label={i < row.length ? `Open ${art.alt}` : undefined}
                  aria-hidden={i >= row.length || undefined}
                  tabIndex={i >= row.length ? -1 : undefined}
                >
                  <img
                    src={art.src}
                    alt={i < row.length ? art.alt : ''}
                    loading="eager"
                    decoding="async"
                    draggable="false"
                  />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {selectedArt && (
        <div className="music-listen-bar" role="region" aria-label="Listen on platform">
          <span className="music-listen-title">{selectedArt.label}</span>
          <div className="music-listen-links">
            <a href={selectedArt.spotifyUrl} target="_blank" rel="noopener noreferrer">Spotify</a>
            <a href={selectedArt.youtubeUrl} target="_blank" rel="noopener noreferrer">YT Music</a>
            <a href={selectedArt.appleUrl} target="_blank" rel="noopener noreferrer">Apple Music</a>
            <button type="button" className="music-listen-close" onClick={() => setSelectedArt(null)} aria-label="Close">×</button>
          </div>
        </div>
      )}
    </div>
  );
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
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame, width = 0, height = 0, nextW = 0, nextH = 0;
    const resize = () => {
      const rect = el.getBoundingClientRect();
      nextW = rect.width;
      nextH = rect.height;
    };
    const onMove = e => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      target.current = {
        x: Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)),
        y: Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1))
      };
    };
    const onLeave = () => { target.current = { x: 0, y: 0 }; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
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
      if (!nextW || !nextH) { frame = requestAnimationFrame(draw); return; }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.round(nextW * dpr), ph = Math.round(nextH * dpr);
      if (el.width !== pw || el.height !== ph) {
        el.width = pw; el.height = ph;
      }
      width = nextW; height = nextH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      pointer.current.x += (target.current.x - pointer.current.x) * 0.08;
      pointer.current.y += (target.current.y - pointer.current.y) * 0.08;
      const elapsed = reduced.matches ? 0 : (t - start) / 1000;
      const a = .75 + Math.sin(elapsed * .32) * .17 + pointer.current.y * .28;
      const b = -.48 + Math.sin(elapsed * .24) * .24 + pointer.current.x * .32;
      const scale = Math.min(width / 4.5, height / 4.2);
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
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);
  return <canvas ref={canvas} className="sculpture" aria-label="Animated abstract orbital sculpture" role="img"/>;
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
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileClock, setMobileClock] = useState(false);
  const [aboutTab, setAboutTab] = useState('music');
  const [soundOn, setSoundOn] = useState(true);
  const audioRef = useRef(null);
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('portfolio-theme') === 'dark'; } catch { return false; } });
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!soundOn) {
      audioRef.current?.pause();
      return;
    }
    if (!audioRef.current) {
      const audio = new Audio(bgMusic);
      audio.loop = true;
      audio.volume = 0.35;
      audioRef.current = audio;
    }
    const tryPlay = () => audioRef.current?.play().catch(() => {});
    tryPlay();

    const unlock = () => {
      if (audioRef.current?.paused) tryPlay();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [soundOn]);
  useEffect(() => () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  }, []);
  useEffect(() => {
    const onPopState = () => {
      setPage(currentPage());
      setSelectedProject(null);
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);
  useEffect(() => {
    if (selectedProject === null) return;
    const onKey = e => { if (e.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);
  function navigate(e, targetPage) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const nextPath = targetPage === 'work' ? '/' : '/' + targetPage;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setSelectedProject(null);
    setMobileMenu(false);
    setMobileClock(false);
    setPage(targetPage);
  }
  const themeTimerRef = useRef(null);
  function toggleTheme() {
    const nextDark = !dark;
    const root = document.documentElement;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || prefersReduced) {
      root.classList.add('theme-transition');
      setDark(nextDark);
      clearTimeout(themeTimerRef.current);
      themeTimerRef.current = window.setTimeout(() => root.classList.remove('theme-transition'), 500);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => {
        setDark(nextDark);
      });
      root.dataset.theme = nextDark ? 'dark' : 'light';
    });
  }
  useEffect(() => () => clearTimeout(themeTimerRef.current), []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#201f1e' : '#fff9f7');
    try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);
  useEffect(() => { if (!copied) return; const id = setTimeout(()=>setCopied(false), 2500); return ()=>clearTimeout(id); }, [copied]);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); }
    catch { window.location.href = 'mailto:' + email; }
  }
  const change = n => setActive(i => (i+n+projects.length)%projects.length);
  const activeProj = selectedProject !== null && page === 'work' ? projects[selectedProject] : null;
  return <main className="portfolio">
    <section className={'clock-panel' + (activeProj ? ' is-project' : page === 'about' ? ' is-about' : '')} aria-label={activeProj ? activeProj.title + ' details' : page === 'about' ? 'Seedhe Maut cover art gallery' : 'Local clock'}>
      {activeProj ? <div className="project-detail-scroll" key={activeProj.title}>
        <h1 className="mobile-project-title">{activeProj.title}</h1>
        <div className="about-row">
          <p className="about-label">Info</p>
          <div className="about-copy"><p>{activeProj.description}</p></div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Category</p>
          <div className="about-copy"><p>{activeProj.category}</p></div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Role</p>
          <div className="about-copy"><p>{activeProj.role}</p></div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Stack</p>
          <div className="about-copy"><p>{activeProj.stack}</p></div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Key deliverables</p>
          <div className="about-copy">
            <ul className="project-deliverables">
              {activeProj.highlights.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
          </div>
        </div>
      </div> : page === 'about' ? <>
        <header className="panel-header left-panel-header">
          <nav aria-label="Music and book tabs">
            {['music', 'book'].map((tab) => (
              <button
                key={tab}
                type="button"
                className="left-tab-btn"
                onClick={() => setAboutTab(tab)}
                aria-current={aboutTab === tab ? 'page' : undefined}
              >
                {tab}
              </button>
            ))}
          </nav>
        </header>
        {aboutTab === 'music' ? (
          <CoverArtMarquee />
        ) : (
          <div className="book-panel-body" key="book">
            <div className="book-grid">
              {books.map((book) => (
                <div className="book-card" key={book.title}>
                  <div className="book-cover">
                    <img src={book.cover} alt={`${book.title} by ${book.author}`} draggable="false" />
                  </div>
                  <div className="book-meta">
                    <p className="book-title">{book.title}</p>
                    <p className="book-author">{book.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </> : <>
        <div className="clock-location">SURAT, INDIA <span> / IST</span></div>
        <OrbitClock dark={dark}/>
      </>}
      <div className="clock-controls">
        <button onClick={toggleTheme} aria-pressed={dark}>INVERT COLOR</button>
        <button type="button" className="clock-sound" onClick={()=>setSoundOn(s=>!s)} aria-pressed={soundOn} aria-label={soundOn ? 'Mute sound' : 'Enable sound'}>
          <span>SOUND</span>
          <svg width="20" height="20" viewBox="7 7 11 11" fill="none" stroke="currentColor" strokeWidth="0.6" aria-hidden="true">
            {soundOn ? <path d="M8.5 12.5Q9.8 9.5 11 12.5T13.5 12.5T16.5 12.5"/> : <path d="M8.5 12.5L16.5 12.5"/>}
          </svg>
        </button>
      </div>
      {activeProj && <button className="project-close mobile-project-close" onClick={()=>setSelectedProject(null)} aria-label="Close project details">×</button>}
    </section>
    <section className={'right-panel ' + (page === 'work' ? 'work-panel' : page === 'about' ? 'detail-panel about-panel' : 'detail-panel')}>
      <header className="panel-header">
        <nav aria-label="Portfolio navigation">
          {['work','about','contact'].map(p=><a key={p} href={p==='work'?'/':'/'+p} draggable="false" onClick={e=>navigate(e,p)} aria-current={page===p?'page':undefined}>{p}</a>)}
        </nav>
        <a className="header-email" href={'mailto:'+email}><span>{email}</span><AboutArrow/></a>
      </header>
      {mobileClock && <div className="mobile-clock-screen" role="dialog" aria-label="Local clock">
        <div className="clock-location">SURAT, INDIA <span> / IST</span></div>
        <div className="mobile-clock-face"><OrbitClock dark={dark}/></div>
      </div>}
      {page === 'work' ? (activeProj ? <div className="project-showcase" key={activeProj.title}>
        <Sculpture/>
        <div className="work-content project-showcase-title">
          <span className="work-type">{activeProj.type}</span>
          <h1>{activeProj.title}</h1>
          <p className="mobile-only-desc">{activeProj.description}</p>
        </div>
        <button className="project-close" onClick={()=>setSelectedProject(null)} aria-label="Close project details">×</button>
      </div> : <>
        <Sculpture/>
        <div className="work-content" key={active}>
          <span className="work-type">{projects[active].type}</span>
          <h1><button className="work-title-btn" onClick={()=>setSelectedProject(active)}>{projects[active].title}</button></h1>
          <p>{projects[active].description}</p>
          <button className="work-open" onClick={()=>setSelectedProject(active)}><span>View project</span><AboutArrow/></button>
        </div>
        <div className="work-controls">
          <span className="work-index">{String(active+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span>
          <div className="work-buttons">
            <button onClick={()=>change(-1)} aria-label="Previous project">←</button>
            <div className="work-steps">{projects.map((p,i)=><button key={p.title} onClick={()=>setActive(i)} aria-label={p.title} aria-pressed={active===i}/>)}</div>
            <button onClick={()=>change(1)} aria-label="Next project">→</button>
          </div>
        </div>
      </>) : page === 'about' ? <div className="about-scroll" key="about">
        <div className="about-row about-head">
          <span aria-hidden="true"/>
          <h1 className="about-title">A bit more<br/>about myself<span className="period">.</span></h1>
        </div>
        <div className="about-row">
          <p className="about-label">Info</p>
          <div className="about-copy">
            <p>I’m Pratham Makwana, a Software Engineer based in Surat, India.</p>
            <p>I ship AI-powered products across web, mobile, and backend — from multi-stage LLM pipelines and multi-tenant SaaS to React Native apps published on Google Play and the App Store.</p>
          </div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Experience</p>
          <div className="about-exp">
            {experiences.map(([year, role])=><div className="about-exp-item" key={year}>
              <span className="about-exp-year">{year}</span>
              <span className="about-exp-co">{role}</span>
            </div>)}
          </div>
        </div>
        <div className="about-row about-divider-row"><span aria-hidden="true"/><hr className="about-line"/></div>
        <div className="about-row">
          <p className="about-label">Projects</p>
          <div className="about-exp">
            {projects.map((p,i)=><div className="about-exp-item" key={p.title}>
              <button className="about-project-link" onClick={()=>{ setPage('work'); setActive(i); setSelectedProject(i); window.history.pushState({}, '', '/'); }}>{p.title}</button>
              <span className="about-exp-co">{p.type} · {p.year}</span>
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
          <p className="about-label">Education</p>
          <div className="about-exp">
            {education.map(([year, deg])=><div className="about-exp-item" key={year}>
              <span className="about-exp-year">{year}</span>
              <span className="about-exp-co">{deg}</span>
            </div>)}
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
    {mobileMenu && <div className="mobile-nav-veil" onClick={()=>setMobileMenu(false)} aria-hidden="true"/>}
    <nav className={'mobile-nav' + (mobileMenu ? ' is-open' : '')} aria-label="Mobile navigation">
      <div className="mobile-nav-card">
        {mobileMenu && <div className="mobile-nav-sheet">
          <ul className="mobile-nav-list">
            {['work','about','contact'].map(p=><li key={p}>
              <a className="mobile-nav-item" href={p==='work'?'/':'/'+p} draggable="false" onClick={e=>navigate(e,p)} aria-current={!mobileClock && page===p?'page':undefined}>
                {p[0].toUpperCase()+p.slice(1)}
              </a>
            </li>)}
          </ul>
          <p className="mobile-nav-talk">LET’S TALK</p>
          <a className="mobile-nav-email" href={'mailto:'+email}><span>{email}</span><AboutArrow/></a>
          <div className="mobile-nav-rule"/>
        </div>}
        <div className="mobile-nav-bar">
          <button className="mobile-nav-toggle" onClick={()=>setMobileMenu(m=>!m)} aria-expanded={mobileMenu} aria-label="Toggle navigation menu">
            <svg className="mobile-nav-menu-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              {[2,8,14].map(y=>[2,8,14].map(x=><circle key={`${x}-${y}`} cx={x} cy={y} r="1.3"/>))}
            </svg>
            <span className="mobile-nav-label">{mobileClock ? 'CLOCK' : page.toUpperCase()}</span>
          </button>
          <div className="mobile-nav-squares">
            <button type="button" className="mobile-nav-square" onClick={()=>{ setMobileClock(true); setMobileMenu(false); }} aria-label="Clock" aria-current={mobileClock ? 'page' : undefined}>
              <svg className="mobile-nav-clock-icon" width="21" height="21" viewBox="0 0 21 21" fill="none" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="10" stroke="currentColor"/>
                <path d="M10.5 10.5V3.43" stroke="currentColor" transform="rotate(276 10.5 10.5)"/>
                <path d="M10.5 10.5V4.5" stroke="var(--accent)" transform="rotate(83 10.5 10.5)"/>
                <circle cx="10.5" cy="10.5" r="0.75" fill="currentColor"/>
              </svg>
            </button>
            <button type="button" className="mobile-nav-square mobile-nav-invert" onClick={toggleTheme} aria-pressed={dark} aria-label={dark ? 'Switch to light colours' : 'Switch to dark colours'}>
              <svg className="mobile-nav-invert-icon" width="22" height="13.2" viewBox="0 0 25 15" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <defs><clipPath id="day-night-r1"><rect data-clip="true" x="-2" y="-14" width="29" height={dark ? 27.6 : 27}/></clipPath></defs>
                <g clipPath="url(#day-night-r1)">
                  <g style={{
                    transform: dark ? 'translateY(4.6px)' : 'translateY(0)',
                    opacity: dark ? 0 : 1,
                    transition: 'transform .42s cubic-bezier(.22,1,.36,1), opacity .28s ease'
                  }}>
                    <path data-disc="true" vectorEffect="non-scaling-stroke" d="M8.9 13A3.6 3.6 0 0 1 16.1 13"/>
                    <path data-ray="true" vectorEffect="non-scaling-stroke" d="M7.48 13.89L4.33 14.44" style={{ opacity: 0 }}/>
                    <path data-ray="true" vectorEffect="non-scaling-stroke" d="M7.57 11.68L2.74 10.39" style={{ opacity: 0.833333 }}/>
                    <path data-ray="true" vectorEffect="non-scaling-stroke" d="M8.59 9.72L6.14 7.66" style={{ opacity: 0.55 }}/>
                    <path data-ray="true" vectorEffect="non-scaling-stroke" d="M10.34 8.38L8.23 3.85" style={{ opacity: 1 }}/>
                    <path data-ray="true" vectorEffect="non-scaling-stroke" d="M12.50 7.90L12.50 4.70" style={{ opacity: 0.55 }}/>
                    <path data-ray="true" vectorEffect="non-scaling-stroke" d="M14.66 8.38L16.77 3.85" style={{ opacity: 1 }}/>
                    <path data-ray="true" vectorEffect="non-scaling-stroke" d="M16.41 9.72L18.86 7.66" style={{ opacity: 0.55 }}/>
                    <path data-ray="true" vectorEffect="non-scaling-stroke" d="M17.43 11.68L22.26 10.39" style={{ opacity: 0.833333 }}/>
                  </g>
                  <path data-moon="true" d="M9.95 1.24A6 6 0 1 0 16.43 8.61A5 5 0 0 1 9.95 1.24Z" vectorEffect="non-scaling-stroke" style={{
                    transformBox: 'view-box', transformOrigin: '10.6px 7.2px',
                    transform: dark ? 'translate(1.2px, -0.8px) rotate(0deg) scale(1.17)' : 'translate(1.2px, 14.2px) rotate(0deg) scale(1.17)',
                    opacity: dark ? 1 : 0, transition: 'transform .48s cubic-bezier(.22,1,.36,1), opacity .32s ease'
                  }}/>
                </g>
                <g data-star="true" style={{
                  transformBox: 'fill-box', transformOrigin: 'center center',
                  opacity: dark ? 1 : 0, transform: 'scale(1)',
                  transition: dark ? 'opacity .3s ease .14s' : 'opacity .2s ease'
                }}>
                  <path d="M18.4 -1.7999999999999998Q18.817999999999998 -0.31799999999999995 20.299999999999997 0.1Q18.817999999999998 0.518 18.4 2Q17.982 0.518 16.5 0.1Q17.982 -0.31799999999999995 18.4 -1.7999999999999998Z" vectorEffect="non-scaling-stroke"/>
                </g>
                <g data-star="true" style={{
                  transformBox: 'fill-box', transformOrigin: 'center center',
                  opacity: dark ? 1 : 0, transform: 'scale(1)',
                  transition: dark ? 'opacity .3s ease .2s' : 'opacity .2s ease'
                }}>
                  <path d="M15.2 2.93Q15.4794 3.9206000000000003 16.47 4.2Q15.4794 4.4794 15.2 5.470000000000001Q14.920599999999999 4.4794 13.93 4.2Q14.920599999999999 3.9206000000000003 15.2 2.93Z" vectorEffect="non-scaling-stroke"/>
                </g>
                <path data-horizon="true" d="M1 13H24" vectorEffect="non-scaling-stroke" style={{ opacity: dark ? 0 : 1, transition: 'opacity .3s ease' }}/>
              </svg>
            </button>
            <button type="button" className="mobile-nav-square mobile-nav-sound" onClick={()=>setSoundOn(s=>!s)} aria-pressed={soundOn} aria-label={soundOn ? 'Mute sound' : 'Enable sound'}>
              <svg width="20" height="20" viewBox="7 7 11 11" fill="none" stroke="currentColor" strokeWidth="0.6" aria-hidden="true">
                {soundOn ? <path d="M8.5 12.5Q9.8 9.5 11 12.5T13.5 12.5T16.5 12.5"/> : <path d="M8.5 12.5L16.5 12.5"/>}
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);



