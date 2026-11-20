// Cover for a project: its screenshot, or a generated typographic cover
// tinted by category when there is no screenshot.
import { categoryKey } from '../data/projects'

const ProjectCover = ({ project, eager = false }) => {
  const key = categoryKey(project.category)

  if (project.image) {
    return (
      <div className={`project-cover project-cover--image cat-${key}`}>
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
    )
  }

  return (
    <div className={`project-cover project-cover--generated cat-${key}`} aria-hidden="true">
      <svg className="project-cover-pattern" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 7 }).map((_, i) => (
          <circle key={i} cx="330" cy="40" r={30 + i * 34} fill="none" stroke="currentColor" strokeWidth="1" />
        ))}
      </svg>
      <span className="project-cover-title">{project.title}</span>
    </div>
  )
}

export default ProjectCover
