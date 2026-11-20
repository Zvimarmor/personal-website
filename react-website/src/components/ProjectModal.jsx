import { useEffect, useRef } from 'react'
import ProjectCover from './ProjectCover'
import { categoryKey } from '../data/projects'
import Icon from './Icon'
import './ProjectModal.css'

const linkIcon = { github: 'github', live: 'live', linkedin: 'linkedin', telegram: 'telegram' }

const ProjectModal = ({ project, onClose }) => {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) {
      dialog.showModal()
      dialog.scrollTop = 0
      document.body.style.overflow = 'hidden'
    } else if (!project && dialog.open) {
      dialog.close()
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  // Close when clicking the backdrop (outside the panel).
  const onClick = (e) => {
    if (e.target === ref.current) onClose()
  }

  return (
    <dialog
      ref={ref}
      className="project-modal"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={onClick}
      aria-labelledby="project-modal-title"
    >
      {project && (
        <div className={`project-modal-panel cat-${categoryKey(project.category)}`}>
          <button type="button" className="project-modal-close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={18} />
          </button>

          {project.gallery ? (
            <figure className="project-modal-gallery">
              <div className="project-modal-gallery-row">
                {project.gallery.map((img) => (
                  <img key={img.src} src={img.src} alt={img.alt} />
                ))}
              </div>
              {project.caption && <figcaption>{project.caption}</figcaption>}
            </figure>
          ) : (
            <ProjectCover project={project} eager />
          )}

          <div className="project-modal-body">
            <div className="project-meta">
              <span className="project-category">
                <span className="project-category-dot" />
                {project.category}
              </span>
              <span className="project-year">{project.year}</span>
            </div>

            <h2 id="project-modal-title" className="project-modal-title">
              {project.title}
            </h2>
            {project.subtitle && <p className="project-modal-subtitle">{project.subtitle}</p>}

            <div className="project-modal-links">
              {project.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn--sm ${i === 0 ? 'btn--primary' : 'btn--ghost'}`}
                >
                  <Icon name={linkIcon[l.type] || 'arrowUpRight'} size={15} />
                  {l.label}
                </a>
              ))}
            </div>

            <p className="project-modal-summary">{project.summary}</p>

            <div className="prose" dangerouslySetInnerHTML={{ __html: project.details }} />

            {project.tags?.length > 0 && (
              <ul className="project-tags project-modal-tags" aria-label="Technologies">
                {project.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

export default ProjectModal
