import { StrictMode, useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { CirclePlus, MapPin, Menu, X } from 'lucide-react'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/manrope'
import { ProjectArtwork } from './components/ProjectArtwork'
import { Wireframe } from './components/Wireframe'
import { categories, projectCatalog, type Project } from './projects'
import { certifications, education, experience, publicProfile, technicalSkills } from './profile'
import { name, pages } from './site'
import './styles.css'

const draftCatalogs = import.meta.env.DEV
  ? import.meta.glob<{ draftProjects: Project[] }>('./projects.local.ts', { eager: true })
  : {}
const projects = import.meta.env.DEV
  ? [...projectCatalog, ...Object.values(draftCatalogs).flatMap(module => module.draftProjects)]
  : __PUBLISHED_PROJECTS__

const links = [['/', 'Home'], ['/work', 'Work'], ['/about', 'About'], ['/experience', 'Experience'], ['/contact', 'Contact']] as const

function ResumeLink({ label = 'View Resume', className = 'button secondary', download = false }: { label?: string; className?: string; download?: boolean }) {
  return publicProfile.resume
    ? <a href={publicProfile.resume} className={className} download={download || undefined}>{label}</a>
    : <Link to="/experience#resume" className={className}>{label}</Link>
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return <header className="site-header">
    <div className="shell header-inner">
      <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label={`${name} home`}>JA<span>.</span></Link>
      <button ref={toggle} className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation" onClick={(event) => { if ((event.target as HTMLElement).closest('a')) setOpen(false) }}>
        {links.map(([path, label]) => <NavLink end={path !== '/work'} key={path} to={path}>{label}</NavLink>)}
        <ResumeLink className="nav-contact" />
      </nav>
    </div>
  </header>
}

function RouteEffects() {
  const { pathname, hash } = useLocation()
  const previous = useRef<string | null>(null)
  useEffect(() => {
    const project = projects.find(item => pathname === `/work/${item.slug}`)
    const page = pages[pathname as keyof typeof pages] ?? pages['/404']
    const title = pathname === '/' ? page.title : `${project?.title ?? page.title} | ${name}`
    const description = project?.summary ?? page.description
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', new URL(pathname, location.origin).href)
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', new URL(project?.image ?? '/images/social.jpg', location.origin).href)
    document.querySelector('meta[name="robots"]')?.setAttribute('content', project?.status === 'draft' || page === pages['/404'] && !project ? 'noindex, nofollow' : 'index, follow')
    const target = hash ? document.getElementById(hash.slice(1)) : document.getElementById('main')
    if (previous.current !== null && (previous.current !== pathname || hash)) target?.focus({ preventScroll: true })
    if (hash) target?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
    previous.current = pathname
  }, [pathname, hash])
  return null
}

function Reveal({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion()
  return <motion.div
    initial={reducedMotion ? false : { y: 28, opacity: .45 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: .1 }}
    transition={{ duration: .55, ease: 'easeOut' }}
  >{children}</motion.div>
}

const capabilities = ['Visual Communication', 'Creative Strategy', 'Digital Marketing', 'Performance Creative', 'Brand Development', 'AI Product Management', 'Workflow Automation', 'Project Management', 'Business Operations']

function ProjectGrid({ items }: { items: Project[] }) {
  return <div className="project-grid">
    {items.map(project => <Reveal key={project.slug}>
      <Link to={`/work/${project.slug}`} className="project-card">
        <div className="project-image"><ProjectArtwork project={project} /><span className="project-badge">{project.status === 'draft' ? 'Draft · ' : ''}{project.label}</span></div>
        <div className="project-caption">
          <div><p>{project.categories.join(' · ')}</p><h3>{project.title}</h3><p className="card-summary">{project.summary}</p></div>
          <CirclePlus size={29} strokeWidth={1.2} aria-hidden="true" />
        </div>
      </Link>
    </Reveal>)}
  </div>
}

function WorkContent({ featured = false }: { featured?: boolean }) {
  const [filter, setFilter] = useState<string>('All Projects')
  const available = categories.filter(category => projects.some(project => project.categories.includes(category)))
  const visible = filter === 'All Projects' ? projects : projects.filter(project => project.categories.some(category => category === filter))
  const items = featured && filter === 'All Projects' ? visible.slice(0, 3) : visible
  return <>
    {import.meta.env.DEV && <p className="draft-notice">Local review · Draft concepts pending Jeffrey’s approval</p>}
    {available.length > 0 && <div className="filters" role="group" aria-label="Filter projects">
      {['All Projects', ...available].map(category => <button key={category} type="button" aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>)}
    </div>}
    {items.length ? <ProjectGrid items={items} /> : <p className="empty-state">Selected work will appear here after review. In the meantime, explore <Link to="/about">Jeffrey’s background</Link>.</p>}
    {featured && (projects.length > 3 || import.meta.env.PROD) && <Link className="button secondary work-more" to="/work">View all work</Link>}
  </>
}

function Home() {
  const reducedMotion = useReducedMotion()
  return <main id="main" tabIndex={-1}>
    <section className="hero shell" aria-labelledby="hero-title">
      <Wireframe />
      <div className="hero-content">
        <p className="eyebrow hero-label"><span /> Jeffrey Azuatalam</p>
        <h1 id="hero-title" aria-label="Design. Technology. Strategy.">
          {['Design', 'Technology', 'Strategy'].map((word, index) => (
            <motion.span
              className="hero-word"
              key={word}
              initial={reducedMotion ? false : { opacity: 0, y: 35, clipPath: 'inset(0 -5% 100% -5%)' }}
              animate={{ opacity: 1, y: 0, clipPath: 'inset(-20% -5% -28% -5%)' }}
              transition={{ delay: reducedMotion ? 0 : .1 * index, duration: reducedMotion ? 0 : .73, ease: [0.22, 1, 0.36, 1] }}
            >{word}<em>.</em></motion.span>
          ))}
        </h1>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : .32, duration: reducedMotion ? 0 : .55, ease: 'easeOut' }}
        >
          <p className="hero-description">Creating thoughtful digital experiences at the intersection of creativity, technology, and business.</p>
          <p className="hero-copy">I'm Jeffrey Azuatalam, a multidisciplinary professional with a background in architecture, digital marketing, AI product management, and business operations. I combine creative thinking with strategic problem-solving to develop meaningful digital experiences.</p>
          <div className="hero-actions"><Link to="/#work" className="button primary">Explore My Work</Link><ResumeLink /></div>
        </motion.div>
      </div>
      <div className="hero-meta"><MapPin size={15} aria-hidden="true" /> Edmond, Oklahoma, USA {publicProfile.remote && <span>· Open to remote opportunities</span>}</div>
    </section>
    <section id="work" tabIndex={-1} className="shell section-space work">
      <Reveal><p className="eyebrow">Portfolio</p><h2>Selected Work &amp;<br /> Creative Explorations<span>.</span></h2></Reveal>
      <WorkContent featured />
    </section>
    <section className="about section-space">
      <div className="shell about-grid">
        <div><p className="eyebrow">About</p><h2>Where creativity meets strategic thinking<span>.</span></h2></div>
        <div className="about-copy"><p>Architecture taught me to work from the needs of the people who use a space. I bring that same starting point to digital design, marketing, and AI products. I look at how a customer moves through an experience, where they get stuck, and how the team can improve it.</p><Link className="text-link" to="/about">More about Jeffrey</Link></div>
      </div>
    </section>
    <section className="shell section-space"><p className="eyebrow">Capabilities &amp; professional interests</p><h2>What I do<span>.</span></h2><ul className="capabilities">{capabilities.map(item => <li key={item}>{item}</li>)}</ul></section>
  </main>
}

function PageHeading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="page-heading"><p className="eyebrow">{label}</p><h1>{title.replace(/\.$/, '')}<span>.</span></h1>{children && <p className="detail-intro">{children}</p>}</div>
}

function Work() {
  return <main id="main" tabIndex={-1} className="shell detail section-space"><PageHeading label="Portfolio" title="Selected Work & Creative Explorations" /><WorkContent /></main>
}

const aboutSections = [
  ['Professional background', 'My background spans architecture, digital marketing, AI product management, project management, and business operations. I’m interested in roles that draw on more than one of those perspectives.'],
  ['Creative philosophy', 'I use visual hierarchy and language to make the next step easy to understand. I aim for work that feels intentional and is straightforward to use.'],
  ['Approach to problem-solving', 'I start by defining the decision the work needs to support. I sketch options, make the trade-offs explicit, and test assumptions before committing to a direction.'],
  ['Architecture and design', 'Architecture taught me to think in systems, from the way people move through a space to the way small details hold a composition together. I bring that attention to digital layouts and brand systems.'],
  ['Technology and innovation', 'I’m interested in AI where it can simplify a workflow. I look at what people need to review, correct, and understand before they can rely on a product.'],
  ['Business and marketing strategy', 'I consider what a customer needs at each touchpoint, then align the message, channel, and next step. From there, I can define what evidence would help evaluate the work.'],
  ['Continuous learning', 'I’m continuing to explore how creative testing, product discovery, and workflow design can inform one another.'],
]

function About() {
  return <main id="main" tabIndex={-1} className="shell detail section-space">
    <PageHeading label="About Jeffrey" title="Design across disciplines">I’m a multidisciplinary professional drawn to the intersection of design, technology, and business strategy. Architecture shaped how I think about composition and problem-solving. Digital marketing and AI product management expanded how I apply that thinking to customer experiences and operational workflows.</PageHeading>
    <div className="editorial-list">{aboutSections.map(([title, body]) => <Reveal key={title}><section><h2>{title}</h2><p>{body}</p></section></Reveal>)}</div>
  </main>
}

function Experience() {
  return <main id="main" tabIndex={-1} className="shell detail section-space">
    <PageHeading label="Background" title="Professional Experience">My professional background includes AI product management, digital marketing, staffing management, project management, and architecture.</PageHeading>
    {experience.length ? <ol className="timeline">{experience.map(role => <li key={`${role.employer}-${role.title}-${role.dates}`}><p className="eyebrow">{role.dates}</p><h2>{role.title}</h2><p>{role.employer}</p><ul>{role.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></li>)}</ol> : <p className="empty-state">A verified employment timeline will be added once an approved résumé is available.</p>}
    <div className="editorial-list">{[['Education', education], ['Certifications', certifications], ['Technical skills', technicalSkills]].map(([label, values]) => typeof label === 'string' && Array.isArray(values) && values.length > 0 && <section key={label}><h2>{label}</h2><ul>{values.map(value => <li key={value}>{value}</li>)}</ul></section>)}</div>
    <section id="resume" tabIndex={-1} className="resume-panel"><h2>Résumé</h2>{publicProfile.resume ? <ResumeLink download label="Download PDF résumé" className="button primary" /> : <p>An approved public PDF is pending.</p>}</section>
  </main>
}

function Contact() {
  const email = publicProfile.email
  return <main id="main" tabIndex={-1} className="shell detail section-space">
    <PageHeading label="Contact" title="Let's create something meaningful.">I'm interested in opportunities where creativity, technology, and strategic thinking come together to solve meaningful business challenges.</PageHeading>
    <div className="contact-layout">
      <div><p className="contact-location"><MapPin size={18} aria-hidden="true" /> Edmond, Oklahoma, USA</p>
        {email ? <a className="text-link" href={`mailto:${email}`}>{email}</a> : <p className="muted">Professional contact details are pending verification.</p>}
        {publicProfile.linkedIn && <a className="text-link" href={publicProfile.linkedIn}>LinkedIn</a>}
        <div className="hero-actions"><ResumeLink download label={publicProfile.resume ? 'Download PDF résumé' : 'View Resume'} /></div>
      </div>
      {email && <form className="contact-form" onSubmit={event => { event.preventDefault(); const form = new FormData(event.currentTarget); const body = `From: ${form.get('name')} <${form.get('email')}>\n\n${form.get('message')}`; window.location.href = `mailto:${email}?subject=${encodeURIComponent('Portfolio inquiry')}&body=${encodeURIComponent(body)}` }}>
        <label>Name<input required name="name" autoComplete="name" /></label><label>Email<input required name="email" type="email" autoComplete="email" /></label><label>Message<textarea required name="message" rows={5} /></label>
        <button className="button primary" type="submit">Open email draft</button><p className="muted">Your email app opens with your message ready to send.</p>
      </form>}
    </div>
  </main>
}

function CaseStudy() {
  const { slug } = useParams()
  const index = projects.findIndex(item => item.slug === slug)
  const project = projects[index]
  if (!project) return <Missing />
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined
  const sections = [
    ['Challenge', project.challenge], ['Target audience', project.audience], ['Creative objectives', project.objectives],
    ['Research and strategy', project.strategy], ['Design process', project.process], ['Visual direction', project.direction],
    ['Proposed testing', project.testing], ['Expected outcomes', project.outcomes],
  ]
  return <main id="main" tabIndex={-1} className="shell detail section-space">
    <Link className="text-link back-work" to="/work">All projects</Link>
    <PageHeading label={project.categories.join(' · ')} title={project.title}>{project.summary}</PageHeading>
    <p className="draft-notice">{project.label} · {project.status === 'draft' ? 'Draft for review' : 'Published'}</p>
    <ProjectArtwork project={project} large />
    <div className="editorial-list">{sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <section><h2>{project.status === 'draft' ? 'Proposed deliverables' : 'Deliverables'}</h2><ul>{project.deliverables.map(item => <li key={item}>{item}</li>)}</ul></section>
    </div>
    <div className="design-spec"><div><p className="eyebrow">Typography study</p><p className="type-sample">{project.headline}</p></div><div><p className="eyebrow">Color palette</p><ul className="swatches">{project.palette.map(color => <li key={color}><span style={{background: color}} />{color}</li>)}</ul></div></div>
    {next ? <Link className="button primary" to={`/work/${next.slug}`}>Next project · {next.title}</Link> : <Link className="button secondary" to="/work">All projects</Link>}
  </main>
}

function Missing() {
  return <main id="main" tabIndex={-1} className="shell detail section-space"><PageHeading label="404" title="Page unavailable">The page may have moved or the project may still be under review.</PageHeading><Link className="button primary" to="/">Back to home</Link></main>
}

function Footer() {
  const { pathname } = useLocation()
  return <footer className="site-footer"><div className="shell">
    {pathname !== '/contact' && <div className="footer-top"><div><p className="eyebrow">Contact</p><h2>Let’s connect<span>.</span></h2></div><Link className="button primary" to="/contact">Contact Jeffrey</Link></div>}
    <div className="footer-bottom"><Link to="/" className="brand" aria-label={`${name} home`}>JA<span>.</span></Link><span>{name}</span><span>Edmond, Oklahoma</span></div>
  </div></footer>
}

function App() {
  const location = useLocation()
  const reducedMotion = useReducedMotion()
  return <>
    <a className="skip" href="#main">Skip to content</a><Header /><RouteEffects />
    <motion.div key={location.pathname} initial={reducedMotion ? false : { opacity: .62 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : .32 }}>
        <Routes location={location}>
          <Route path="/" element={<Home />} /><Route path="/work" element={<Work />} /><Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/about" element={<About />} /><Route path="/experience" element={<Experience />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<Missing />} />
        </Routes>
    </motion.div>
    <Footer />
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><MotionConfig reducedMotion="user"><App /></MotionConfig></BrowserRouter></StrictMode>)
