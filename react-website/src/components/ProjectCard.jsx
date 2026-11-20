import ProjectCover from './ProjectCover'
import { categoryKey } from '../data/projects'
import Icon from './Icon'
import './ProjectCard.css'

const linkIcon = { github: 'github', live: 'live', linkedin: 'linkedin', telegram: 'telegram' }

const ProjectCard = ({ project, onOpen, eager = false }) => {
  const { title, subtitle, summary, tags = [], category, year, links = [] } = project
  const shownTags = tags.slice(0, 4)
  const extra = tags.length - shownTags.length

  return (
    <article className={`project-card cat-${categoryKey(category)}`}>
      <button type="button" className="project-card-hit" onClick={() => onOpen(project)} aria-label={`Open details for ${title}`} />

      <ProjectCover project={project} eager={eager} />

      <div className="project-card-body">
        <div className="project-meta">
          <span className="project-category">
            <span className="project-category-dot" />
            {category}
          </span>
          <span className="project-year">{year}</span>
        </div>

        <h3 className="project-title">{title}</h3>
        {subtitle && <p className="project-subtitle">{subtitle}</p>}
        <p className="project-summary">{summary}</p>

        <ul className="project-tags" aria-label="Technologies">
          {shownTags.map((t) => (
            <li key={t}>{t}</li>
          ))}
          {extra > 0 && <li className="project-tags-more">+{extra}</li>}
        </ul>

        <div className="project-card-footer">
          <span className="project-more">
            Read more <Icon name="arrowRight" size={15} />
          </span>
          <div className="project-links">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
                aria-label={`${title}: ${l.label}`}
                title={l.label}
              >
                <Icon name={linkIcon[l.type] || 'arrowUpRight'} size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
