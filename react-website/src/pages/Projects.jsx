import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Layout from '../components/Layout'
import { HeaderPlants } from '../components/Plants'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import { projectsData, CATEGORIES, categoryKey } from '../data/projects'
import './Projects.css'

const Projects = () => {
  const [params, setParams] = useSearchParams()
  const active = params.get('category') || 'All'
  const openSlug = params.get('project')

  const counts = useMemo(() => {
    const c = { All: projectsData.length }
    CATEGORIES.forEach((cat) => (c[cat] = projectsData.filter((p) => p.category === cat).length))
    return c
  }, [])

  const visible = active === 'All' ? projectsData : projectsData.filter((p) => p.category === active)
  const openProject = projectsData.find((p) => p.slug === openSlug) || null

  const update = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <Layout>
      <div className="container">
        <header className="page-header">
          <HeaderPlants />
          <p className="eyebrow">Portfolio · {projectsData.length} projects</p>
          <h1 className="page-title">Things I&rsquo;ve built</h1>
          <p className="page-lede">
            Research code in computational neuroscience and machine learning, AI tools I use every day, and full-stack
            apps that run real events and real units. Click any project for the full story.
          </p>
        </header>

        <div className="filter-bar" role="toolbar" aria-label="Filter projects by category">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chip${active === cat ? ' is-active' : ''}${cat !== 'All' ? ` cat-${categoryKey(cat)}` : ''}`}
              aria-pressed={active === cat}
              onClick={() => update({ category: cat === 'All' ? null : cat })}
            >
              {cat !== 'All' && <span className="filter-dot" />}
              {cat}
              <span className="filter-count">{counts[cat]}</span>
            </button>
          ))}
        </div>

        <div className="project-grid">
          {visible.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              eager={i < 3}
              onOpen={(p) => update({ project: p.slug })}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={openProject} onClose={() => update({ project: null })} />
    </Layout>
  )
}

export default Projects
