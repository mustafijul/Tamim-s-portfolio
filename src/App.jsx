import { useEffect, useState } from 'react'
import { profile, stats, projects, services, skills, education } from './data.js'

const NAV = [
  ['work', 'Work'],
  ['services', 'Services'],
  ['skills', 'Skills'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={'nav' + (scrolled ? ' nav--scrolled' : '')}>
      <a href="#top" className="logo" aria-label="Back to top">
        <span className="logo__mark">T</span>
        <span>{profile.shortName}</span>
      </a>
      <button
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sr">Menu</span>
        <span className="burger" data-open={open} />
      </button>
      <nav id="nav-links" className={'nav__links' + (open ? ' is-open' : '')}>
        {NAV.map(([id, label]) => (
          <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

/* The hero picture: an editing timeline — code, social and video as tracks. */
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
        {tracks.map((t) => (
          <div className="track" key={t.name}>
            <span className="track__name">{t.name}</span>
            <div className="track__lane">
              {t.clips.map(([label, left, width]) => (
                <span
                  key={label}
                  className={'clip clip--' + t.cls}
                  style={{ left: left + '%', width: width + '%' }}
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
  return (
    <section className="hero band" id="top">
      <div className="hero__text">
        <p className="hello">Hi, I'm</p>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="btn btn--solid" href="#work">See my work</a>
          <a className="btn" href="#contact">Hire me</a>
          {profile.cv && <a className="btn" href={profile.cv}>Download CV</a>}
        </div>
      </div>
      <Timeline />
    </section>
  )
}

function Stats() {
  return (
    <section className="stats band" aria-label="Highlights">
      <div className="stats__grid">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="growth">
        <p className="growth__title">YouTube channel growth I managed</p>
        <div className="growth__row">
          <span>Start</span>
          <div className="growth__track"><i style={{ width: (18 / 739) * 100 + '%' }} /></div>
          <b>18</b>
        </div>
        <div className="growth__row">
          <span>Now</span>
          <div className="growth__track"><i className="grow" style={{ width: '100%' }} /></div>
          <b>739</b>
        </div>
        <p className="growth__note">About 41× more subscribers</p>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="band" id="work">
      <div className="head">
        <h2>Selected work</h2>
        <p>Real websites, live on the web. Click any card to visit.</p>
      </div>
      <div className="projects">
        {projects.map((p, i) => (
          <a className="project" key={p.title} href={p.url} target="_blank" rel="noreferrer" style={{ '--c': p.color }}>
            <div className="browser" aria-hidden="true">
              <div className="browser__bar">
                <i /><i /><i />
                <span>{p.host}</span>
              </div>
              <div className="browser__body">
                <span className="browser__title">{p.title}</span>
                <span className="browser__line" />
                <span className="browser__line browser__line--short" />
                <span className="browser__btn" />
                <span className="browser__shape" data-v={i % 3} />
              </div>
            </div>
            <div className="project__info">
              <span className="pill">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <ul className="stack">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <span className="visit">Visit site <span aria-hidden="true">↗</span></span>
            </div>
          </a>
        ))}
      </div>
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
    <section className="band band--alt" id="services">
      <div className="head">
        <h2>What I do</h2>
        <p>Three skills that work well together: build the site, grow the audience, make the content.</p>
      </div>
      <div className="services">
        {services.map((s) => (
          <article className="service" key={s.title}>
            <div className="service__icon">{ICONS[s.title]}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>
              {s.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  const groups = ['Code', 'Social', 'Video']
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? skills : skills.filter((s) => s.group === active)
  return (
    <section className="band" id="skills">
      <div className="head">
        <h2>Skills & tools</h2>
      </div>
      <div className="filters" role="tablist" aria-label="Filter skills">
        {['All', ...groups].map((g) => (
          <button key={g} role="tab" aria-selected={active === g} className="filter" onClick={() => setActive(g)}>
            {g}
          </button>
        ))}
      </div>
      <ul className="skills">
        {shown.map((s) => (
          <li key={s.name} className={'skill skill--' + s.group.toLowerCase()}>{s.name}</li>
        ))}
      </ul>
    </section>
  )
}

function About() {
  return (
    <section className="band band--alt about" id="about">
      <div>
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
      </div>
      <div className="edu">
        <span className="pill">Education</span>
        <h3>{education.degree}</h3>
        <p>{education.school}</p>
        <span className="edu__badge">Graduated</span>
      </div>
    </section>
  )
}

function Contact() {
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
      <h2>Have a project in mind?</h2>
      <p>I'm open to freelance work and full-time roles in web development, social media and video editing.</p>
      {links.length > 0 && (
        <div className="contact__links">
          {links.map(([label, href, text]) => (
            <a key={label} className="btn btn--light" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              {label}{text ? ': ' + text : ''}
            </a>
          ))}
        </div>
      )}
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Work />
        <Services />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name}. Built with React.
      </footer>
    </>
  )
}
