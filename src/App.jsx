import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import './App.css'

function CursorFollower() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 150, damping: 15 })
  const springY = useSpring(cursorY, { stiffness: 150, damping: 15 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }
    const enter = () => setHovered(true)
    const leave = () => setHovered(false)

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, .stack-tag, .wc-link, .highlight-card, .work-card, .stack-cat-group').forEach((el) => {
      el.addEventListener('mouseenter', enter)
      el.addEventListener('mouseleave', leave)
    })

    return () => {
      window.removeEventListener('mousemove', move)
    }
  }, [cursorX, cursorY])

  return (
    <motion.div
      className={`cursor-follower ${hovered ? 'cursor-hovered' : ''}`}
      style={{ x: springX, y: springY }}
    />
  )
}

const works = [
  {
    id: '01',
    title: 'Team Sabadoor FX',
    category: 'Event Equipment Rental',
    desc: 'A polished rental platform for professional event and concert equipment including SFX machines, fog machines, lighting rigs, and more. Built to handle bookings, equipment availability, and inquiries seamlessly.',
    tags: ['React', 'Framer Motion', 'Tailwind CSS'],
    link: 'https://teamsabadoorfx.store/',
  },
  {
    id: '02',
    title: 'Smart Sales',
    category: 'Sales Management Platform',
    desc: 'A full-stack web application built to help businesses manage their sales processes, track inventory levels, and gain insights through advanced analytics and AI forecasting tools. Features robust role-based access control to protect sensitive data.',
    tags: ['React', 'Tailwind CSS', 'Django', 'PostgreSQL'],
    link: 'https://github.com/NaodOg/smart-sales.git',
  },
  {
    id: '03',
    title: 'EthioSabadoor',
    category: 'Security Services',
    desc: 'A professional online presence for a security company providing trained security guards and advanced surveillance equipment. Showcasing services, team capabilities, and client trust.',
    tags: ['React', 'Framer Motion', 'Tailwind CSS'],
    link: 'https://ethiosabadoor.com/',
  },
  {
    id: '04',
    title: 'MyWork',
    category: 'Freelance Job Platform',
    desc: 'A freelance marketplace connecting jobseekers with HR recruiters. Built to streamline the hiring process, allowing freelancers to showcase their skills and recruiters to find the right talent efficiently.',
    tags: ['HTML', 'CSS', 'Django', 'MySQL'],
    link: 'https://github.com/NaodOg/MyWork.git',
  },
]

const stack = {
  frontend: ['React', 'Next.js', 'Vue 3', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
  backend: ['Node.js', 'Python', 'Go', 'GraphQL', 'REST APIs', 'WebSockets'],
  infra: ['PostgreSQL', 'Redis', 'MongoDB', 'Docker', 'AWS'],
}

function useSectionReveal(threshold = 0.1) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: threshold })
  return [ref, isInView]
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <a href="#" className="nav-logo">NM</a>
      <ul className="nav-links">
        {['About', 'Work', 'Stack', 'Contact'].map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`}>{link}</a>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid-lines" />
      <div className="hero-deco-tl" />
      <div className="hero-deco-tr" />
      <div className="hero-deco-br" />
      <div className="hero-deco-bl" />
      <div className="hero-inner">
        <motion.p
          className="hero-role"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Full Stack Developer
        </motion.p>
        <div className="hero-name-wrap">
          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Naod
          </motion.h1>
          <motion.h1
            className="hero-name hero-name-last"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            Masresha
          </motion.h1>
        </div>
        <motion.div
          className="hero-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
        <motion.a
          href="#about"
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <span>Scroll</span>
          <div className="scroll-bar" />
        </motion.a>
      </div>
    </section>
  )
}

function AboutSection() {
  const [ref, isInView] = useSectionReveal(0.1)

  const highlights = [
    { num: '01', title: 'Computer Science Graduate' },
    { num: '02', title: 'React Ecosystem Expert' },
    { num: '03', title: 'Django Backend Development' },
    { num: '04', title: 'Full-Stack JavaScript' },
    { num: '05', title: 'Clean Architecture Design' },
  ]

  return (
    <section className="about" id="about">
      <div ref={ref} className="section-container">
        <motion.div
          className="about-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-left">
            <div className="about-label-col">
              <span className="col-num">01</span>
              <span className="col-label">About</span>
            </div>
            <p className="about-lead">
              I'm Naod Masresha — a Computer Science graduate in Addis Ababa, passionate about building clean, high-performance web applications.
            </p>
            <div className="about-body">
              <p>
                I craft digital experiences that combine solid engineering with sharp design thinking. React on the frontend, Django on the backend. I build full-stack products that are fast, scalable, and actually enjoyable to use.
              </p>
              <p>
                From architecture to deployment, I build products that are fast, scalable, and built to last.
              </p>
            </div>
          </div>
          <div className="about-right">
            <span className="highlight-label">Highlights</span>
            <div className="highlight-grid">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.num}
                  className="highlight-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                >
                  <span className="highlight-num">{h.num}</span>
                  <span className="highlight-title">{h.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function WorkCard({ work, index }) {
  const [ref, isInView] = useSectionReveal(0.1)

  return (
    <motion.article
      ref={ref}
      className="work-card"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="wc-top">
        <span className="wc-num">{work.id}</span>
        <span className="wc-cat">{work.category}</span>
      </div>
      <h3 className="wc-title">{work.title}</h3>
      <p className="wc-desc">{work.desc}</p>
      <div className="wc-bottom">
        <div className="wc-tags">
          {work.tags.map((t) => (
            <span key={t} className="wc-tag">{t}</span>
          ))}
        </div>
        <a href={work.link} className="wc-link">
          View
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </motion.article>
  )
}

function WorkSection() {
  const [ref, isInView] = useSectionReveal(0.05)

  return (
    <section className="works" id="work">
      <div ref={ref} className="section-container">
        <motion.div
          className="works-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label-row">
            <span className="col-num">02</span>
            <span className="col-label">Selected Work</span>
          </div>
          <h2 className="works-heading">Things I've Built</h2>
        </motion.div>
        <div className="works-grid">
          {works.map((w, i) => (
            <WorkCard key={w.id} work={w} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StackSection() {
  const [ref, isInView] = useSectionReveal(0.1)

  const allTags = [...stack.frontend, ...stack.backend, ...stack.infra]

  return (
    <section className="stack" id="stack">
      <div ref={ref} className="section-container">
        <motion.div
          className="stack-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label-row">
            <span className="col-num">03</span>
            <span className="col-label">Tech Stack</span>
          </div>
          <h2 className="stack-heading">Tools I Work With</h2>
        </motion.div>

        <motion.div
          className="stack-categories"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="stack-cat-group">
            <span className="stack-cat-label">Frontend</span>
            <div className="stack-tags">
              {stack.frontend.map((t) => (
                <span key={t} className="stack-tag">{t}</span>
              ))}
            </div>
          </div>
          <div className="stack-cat-group">
            <span className="stack-cat-label">Backend</span>
            <div className="stack-tags">
              {stack.backend.map((t) => (
                <span key={t} className="stack-tag">{t}</span>
              ))}
            </div>
          </div>
          <div className="stack-cat-group">
            <span className="stack-cat-label">Infra</span>
            <div className="stack-tags">
              {stack.infra.map((t) => (
                <span key={t} className="stack-tag">{t}</span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="stack-all"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <span className="stack-all-label">All Technologies</span>
          <div className="stack-marquee">
            <div className="marquee-track">
              {[...allTags, ...allTags, ...allTags].map((t, i) => (
                <span key={`${t}-${i}`} className="marquee-item">
                  {t}
                  <span className="marquee-dot" />
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [ref, isInView] = useSectionReveal(0.1)

  return (
    <section className="contact" id="contact">
      <div ref={ref} className="section-container">
        <motion.div
          className="contact-inner"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="contact-top">
            <div className="section-label-row">
              <span className="col-num">04</span>
              <span className="col-label">Contact</span>
            </div>
            <p className="contact-status">Available for projects</p>
          </div>
          <div className="contact-deco" />
          <div className="contact-deco-2" />
          <a href="mailto:naodmasreshaa@gmail.com" className="contact-email">naodmasreshaa@gmail.com</a>
          <a href="tel:+251947892090" className="contact-phone">+251 94 789 2090</a>
          <div className="contact-links">
            <a href="https://github.com/NaodOg" className="contact-link" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#" className="contact-link">LinkedIn</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2024 Naod Masresha</p>
      <p>React + Vite</p>
    </footer>
  )
}

export default function App() {
  return (
    <div className="portfolio">
      <CursorFollower />
      <div className="grain-overlay" />
      <Navbar />
      <main>
        <Hero />
        <div className="section-divider">
          <span className="divider-line" />
          <span className="divider-text">Scroll</span>
          <span className="divider-line" />
        </div>
        <AboutSection />
        <div className="section-divider">
          <span className="divider-line" />
          <span className="divider-text">Next</span>
          <span className="divider-line" />
        </div>
        <WorkSection />
        <div className="section-divider">
          <span className="divider-line" />
          <span className="divider-text">More</span>
          <span className="divider-line" />
        </div>
        <StackSection />
        <div className="section-divider">
          <span className="divider-line" />
          <span className="divider-text">End</span>
          <span className="divider-line" />
        </div>
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
