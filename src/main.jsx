import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, Menu, X, Instagram, Send, Mail, Phone, Sparkles, Layers, Palette, Monitor, ChevronLeft, BriefcaseBusiness, Award } from 'lucide-react';
import { portfolio } from './data/portfolio';
import './styles.css';

const routes = [
  ['Home','/'], ['About','/about'], ['Projects','/projects'], ['Tools','/tools'], ['Contact','/contact']
];
function App(){
  const [path,setPath]=useState(window.location.pathname);
  const [menuOpen,setMenuOpen]=useState(false);
  const [active,setActive]=useState('All');
  const [selected,setSelected]=useState(null);
  const [direction,setDirection]=useState('forward');
  const [introVisible,setIntroVisible]=useState(true);
  const go=(to)=>{
    if(to===path){setMenuOpen(false);return;}
    setDirection('forward'); window.history.pushState({},'',to); setPath(to); setMenuOpen(false); window.scrollTo({top:0,behavior:'instant'});
  };
  useEffect(()=>{const pop=()=>{setDirection('back');setPath(window.location.pathname);window.scrollTo(0,0)};window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[]);
  useEffect(()=>{const key=e=>{if(e.key==='Escape')setSelected(null)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
  useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setIntroVisible(false);return}const timer=window.setTimeout(()=>setIntroVisible(false),3100);return()=>window.clearTimeout(timer)},[]);
  const categoryGroup=(item)=>item.id==='logo'||item.id==='tshirt'?'Branding':['tiktok','youtube'].includes(item.id)?'Social Media':'Posters';
  const visible=active==='All'?portfolio.categories:portfolio.categories.filter(item=>categoryGroup(item)===active);
  const link=(to,label,cls='')=><a href={to} className={cls} onClick={e=>{e.preventDefault();go(to)}}>{label}</a>;
  const title=(kicker,heading,sub)=><div className="page-heading"><div className="section-kicker">{kicker}</div><h1>{heading}</h1>{sub&&<p>{sub}</p>}</div>;
  const projectCards=<>
    <div className="filter-row">{['All','Posters','Social Media','Branding'].map(f=><button key={f} onClick={()=>setActive(f)} className={active===f?'filter active':'filter'}>{f}<span>{f==='All'?portfolio.categories.length:portfolio.categories.filter(x=>categoryGroup(x)===f).length}</span></button>)}</div>
    <div className="project-grid">{visible.map((item,i)=><button className={`project-card project-${i%3}`} key={item.id} onClick={()=>setSelected(item)}><div className="project-image"><img src={item.image} alt={`${item.title} portfolio collection`} loading="lazy"/><span className="project-open"><ArrowUpRight size={22}/></span><span className="project-number">0{portfolio.categories.indexOf(item)+1}</span></div><div className="project-info"><div><h3>{item.title}</h3><p>{item.count}</p></div><ArrowUpRight className="project-arrow" size={19}/></div></button>)}</div>
  </>;
  return <>
    {introVisible&&<div className="intro-overlay" aria-hidden="true"><div className="intro-lockup"><img src="/sam-graphics-mark.svg" alt=""/><div className="intro-name"><span className="intro-name-left">SAM</span><span className="intro-name-right">GRAPHICS</span></div></div></div>}
    <header className="nav">
      <a href="/" className="wordmark" onClick={e=>{e.preventDefault();go('/')}}><img className="mark" src="/sam-graphics-mark.svg" alt=""/><span>SAM<span className="accent">.</span>GRAPHICS</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?'nav-links open':'nav-links'}>{routes.map(([label,to])=><a key={to} href={to} className={path===to?'current':''} onClick={e=>{e.preventDefault();go(to)}}>{label}</a>)}{link('/contact',<>Let’s talk <ArrowUpRight size={15}/></>,'nav-cta')}</nav>
    </header>
    <main key={path} className={`route-page ${direction==='back'?'route-back':''}`}>
      {path==='/'||path==='/home'?<section className="home-page">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="home-copy"><div className="eyebrow"><span className="live-dot"/> INDEPENDENT GRAPHIC DESIGNER <span className="eyebrow-line"/></div><div className="hero-brand">SAM <span className="gradient-text">GRAPHICS</span></div><h1>Ideas made<br/><span className="gradient-text">visible.</span></h1><p className="hero-intro">I’m <strong>Samuel Ayele</strong> — a graphic designer crafting bold visuals, thoughtful identities and designs that connect brands with people.</p><div className="hero-actions">{link('/projects',<>Explore my work <ArrowUpRight size={17}/></>,'button-primary')}{link('/about',<>Meet the designer <ArrowRight size={15}/></>,'text-link')}</div><div className="hero-meta"><span>BASED IN ETHIOPIA</span><span className="meta-divider"/><span>{portfolio.experience.toUpperCase()} OF CREATIVITY</span></div></div>
        <div className="home-portrait-wrap"><div className="portrait-glow"/><div className="home-portrait"><img src="/portfolio/samuel-portrait.jpg" alt="Samuel Ayele"/></div><div className="portrait-tag"><Sparkles size={15}/> THE CREATIVE BEHIND THE BRAND</div><div className="portrait-years">5+ YEARS<br/><small>OF CREATIVITY</small></div></div>
        <div className="home-bottom"><span>DESIGN · STORYTELLING · VISUAL IDENTITY</span>{link('/about',<>DISCOVER MY STORY <ArrowRight size={14}/></>,'bottom-link')}</div>
      </section>:null}
      {path==='/about'?<section className="about-page page-shell"><div className="section-kicker">01 / THE DESIGNER</div><div className="about-layout"><div className="about-photo"><img src="/portfolio/samuel-portrait.jpg" alt="Samuel Ayele, SAM GRAPHICS"/><span className="photo-stamp">SAM<br/>GRAPHICS</span></div><div className="about-copy"><span className="mini-label">A LITTLE ABOUT ME</span><h1>Turning ideas into <span className="gradient-text">visual stories.</span></h1><p className="lead">I’m Samuel Ayele, the creative behind <b>SAM GRAPHICS</b>.</p><p>For more than five years, I have been exploring the world of graphic design and creating visuals that communicate, connect and leave a lasting impression.</p><p>My work spans app launch campaigns, real estate promotions, social media thumbnails, event posters, product advertising, logo mockups and apparel design. I enjoy bringing different ideas to life through thoughtful composition, strong typography and purposeful color.</p><div className="about-facts"><div><Award/><b>5+ Years</b><small>Creative experience</small></div><div><BriefcaseBusiness/><b>9 Categories</b><small>Design collections</small></div></div>{link('/projects',<>Explore my projects <ArrowUpRight size={16}/></>,'button-primary')}</div></div></section>:null}
      {path==='/projects'?<section className="projects-page page-shell"><div className="works-heading">{title('02 / SELECTED WORK',<>Designs that<br/><span className="gradient-text">speak visually.</span></>,'Explore the complete portfolio collection. Every category is gathered here in one place.')}</div>{projectCards}<div className="works-foot"><span>CRAFTED WITH INTENTION · SAM GRAPHICS</span><span>{visible.length} COLLECTIONS <span className="accent">✳</span></span></div></section>:null}
      {path==='/tools'?<section className="tools-page page-shell">{title('03 / TOOLS & SKILLS',<>The creative<br/><span className="gradient-text">toolkit.</span></>,'The design tools I use to transform ideas into polished visual work.')}
        <div className="tools-cards"><article className="tool-card"><span className="tool-icon ai">Ai</span><span className="tool-number">01</span><h2>Adobe Illustrator</h2><p>Vector design, logo creation, illustrations and visual identity development.</p><span className="tool-type">VECTOR DESIGN</span></article><article className="tool-card"><span className="tool-icon ps">Ps</span><span className="tool-number">02</span><h2>Adobe Photoshop</h2><p>Photo editing, image compositing, digital artwork and promotional graphics.</p><span className="tool-type">IMAGE & PHOTO EDITING</span></article><article className="tool-card"><span className="tool-icon id">Id</span><span className="tool-number">03</span><h2>Adobe InDesign</h2><p>Page layout, publication design and structured multi-page documents.</p><span className="tool-type">LAYOUT & PUBLISHING</span></article></div>
        <div className="tools-proof"><img src={portfolio.skillsImage} alt="Software skills from Samuel Ayele's original portfolio"/><div><span className="mini-label">MY CREATIVE WORKFLOW</span><h2>From first idea<br/>to final artwork.</h2><p>Each tool plays a different role in my design process, helping me create consistent and expressive visual communication.</p>{link('/contact',<>Work with me <ArrowUpRight size={16}/></>,'underlined-link')}</div></div></section>:null}
      {path==='/contact'?<section className="contact-page page-shell"><div className="contact-orb"/>{title('04 / GET IN TOUCH',<>Let’s create<br/><span className="gradient-text">something bold.</span></>,'Have a project, collaboration or creative idea in mind? I’d be glad to hear from you.')}<div className="contact-layout"><div className="contact-invite"><span className="mini-label">HAVE AN IDEA? LET’S MAKE IT HAPPEN.</span><p>Good design starts with a conversation. Reach out through any of the channels below.</p><a className="button-primary" href={`mailto:${portfolio.email}`}>Start a conversation <ArrowUpRight size={17}/></a></div><div className="contact-methods"><a href={`tel:${portfolio.phone}`}><span><Phone/></span><div><small>CALL ME</small><b>+251 {portfolio.phone}</b></div><ArrowUpRight/></a><a href={`https://t.me/${portfolio.telegram}`} target="_blank" rel="noreferrer"><span><Send/></span><div><small>TELEGRAM</small><b>@{portfolio.telegram}</b></div><ArrowUpRight/></a><a href={`mailto:${portfolio.email}`}><span><Mail/></span><div><small>EMAIL</small><b>{portfolio.email}</b></div><ArrowUpRight/></a></div></div></section>:null}
      {!['/','/home','/about','/projects','/tools','/contact'].includes(path)?<section className="not-found page-shell">{title('404 / PAGE NOT FOUND','This page is off the canvas.','The page you are looking for does not exist.')}{link('/',<>Back to home <ArrowUpRight size={16}/></>,'button-primary')}</section>:null}
    </main>
    <footer className="footer"><a className="wordmark" href="/" onClick={e=>{e.preventDefault();go('/')}}><img className="mark" src="/sam-graphics-mark.svg" alt=""/><span>SAM<span className="accent">.</span>GRAPHICS</span></a><span>© {new Date().getFullYear()} SAM GRAPHICS · DESIGNED WITH PURPOSE.</span><a href="/" className="back-top" onClick={e=>{e.preventDefault();go('/')}}>BACK HOME ↑</a></footer>
    {selected&&<div className="modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={()=>setSelected(null)}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close"><X/></button><div className="modal-content" onClick={e=>e.stopPropagation()}><img src={selected.image} alt={selected.title}/><div className="modal-caption"><div><span className="section-kicker">PROJECT COLLECTION</span><h3>{selected.title}</h3><p>{selected.description}</p></div><span>{selected.count}</span></div></div></div>}
  </>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
