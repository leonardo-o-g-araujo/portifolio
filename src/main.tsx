import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Layers3, Menu, MonitorSmartphone, X, Zap, Mail, Download, GraduationCap, Boxes, Truck, Plug, Bot } from 'lucide-react'
import { localizedContent, type Language } from './content'
import './styles.css'

const linkIds = ['sobre', 'servicos', 'projetos', 'experiencia', 'contato']
const serviceIcons = [MonitorSmartphone, Code2, Layers3, Zap]
const assetUrl = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')

function initialLanguage(): Language {
  try { return localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt' }
  catch { return 'pt' }
}

function ProjectIllustration({ kind }: { kind: string }) {
  if (kind === 'store') return <svg viewBox="0 0 320 140" className="illustration" aria-hidden="true">
    <rect x="44" y="14" width="232" height="112" rx="9" fill="#102b40" stroke="#4685ac"/>
    <path d="M44 37h232" stroke="#4685ac"/><circle cx="58" cy="26" r="3" fill="#65c6fa"/><circle cx="69" cy="26" r="3" fill="#4585aa"/>
    <rect x="58" y="49" width="83" height="63" rx="6" fill="#183f57"/>
    <path d="M70 81h15l8-19 12 35 8-16h16" fill="none" stroke="#6acbff" strokeWidth="3" strokeLinejoin="round"/>
    {[55, 75, 95].map(y => <g key={y}><rect x="154" y={y} width="16" height="12" rx="3" fill="#3585ae"/><path d={`M180 ${y+4}h70 M180 ${y+10}h45`} stroke="#81a9c3" strokeWidth="2" strokeLinecap="round"/></g>)}
  </svg>
  if (kind === 'dashboard') return <svg viewBox="0 0 320 140" className="illustration" aria-hidden="true">
    <rect x="42" y="16" width="236" height="108" rx="10" fill="#102c3c" stroke="#468aa9"/>
    <path d="M61 103h198 M61 83h198 M61 63h198 M61 43h198" stroke="#28536b"/>
    {[32,48,38,61,52,73,64].map((h,i) => <rect key={i} x={70+i*26} y={110-h} width="15" height={h} rx="3" fill={i===5 ? '#70d4ec' : '#3289ad'}/>)}
  </svg>
  return <svg viewBox="0 0 320 140" className="illustration" aria-hidden="true">
    <rect x="48" y="19" width="173" height="78" rx="13" fill="#2b3154" stroke="#8b83cf"/>
    <path d="M72 97v13l20-13" fill="#2b3154" stroke="#8b83cf"/>
    <path d="M66 40h106 M66 55h132 M66 70h81" stroke="#aaa3ee" strokeWidth="4" strokeLinecap="round"/>
    <rect x="145" y="76" width="128" height="44" rx="12" fill="#444579" stroke="#a49bea"/>
    {[180,202,224].map(x => <circle key={x} cx={x} cy="98" r="4" fill="#d2ccff"/>)}
  </svg>
}

function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const { t, profile, projects, education, marketplaceExperience } = localizedContent(language)
  useEffect(() => {
    document.documentElement.lang = t.locale
    document.title = profile.name + ' | ' + t.portfolio
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description)
    try { localStorage.setItem('portfolio-language', language) } catch { /* Storage may be unavailable. */ }
  }, [language, t, profile.name])
  const [menu, setMenu] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  function openProject(index: number) {
    setSelected(index)
    dialog.current?.showModal()
  }
  return <>
    <div className="hero" id="inicio">
      <header className="header wrap">
        <a className="brand" href="#inicio" aria-label={profile.name + ', ' + t.home}><span className="brand-mark">L<span>.</span></span><span>{profile.name}<small>{t.portfolio.toUpperCase()}</small></span></a>
        <nav className={menu ? 'nav open' : 'nav'} aria-label={t.navLabel}>
          {linkIds.map((id, i) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{t.nav[i]}</a>)}
          <a className="nav-cta" href="#contato" onClick={() => setMenu(false)}>{t.hire} <ArrowUpRight size={15}/></a>
        </nav>
        <div className="header-controls">
          <div className="language-switch" role="group" aria-label={t.language}>
            {(['pt', 'en'] as const).map(lang => <button key={lang} lang={lang} aria-pressed={language === lang} onClick={() => setLanguage(lang)}>{lang.toUpperCase()}</button>)}
          </div>
          <button className="menu-toggle" aria-label={menu ? t.closeMenu : t.openMenu} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
        </div>
      </header>
      <div className="hero-content wrap">
        <div className="hero-copy">
          <div className="eyebrow light"><span className="line"/> {t.hello}</div>
          <h1>{profile.name}<span>.</span></h1>
          <h2>{profile.role}</h2>
          <p>{profile.introduction}</p>
          <div className="actions">
            <a className="button primary" href="#projetos">{t.explore} <ArrowRight size={18}/></a>
            <a className="button secondary" href="#contato"><Mail size={17}/> {t.contactAction}</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <img className="hero-portrait" src={assetUrl('images/leonardo-cutout.png')} alt="" />
        </div>
      </div>
      <a href="#sobre" className="scroll-cue" aria-label={t.scroll}><ArrowDown size={17}/></a>
    </div>
    <main>
      <section id="sobre" className="section wrap about">
        <div>
          <div className="eyebrow"><span className="line"/> {t.aboutLabel}</div>
          <h2>{t.aboutTitle} {profile.name}.</h2>
          <p>{profile.about}</p>
          <a className="button secondary cv-button" href={assetUrl(t.cvFile)} download><Download size={17}/> {t.download}</a>
        </div>
        <aside className="about-panel">
          <div className="panel-icon"><Code2 size={24}/></div>
          <div><small>{t.area}</small><strong>{profile.role}</strong></div>
        </aside>
      </section>
      <section id="servicos" className="section wrap">
        <div className="section-head"><div className="eyebrow"><span className="line"/> {t.skillsLabel}</div><h2>{t.skillsTitle}</h2></div>
        <div className="service-grid">{t.services.map(([title, text], i) => { const Icon = serviceIcons[i]; return <article className="service-card" key={title}>
          <div className="panel-icon"><Icon size={23}/></div><h3>{title}</h3><p>{text}</p>
        </article> })}</div>
      </section>
      <section id="agentes-ia" className="section wrap ai-section">
        <div className="section-head"><div className="eyebrow"><span className="line"/> {t.agentsLabel}</div><h2>{t.agentsTitle}</h2></div>
        <article className="ai-panel">
          <div className="panel-icon"><Bot size={24}/></div>
          <div><div className="ai-tools"><span>GPT Codex</span><span>Claude Code</span></div>
            <p>{t.agentsDescription}</p>
            <div className="ai-focus">{t.agentsFocus.map(item => <span key={item}>{item}</span>)}</div>
          </div>
        </article>
      </section>
      <section id="projetos" className="section wrap">
        <div className="section-head"><div className="eyebrow"><span className="line"/> {t.current}</div><h2>{t.marketplace}</h2></div>
        <article className="marketplace-feature">
          <div className="feature-copy"><span className="category">{marketplaceExperience.company} · {marketplaceExperience.location}</span>
            <h3>{marketplaceExperience.title}</h3><p>{marketplaceExperience.description}</p>
            <div className="platforms">{marketplaceExperience.platforms.map(platform => <span key={platform}>{platform}</span>)}</div>
          </div>
          <div className="logistics" aria-hidden="true"><div className="logistics-node"><Boxes size={24}/><span>WMS</span></div><div className="connector"/><div className="logistics-hub"><Plug size={29}/></div><div className="connector"/><div className="logistics-node"><Truck size={24}/><span>TMS</span></div></div>
        </article>
      </section>
      <section id="experiencia" className="section wrap experience">
        <div className="section-head"><div className="eyebrow"><span className="line"/> {t.experienceLabel}</div><h2>{t.experienceTitle}</h2><p>{t.experienceDetail}</p></div>
        <h3 className="experience-subtitle">{t.initiatives}</h3>
        <div className="project-grid">{projects.map((project, index) => <button className="project-card" key={project.title} onClick={() => openProject(index)}>
          <div className={'preview ' + project.style} aria-hidden="true">
            <span className="preview-label">{t.illustration}</span>
            <ProjectIllustration kind={project.style}/>
          </div>
          <div className="project-info"><span className="category">{project.category}</span><div className="project-title"><h3>{project.title}</h3><ArrowUpRight size={19}/></div></div>
        </button>)}</div>
      </section>
      <section className="section wrap education">
        <div className="section-head"><div className="eyebrow"><span className="line"/> {t.educationLabel}</div><h2>{t.educationTitle}</h2></div>
        <div className="education-grid">{education.map(item => <article className="about-panel" key={item.title}><div className="panel-icon"><GraduationCap size={24}/></div><div><strong>{item.title}</strong><p>{item.detail}</p></div></article>)}</div>
        <p className="certifications">Microsoft Certified · Azure Data Fundamentals (2024) · Azure Fundamentals (2023)</p>
      </section>
      <section id="contato" className="contact">
        <div className="wrap contact-inner"><div><div className="eyebrow light"><span className="line"/> {t.contactLabel}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div>
          <div className="contact-links"><a className="button primary" href={'mailto:' + profile.email}><Mail size={18}/> {t.email}</a>
            <a className="social" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="social" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></div>
        </div>
      </section>
    </main>
    <footer className="wrap footer"><span>{profile.name} · {t.portfolio} · <a href={profile.website}>leonardoogaraujo.com</a></span><a href="#inicio">{t.back} ↑</a></footer>
    <dialog ref={dialog} onClose={() => setSelected(null)} onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
      {selected !== null && <div className="dialog-content"><button className="close" aria-label={t.closeProject} onClick={() => dialog.current?.close()}><X size={20}/></button>
        <div className="eyebrow">{projects[selected].category}</div><h2>{projects[selected].title}</h2><p>{projects[selected].description}</p>
        <div className="tags">{projects[selected].tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>}
    </dialog>
  </>
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)
