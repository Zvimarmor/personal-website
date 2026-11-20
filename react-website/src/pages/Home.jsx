import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import Gallery from '../components/Gallery'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import Icon from '../components/Icon'
import { HeroPlants, EdgePlant } from '../components/Plants'
import { projectsData, CATEGORIES, categoryKey } from '../data/projects'
import './Home.css'

const focus = {
  Research: 'Learning rules, neural decoding and model editing, with careful statistics.',
  'AI & ML': 'Assistants, pipelines and models. Preferably private, ideally running locally.',
  'Web Apps': 'Full-stack products in production, used by real people at events and in units.',
  'Tools & Games': 'Small programs that scratch an itch, from a Jerusalem junction to Breakout.',
}

// Fade sections in as they scroll into view.
const useReveal = () => {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const items = root.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 }
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}

const Home = () => {
  const ref = useReveal()
  const [open, setOpen] = useState(null)
  const featured = projectsData.filter((p) => p.featured)
  const latest = [...new Set(projectsData.map((p) => p.year))].sort().at(-1)

  return (
    <Layout className="home">
      <div ref={ref}>
        {/* ── Hero ── */}
        <section className="hero container">
          <HeroPlants />
          <p className="eyebrow hero-eyebrow reveal">
            <span className="hero-pulse" aria-hidden="true" />
            AI · Computational Neuroscience · Philosophy
          </p>
          <h1 className="hero-title reveal">
            Hi, I&rsquo;m Zvi.
            <br />
            <span className="hero-title-soft">
              I build at the edge of <em>minds</em> &amp; <em>machines</em>.
            </span>
          </h1>
          <p className="hero-lede reveal">
            I work where artificial intelligence meets the brain: biologically plausible learning rules, neural decoding
            and model editing. I also ship AI assistants and full-stack apps that people use every day.
          </p>
          <div className="hero-cta reveal">
            <Link to="/projects" className="btn btn--primary">
              Explore projects <Icon name="arrowRight" size={16} />
            </Link>
            <a href="/zvimarmor_cv.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <Icon name="file" size={16} /> Resume
            </a>
            <div className="hero-socials">
              <a href="https://github.com/zvimarmor" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Icon name="github" size={19} />
              </a>
              <a href="https://www.linkedin.com/in/zvimarmor" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" size={19} />
              </a>
            </div>
          </div>
        </section>

        {/* ── Focus areas ── */}
        <section className="container section section--overlap">
          <div className="focus-grid">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat}
                to={`/projects?category=${encodeURIComponent(cat)}`}
                className={`focus-card reveal cat-${categoryKey(cat)}`}
                data-index={`0${i + 1}`}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span className="focus-index">0{i + 1}</span>
                <h3 className="focus-title">{cat}</h3>
                <p className="focus-text">{focus[cat]}</p>
                <span className="focus-count">
                  {projectsData.filter((p) => p.category === cat).length} projects
                  <Icon name="arrowUpRight" size={14} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Featured ── */}
        <section className="container section">
          <EdgePlant side="left" src="palm" className="edge-featured" />
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">Selected work · {latest}</p>
              <h2 className="section-title">Recent projects</h2>
            </div>
            <Link to="/projects" className="section-link">
              All {projectsData.length} projects <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <div className="project-grid">
            {featured.map((p) => (
              <div key={p.slug} className="reveal">
                <ProjectCard project={p} onOpen={setOpen} />
              </div>
            ))}
          </div>
        </section>

        {/* ── Gallery ── */}
        <section className="container section">
          <EdgePlant side="right" src="monsteraA" className="edge-gallery" />
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">Away from the keyboard</p>
              <h2 className="section-title">Life, in pictures</h2>
            </div>
          </div>
          <div className="reveal">
            <Gallery />
          </div>
        </section>
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </Layout>
  )
}

export default Home
