import { useEffect, useRef, useState } from 'react'
import { profile, stats, projects, experience, services, skills, education } from './data.js'

const NAV = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['services', 'Services'],
  ['skills', 'Skills'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

const ROLES = ['Web Developer', 'Social Media Manager', 'Video Editor']

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/* ---------- hooks & helpers ---------- */

// Fires once when the element scrolls into view.
function useInView(options = { threshold: 0.18 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (!('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, options)
    io.observe(el)
    return () => io.disconnect()
  }, [seen])
  return [ref, seen]
}

// Wraps content so it fades/slides in on scroll.
function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const [ref, seen] = useInView()
  return (
    <Tag
      ref={ref}
      className={'reveal ' + (seen ? 'is-in ' : '') + className}
      style={{ '--d': delay + 'ms', ...(style || {}) }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Counts a number up from 0 once visible. "150+" keeps its suffix.
function Counter({ value }) {
  const [ref, seen] = useInView({ threshold: 0.5 })
  const target = parseInt(value, 10) || 0
  const suffix = value.replace(/^[\d,]+/, '')
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (reduceMotion()) { setN(target); return }
    let raf
    const start = performance.now()
    const dur = 1600
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, target])
  return <strong ref={ref}>{n.toLocaleString()}{suffix}</strong>
}

// Types and deletes each role in turn.
function TypedRole() {
  const [i, setI] = useState(0)
  const [text, setText] = useState(reduceMotion() ? ROLES[0] : '')
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    if (reduceMotion()) return
    const word = ROLES[i]
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1600)
    else if (deleting && text === '') { setDeleting(false); setI((i + 1) % ROLES.length) }
    else t = setTimeout(() => setText(word.slice(0, text.length + (deleting ? -1 : 1))), deleting ? 40 : 75)
    return () => clearTimeout(t)
  }, [text, deleting, i])
  return (
    <span className="typed" aria-label={ROLES.join(', ')}>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  )
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || '' } catch { return '' }
  })
  useEffect(() => {
    const root = document.documentElement
    if (theme) root.setAttribute('data-theme', theme)
    else root.removeAttribute('data-theme')
    try { theme ? localStorage.setItem('theme', theme) : localStorage.removeItem('theme') } catch {}
  }, [theme])
  const isDark = theme ? theme === 'dark' : window.matchMedia?.('(prefers-color-scheme: dark)').matches
  return [isDark, () => setTheme(isDark ? 'light' : 'dark')]
}

/* ---------- chrome ---------- */

function ScrollUI() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setP(h > 0 ? window.scrollY / h : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />
      <a href="#top" className={'totop' + (p > 0.12 ? ' is-on' : '')} aria-label="Back to top">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </a>
    </>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [isDark, toggleTheme] = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const secs = NAV.map(([id]) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    secs.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={'nav' + (scrolled ? ' nav--scrolled' : '')}>
      <a href="#top" className="logo" aria-label="Back to top">
        <span className="logo__mark">T</span>
        <span>{profile.shortName}</span>
      </a>
      <nav id="nav-links" className={'nav__links' + (open ? ' is-open' : '')}>
        {NAV.map(([id, label]) => (
          <a
            key={id}
            href={'#' + id}
            className={active === id ? 'is-active' : ''}
            aria-current={active === id ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="nav__tools">
        <button className="icon-btn" onClick={toggleTheme} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {isDark ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
          )}
        </button>
        <a href="#contact" className="btn btn--solid btn--sm nav__cta">Hire me</a>
        <button
          className="icon-btn nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="burger" data-open={open} />
        </button>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */

function Timeline() {
  const tracks = [
    { name: 'Code', cls: 'code', clips: [['React', 0, 30], ['Node.js', 32, 22], ['JavaScript', 56, 40]] },
    { name: 'Social', cls: 'social', clips: [['Content plan', 6, 28], ['18 → 739 subs', 36, 44]] },
    { name: 'Video', cls: 'video', clips: [['Class 01', 0, 16], ['Class 02', 18, 16], ['Class 03', 36, 16], ['150+ edits', 54, 42]] },
  ]
  return (
    <div className="editor" aria-label="Illustration: a video-editing timeline with tracks for code, social media and video">
      <div className="editor__bar">
        <i /><i /><i />
        <span>tamim_portfolio.proj</span>
      </div>
      <div className="editor__preview">
        <pre className="code" aria-hidden="true">
{`const tamim = {
  builds:  `}<b>"websites"</b>{`,
  grows:   `}<b>"audiences"</b>{`,
  edits:   `}<b>"videos"</b>{`,
};`}
        </pre>
        <div className="rec"><span className="rec__dot" />REC</div>
      </div>
      <div className="editor__tracks">
        <div className="ruler" aria-hidden="true">
          {Array.from({ length: 11 }, (_, i) => (
            <span key={i}>{String(i).padStart(2, '0')}:00</span>
          ))}
        </div>
        {tracks.map((t, ti) => (
          <div className="track" key={t.name}>
            <span className="track__name">{t.name}</span>
            <div className="track__lane">
              {t.clips.map(([label, left, width], ci) => (
                <span
                  key={label}
                  className={'clip clip--' + t.cls}
                  style={{ left: left + '%', width: width + '%', '--d': 500 + ti * 160 + ci * 90 + 'ms' }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="playhead" aria-hidden="true" />
      </div>
    </div>
  )
}

function Hero() {
  // Gentle 3D tilt of the editor following the pointer (desktop only).
  const wrap = useRef(null)
  const onMove = (e) => {
    if (reduceMotion() || !wrap.current) return
    const r = wrap.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    wrap.current.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg')
    wrap.current.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg')
  }
  const onLeave = () => {
    wrap.current?.style.setProperty('--rx', '0deg')
    wrap.current?.style.setProperty('--ry', '0deg')
  }
  return (
    <section className="hero-band" id="top">
      <div className="blob blob--a" aria-hidden="true" />
      <div className="blob blob--b" aria-hidden="true" />
      <div className="hero band">
        <div className="hero__text">
          <p className="hello enter" style={{ '--d': '0ms' }}>
            <span className="status-dot" /> Available for work
          </p>
          <h1 className="enter" style={{ '--d': '80ms' }}>{profile.name}</h1>
          <p className="role enter" style={{ '--d': '160ms' }}>
            I'm a <TypedRole />
          </p>
          <p className="lead enter" style={{ '--d': '240ms' }}>{profile.intro}</p>
          <div className="actions enter" style={{ '--d': '320ms' }}>
            <a className="btn btn--solid" href="#work">
              See my work <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn" href="#contact">Hire me</a>
            {profile.cv && <a className="btn" href={profile.cv}>Download CV</a>}
          </div>
        </div>
        <div className="tilt enter" style={{ '--d': '200ms' }} ref={wrap} onMouseMove={onMove} onMouseLeave={onLeave}>
          <Timeline />
        </div>
      </div>
      <a href="#work" className="scroll-cue" aria-label="Scroll to my work">
        <span />
      </a>
    </section>
  )
}

function Ribbon() {
  const items = ['React', 'JavaScript', 'Node.js', 'Next.js', 'YouTube growth', 'Video editing', 'Content strategy', 'Responsive design', 'Vercel', 'Facebook Pages']
  const row = items.map((t) => <span key={t}>{t}</span>)
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="ribbon__track">{row}{row}</div>
    </div>
  )
}

/* ---------- sections ---------- */

function Stats() {
  const [ref, seen] = useInView({ threshold: 0.4 })
  return (
    <section className="stats band" aria-label="Highlights">
      <div className="stats__grid">
        {stats.map((s, i) => (
          <Reveal className="stat" key={s.label} delay={i * 100}>
            <Counter value={s.value} />
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
      <Reveal className={'growth' + (seen ? ' is-run' : '')} delay={150}>
        <div ref={ref}>
          <p className="growth__title">YouTube channel growth I managed</p>
          <div className="growth__row">
            <span>Start</span>
            <div className="growth__track"><i style={{ width: (18 / 739) * 100 + '%' }} /></div>
            <b>18</b>
          </div>
          <div className="growth__row">
            <span>Now</span>
            <div className="growth__track"><i className="grow" /></div>
            <b>739</b>
          </div>
          <p className="growth__note">About 41× more subscribers</p>
        </div>
      </Reveal>
    </section>
  )
}

function Work() {
  return (
    <section className="band" id="work">
      <Reveal className="head">
        <div>
          <p className="kicker">Portfolio</p>
          <h2>Selected work</h2>
        </div>
        <p>Real websites, live on the web. Click any card to visit.</p>
      </Reveal>
      <div className="projects">
        {projects.map((p, i) => (
          <Reveal
            as="a"
            delay={i * 120}
            className="project"
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            style={{ '--c': p.color }}
          >
            <div className="browser">
              <div className="browser__bar" aria-hidden="true">
                <i /><i /><i />
                <span>{p.host}</span>
              </div>
              <div className="browser__shot">
                <img src={p.image} alt={p.title + ' website homepage'} loading="lazy" width="1000" height="467" />
                <span className="browser__overlay" aria-hidden="true">Visit live site ↗</span>
              </div>
            </div>
            <div className="project__info">
              <span className="pill">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <ul className="stack">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <span className="visit">Visit site <span className="arrow" aria-hidden="true">↗</span></span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="band band--alt" id="experience">
      <Reveal className="head">
        <div>
          <p className="kicker">Career</p>
          <h2>Experience</h2>
        </div>
        <p>Hands-on work across media and development.</p>
      </Reveal>
      <ol className="xp">
        {experience.map((x, i) => (
          <Reveal as="li" className="xp__item" key={x.company + x.role} delay={i * 120}>
            <span className="xp__dot" aria-hidden="true" />
            <div className="xp__card">
              <div className="xp__top">
                <div>
                  <h3>{x.role}</h3>
                  <p className="xp__co">
                    {x.url ? (
                      <a href={x.url} target="_blank" rel="noreferrer">{x.company} <span aria-hidden="true">↗</span></a>
                    ) : x.company}
                  </p>
                </div>
                <span className="xp__time">{x.duration}</span>
              </div>
              <ul className="xp__points">
                {x.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <ul className="stack">
                {x.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

const ICONS = {
  'Web Development': (
    <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="8" width="40" height="30" rx="5" /><path d="M18 19l-5 5 5 5M30 19l5 5-5 5M26 17l-4 14" /></svg>
  ),
  'Social Media Management': (
    <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 38l10-12 8 7 16-19" /><path d="M31 14h9v9" /></svg>
  ),
  'Video Editing': (
    <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="10" width="40" height="28" rx="5" /><path d="M20 18v12l10-6z" /></svg>
  ),
}

function Services() {
  return (
    <section className="band" id="services">
      <Reveal className="head">
        <div>
          <p className="kicker">Services</p>
          <h2>What I do</h2>
        </div>
        <p>Three skills that work well together: build the site, grow the audience, make the content.</p>
      </Reveal>
      <div className="services">
        {services.map((s, i) => (
          <Reveal as="article" className="service" key={s.title} delay={i * 120}>
            <div className="service__icon">{ICONS[s.title]}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>
              {s.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Process() {
  const steps = [
    ['Discuss', 'We talk about your goals, audience and timeline, and agree on what to build.'],
    ['Design & build', 'I design and develop it, sharing progress so you can give feedback early.'],
    ['Launch', 'I deploy it live, test it on phones and desktop, and hand everything over.'],
    ['Grow', 'Optional: content, social media and video to bring people to what we built.'],
  ]
  return (
    <section className="band band--alt" aria-labelledby="process-title">
      <Reveal className="head">
        <div>
          <p className="kicker">Process</p>
          <h2 id="process-title">How we'll work together</h2>
        </div>
      </Reveal>
      <ol className="process">
        {steps.map(([t, d], i) => (
          <Reveal as="li" key={t} delay={i * 110}>
            <span className="process__n">{i + 1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

function Skills() {
  const groups = ['Code', 'Social', 'Video']
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? skills : skills.filter((s) => s.group === active)
  return (
    <section className="band" id="skills">
      <Reveal className="head">
        <div>
          <p className="kicker">Toolkit</p>
          <h2>Skills & tools</h2>
        </div>
      </Reveal>
      <Reveal className="filters" role="tablist" aria-label="Filter skills">
        {['All', ...groups].map((g) => (
          <button key={g} role="tab" aria-selected={active === g} className="filter" onClick={() => setActive(g)}>
            {g}
            <span className="filter__count">{g === 'All' ? skills.length : skills.filter((s) => s.group === g).length}</span>
          </button>
        ))}
      </Reveal>
      <ul className="skills" key={active}>
        {shown.map((s, i) => (
          <li key={s.name} className={'skill skill--' + s.group.toLowerCase()} style={{ '--d': i * 35 + 'ms' }}>{s.name}</li>
        ))}
      </ul>
    </section>
  )
}

function About() {
  return (
    <section className="band band--alt about" id="about">
      <Reveal>
        <p className="kicker">About</p>
        <h2>About me</h2>
        <p>
          I'm {profile.name}, a Computer Science & Engineering graduate from {education.school}. I work
          across web development, social media and video — so I understand both how a product is built
          and how people find it.
        </p>
        <p>
          I've built and deployed websites for real businesses, grown a YouTube channel from 18 to 739
          subscribers, and edited more than 150 class videos for online teaching.
        </p>
      </Reveal>
      <Reveal className="edu" delay={150}>
        <span className="pill">Education</span>
        <h3>{education.degree}</h3>
        <p>{education.school}</p>
        <span className="edu__badge">✓ Graduated</span>
      </Reveal>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }
  const links = [
    profile.email && ['Email', 'mailto:' + profile.email, profile.email],
    profile.whatsapp && ['WhatsApp', 'https://wa.me/880' + profile.whatsapp.replace(/\D/g, '').replace(/^0/, ''), profile.whatsapp],
    profile.phone && ['Phone', 'tel:' + profile.phone.replace(/\s/g, ''), profile.phone],
    profile.github && ['GitHub', profile.github],
    profile.linkedin && ['LinkedIn', profile.linkedin],
    profile.facebook && ['Facebook', profile.facebook],
    profile.youtube && ['YouTube', profile.youtube],
  ].filter(Boolean)
  return (
    <section className="contact band" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <Reveal>
        <h2>Have a project in mind?</h2>
        <p>I'm open to freelance work and full-time roles in web development, social media and video editing. I usually reply within a day.</p>
      </Reveal>
      {links.length > 0 && (
        <Reveal className="contact__links" delay={120}>
          {links.map(([label, href, text]) => (
            <a key={label} className="btn btn--light" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              {label}{text ? ': ' + text : ''}
            </a>
          ))}
          {profile.email && (
            <button type="button" className="btn btn--ghost" onClick={copy}>
              {copied ? '✓ Email copied' : 'Copy email'}
            </button>
          )}
        </Reveal>
      )}
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <a href="#top" className="logo">
          <span className="logo__mark">T</span>
          <span>{profile.name}</span>
        </a>
        <nav className="footer__nav" aria-label="Footer">
          {NAV.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
        </nav>
      </div>
      <p>© {new Date().getFullYear()} {profile.name}. Built with React.</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#work" className="skip">Skip to content</a>
      <ScrollUI />
      <Nav />
      <main>
        <Hero />
        <Ribbon />
        <Stats />
        <Work />
        <Experience />
        <Services />
        <Process />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
