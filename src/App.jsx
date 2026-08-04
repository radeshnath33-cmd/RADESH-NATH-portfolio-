import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Code2, Mail, Menu, Sparkles, X } from 'lucide-react'
import './index.css'
import './contact.css'
import './photo.css'

const Github = Code2
const Linkedin = BriefcaseBusiness

const skills = ['Python', 'SQL', 'Power BI', 'Tableau', 'Microsoft Excel', 'Pandas', 'NumPy', 'MySQL', 'Data Visualization']
const projects = [
  { title: 'Data Analysis Dashboard', kind: 'Power BI · Sales & KPI analytics', color: 'violet', text: 'Created an interactive Power BI dashboard from Excel datasets to analyse sales and KPI trends. Cleaned and transformed data with Power Query and DAX, then visualised insights to improve reporting and decision-making.', tags: ['Power BI', 'Excel', 'Power Query', 'DAX'], icon: '◫' },
  { title: 'Fake News Crowd Verification', kind: 'Verification & feedback analytics', color: 'blue', text: 'Developed a crowd-verification platform using user-validation workflows to improve news credibility analysis. Collected and processed feedback data to identify misinformation patterns and strengthen engagement reporting.', tags: ['User Validation', 'Data Processing', 'Analytics'], icon: '✓' },
  { title: 'Stress Level Detector', kind: 'Questionnaire-based web application', color: 'pink', text: 'Built a web-based stress analysis application that uses questionnaire responses to generate personalised insights and recommendations, with focused data collection, response analysis, and stress-indicator visualisation.', tags: ['HTML', 'CSS', 'JavaScript', 'Data Visualisation'], icon: '◌' },
]

function App() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState({ x: -200, y: -200 })
  const nav = ['home', 'about', 'work', 'contact']
  useEffect(() => {
    const onScroll = () => { const ids = nav.map(x => document.getElementById(x)); const found = ids.findLast(el => el && el.getBoundingClientRect().top < 180); if (found) setActive(found.id) }
    window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <main onMouseMove={e => setCursor({ x: e.clientX, y: e.clientY })}>
    <div className="cursor-glow" style={{ left: cursor.x, top: cursor.y }} />
    <div className="noise" /><div className="orb orb-one" /><div className="orb orb-two" />
    <div className="progress"><span /></div>
    <nav className="nav shell"><a className="brand" href="#home">radesh<span>.</span></a><div className="navlinks">{nav.map(n => <a className={active === n ? 'active' : ''} href={'#' + n} key={n}>{n}</a>)}</div><a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={15}/></a><button className="menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></nav>
    {open && <div className="mobile-nav">{nav.map(n => <a href={'#' + n} onClick={() => setOpen(false)} key={n}>{n}</a>)}</div>}

    <section id="home" className="hero shell">
      <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="hero-copy">
        <p className="eyebrow"><span /> Available for opportunities</p>
        <h1>Building digital<br/><em>experiences</em> that<br/>feel like tomorrow.</h1>
        <p className="intro">I’m <b>Radesh</b>, a data analyst who turns raw data into meaningful stories, clear dashboards, and smarter decisions.</p>
        <div className="hero-actions"><a className="button primary" href="#work">Explore my work <ArrowDownRight size={18}/></a><a className="button quiet" href="#contact">Get in touch</a></div>
        <div className="hero-meta"><div><strong>03</strong><small>Data projects</small></div><div><strong>03</strong><small>Certifications</small></div><div><strong>∞</strong><small>Curiosity level</small></div></div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .25, duration: .8 }} className="portrait-wrap">
        <div className="status-card"><span className="pulse"/> Currently creating <b>with AI</b></div>
        <div className="portrait"><img src="/radesh-profile.jpeg" alt="Radesh Nath"/><div className="portrait-grid"/><div className="portrait-label">DATA<br/><i>ANALYST</i></div></div>
        <div className="floating-tag tag-one">Power BI <b>✦</b></div><div className="floating-tag tag-two">Problem solver</div>
      </motion.div>
    </section>

    <section id="about" className="shell section about"><div className="section-head"><p className="eyebrow">01 / About me</p><h2>A little bit of<br/><em>my story.</em></h2></div><div className="about-body"><p className="large-copy">I’m drawn to the moment data becomes clarity. I enjoy cleaning, exploring, and visualizing information to reveal insights that help people make confident decisions.</p><div className="timeline"><article><span>2023 — 2027</span><h3>B.Tech in Computer Science Engineering (AI)</h3><p>Parul University · Building a strong foundation in computer science and artificial intelligence.</p></article><article><span>2021 — 2023</span><h3>Intermediate (12th Grade), MPC</h3><p>Completed higher secondary education with Mathematics, Physics, and Chemistry.</p></article></div></div></section>

    <section className="shell section skill-section"><div className="section-head"><p className="eyebrow">02 / Toolbox</p><h2>Made for<br/><em>making things.</em></h2></div><div className="skill-grid">{skills.map((s, i) => <motion.div whileHover={{ y: -7, rotate: i % 2 ? 1 : -1 }} className="skill" key={s}><span>{String(i + 1).padStart(2, '0')}</span><h3>{s}</h3><Code2 size={20}/></motion.div>)}</div></section>

    <section id="work" className="shell section"><div className="section-head work-head"><div><p className="eyebrow">03 / Selected work</p><h2>Things I’ve brought<br/><em>to life.</em></h2></div><a className="text-link" href="https://github.com">View GitHub <ArrowUpRight size={16}/></a></div><div className="project-grid">{projects.map((p, i) => <motion.article initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }} className={'project ' + p.color} key={p.title}><div className="project-art"><span>{p.icon}</span><div className="mock-window"><i/><i/><i/><b>{p.title}</b><div className="mock-lines"/></div></div><div className="project-info"><p>{p.kind}</p><h3>{p.title}</h3><p className="project-text">{p.text}</p><div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div><div className="project-links"><a href="https://github.com"><Github size={16}/> Code</a><a href="#contact">Live demo <ArrowUpRight size={16}/></a></div></div></motion.article>)}</div></section>

    <section className="shell stats"><div><span>03<span className="accent">+</span></span><p>Data projects turned into<br/>actionable insights.</p></div><div><span>09<span className="accent">+</span></span><p>Analytics tools in my<br/>growing toolbox.</p></div><div><span>03<span className="accent">+</span></span><p>Industry certifications<br/>and counting.</p></div></section>

    <section id="contact" className="shell contact"><Sparkles className="spark"/><p className="eyebrow">04 / Contact</p><h2>Have an idea?<br/><em>Let’s make it real.</em></h2><p>I’m always interested in meeting people who care about building excellent things.</p><div className="contact-row"><div><a className="mail-link" href="mailto:radeshnath33@gmail.com">radeshnath33@gmail.com <ArrowUpRight/></a><div className="socials"><a href="https://www.linkedin.com/in/radeshnath"><Linkedin/> LinkedIn</a><a href="https://github.com/radeshnath33-cmd"><Github/> GitHub</a><a href="mailto:radeshnath33@gmail.com"><Mail/> Email</a></div></div><form className="contact-form" onSubmit={e => e.preventDefault()}><input placeholder="Your name"/><input type="email" placeholder="Your email"/><textarea placeholder="Tell me about your project" rows="3"/><button className="button primary">Send message <ArrowUpRight size={16}/></button></form></div></section>
    <footer className="shell"><span>© 2025 Radesh. Built with intention.</span><span>Designing the next chapter <b>✦</b></span></footer>
  </main>
}
export default App
