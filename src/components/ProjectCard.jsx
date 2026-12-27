import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectVisual } from './ProjectVisual.jsx'

export function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <Link className="project-card-visual-link" to={`/projects/${project.slug}`} aria-label={`View details for ${project.title}`}>
        <ProjectVisual visual={project.visual} compact />
      </Link>
      <div className="project-card-content">
        <div className="project-card-meta">
          <span className="project-number">{project.number}</span>
          <span className={`status-pill status-${project.status.toLowerCase().replaceAll(' ', '-')}`}>{project.status}</span>
        </div>
        <p className="project-category">{project.category}</p>
        <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-actions">
          <Link className="text-link" to={`/projects/${project.slug}`}>Project details <ArrowUpRight size={16} /></Link>
          {project.repoUrl ? (
            <a className="text-link" href={project.repoUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
          ) : (
            <span className="link-placeholder">GitHub link to add</span>
          )}
        </div>
      </div>
    </article>
  )
}
