import { useEffect, useRef } from 'react'
import { profile, skills, projects, experience, education, certificates } from './data.js'
import { covers } from './covers.js'
import { Icon, GitHubMark } from './Drawings.jsx'

function Hero() {
  return (
    <header className="hero">
      <div className="wrap top">
        <a className="logo" href="#">{profile.name}</a>
        <nav aria-label="Sections">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
        </nav>
        <a className="button outline" href="#contact">Contact me</a>
      </div>

      <div className="wrap hero-main">
        <h1>
          {profile.name}
          <span>{profile.role}</span>
        </h1>
        <p className="intro">{profile.intro}</p>
        <div className="actions">
          <a className="button" href="#projects">See my projects</a>
          <a className="button outline" href={profile.linkedin}>LinkedIn</a>
          {profile.github && <a className="button outline" href={profile.github}>GitHub</a>}
        </div>
        <dl className="facts">
          <div>
            <dt>Currently</dt>
            <dd>{experience.title}</dd>
            <dd>{experience.place}</dd>
          </div>
          <div>
            <dt>Education</dt>
            <dd>{education[0].title}</dd>
            <dd>{education[0].place}</dd>
          </div>
          <div>
            <dt>Available for</dt>
            <dd>{profile.availableFor}</dd>
            <dd>{profile.location}</dd>
          </div>
        </dl>
      </div>

      <div className="band">
        <ul className="wrap" aria-label="Main tools">
          {profile.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </div>
    </header>
  )
}

function About() {
  return (
    <section id="about" className="wrap">
      <h2>About me</h2>
      <p className="about">{profile.about}</p>
      <ul className="skills">
        {skills.map((skill) => (
          <li key={skill.title}>
            <Icon name={skill.icon} />
            <div>
              <h3>{skill.title}</h3>
              <p>{skill.text}</p>
              <p className="items">{skill.items.join(', ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="sky">
      <div className="wrap">
        <h2>Experience</h2>
        <div className="job">
          <div>
            <h3>{experience.title}</h3>
            <p>{experience.place}</p>
            <p>{experience.dates}</p>
          </div>
          <div>
            <p className="job-text">{experience.text}</p>
            <ul>
              {experience.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

const SLIDE_SPEED = 45 // pixels per second

function ProjectCard({ project, copy }) {
  return (
    <li>
      {project.image
        ? <img className="cover" src={project.image} alt={`Screenshot of ${project.title}`} />
        : (
          <div className="cover" aria-hidden="true">
            <pre>{covers[project.cover]}</pre>
            <span>{project.title}</span>
          </div>
        )}
      <div className="card-text">
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <p className="items">{project.stack.join(', ')}</p>
        {project.links.length > 0 && (
          <div className="links">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                aria-label={`${link.label}: ${project.title}`}
                tabIndex={copy ? -1 : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </li>
  )
}

function Projects() {
  const slider = useRef(null)

  // Scrolls the strip left. The list is rendered twice, so jumping back by one
  // list width is invisible and the loop never ends.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = slider.current
    const canHover = window.matchMedia('(hover: hover)').matches
    let position = el.scrollLeft
    let last = performance.now()
    let touchedUntil = 0
    let frame

    const hold = () => { touchedUntil = Infinity }
    const release = () => { touchedUntil = performance.now() + 2000 }

    function step(now) {
      const seconds = Math.min(now - last, 100) / 1000
      last = now
      const paused = now < touchedUntil
        || (canHover && el.matches(':hover'))
        || el.querySelector(':focus-visible')
      // Pick up from wherever the visitor scrolled or swiped to
      if (Math.abs(el.scrollLeft - position) > 2) position = el.scrollLeft
      if (!paused) {
        const listWidth = el.children[1].offsetLeft - el.children[0].offsetLeft
        position = (position + SLIDE_SPEED * seconds) % listWidth
        el.scrollLeft = position
      }
      frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    el.addEventListener('touchstart', hold, { passive: true })
    el.addEventListener('touchend', release)
    el.addEventListener('touchcancel', release)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('touchstart', hold)
      el.removeEventListener('touchend', release)
      el.removeEventListener('touchcancel', release)
    }
  }, [])

  return (
    <section id="projects">
      <div className="wrap">
        <h2 className="ruled">Projects</h2>
        <div className="slider" ref={slider}>
          <ul className="projects">
            {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
          </ul>
          <ul className="projects" aria-hidden="true">
            {projects.map((project) => <ProjectCard key={project.title} project={project} copy />)}
          </ul>
        </div>
        <div className="more">
          {profile.github && <a href={profile.github}><GitHubMark />See all on GitHub</a>}
        </div>
      </div>
    </section>
  )
}

function Credentials({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.place}</p>
          <p>{item.dates}</p>
        </li>
      ))}
    </ul>
  )
}

function Education() {
  return (
    <section id="education" className="wrap education">
      <h2>Education</h2>
      <Credentials items={education} />
      <h2 id="certificates">Certificates</h2>
      <Credentials items={certificates} />
    </section>
  )
}

function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Have a project in mind? Let's talk.</h2>
        <p>
          <a className="button coral" href={`mailto:${profile.email}`}>Email me</a>
          <a href={profile.linkedin}>LinkedIn</a>
          {profile.github && <a href={profile.github}>GitHub</a>}
        </p>
        <p>{profile.email}</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Experience />
        <Projects />
        <Education />
      </main>
      <Contact />
    </>
  )
}
