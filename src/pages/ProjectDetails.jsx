import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, GitBranch } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProjectVisual } from '../components/ProjectVisual.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { projects } from '../data/projects.js'
import { NotFound } from './NotFound.jsx'

export function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  useEffect(() => {
    if (!project) return undefined

    const previousTitle = document.title
    const descriptionTag = document.querySelector('meta[name="description"]')
    const previousDescription = descriptionTag?.content
    document.title = `${project.title} | defthsan`
    if (descriptionTag) descriptionTag.content = project.description

    return () => {
      document.title = previousTitle
      if (descriptionTag && previousDescription) descriptionTag.content = previousDescription
    }
  }, [project])

  if (!project) {
    return <NotFound />
  }

  return (
    <article className="project-detail page-shell">
      <Link className="back-link" to="/#projects"><ArrowLeft size={16} /> All projects</Link>
      <Reveal className="project-detail-intro">
        <div className="project-detail-copy">
          <p className="eyebrow">{project.number} / {project.category}</p>
          <span className={`status-pill status-${project.status.toLowerCase().replaceAll(' ', '-')}`}>{project.status}</span>
          <h1>{project.title}</h1>
          <p className="project-detail-description">{project.description}</p>
          <ul className="tag-list">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <div className="project-actions">
            {project.repoUrl ? (
              <a className="button button-secondary" href={project.repoUrl} target="_blank" rel="noreferrer"><GitBranch size={17} /> Repository <ArrowUpRight size={15} /></a>
            ) : <span className="link-placeholder">Repository URL to add</span>}
            {project.demoUrl ? (
              <a className="button button-primary" href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>
            ) : <span className="link-placeholder">Live demo URL to add</span>}
          </div>
        </div>
        <div className="project-detail-art">
          <ProjectVisual visual={project.visual} />
          <p className="visual-note">Visual placeholder — add real project screenshots when available.</p>
        </div>
      </Reveal>

      <div className="project-detail-grid">
        <Reveal className="detail-panel">
          <p className="eyebrow">{project.featureLabel}</p>
          <h2>{project.status === 'In development' ? 'What’s in the build' : 'Planned scope'}</h2>
          <ul className="detail-list">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </Reveal>
        <Reveal className="detail-panel">
          <p className="eyebrow">TECHNICAL NOTES</p>
          <h2>{project.status === 'In development' ? 'Implementation' : 'Proposed direction'}</h2>
          <ul className="detail-list">
            {project.technicalNotes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </Reveal>
        <Reveal className="detail-panel detail-panel-wide">
          <p className="eyebrow">DOCUMENT AS YOU BUILD</p>
          <h2>Challenges & lessons</h2>
          {project.challenges.length || project.lessons.length ? (
            <>
              {project.challenges.length > 0 && <p><strong>Challenges:</strong> {project.challenges.join(' · ')}</p>}
              {project.lessons.length > 0 && <p><strong>Lessons:</strong> {project.lessons.join(' · ')}</p>}
            </>
          ) : (
            <p className="muted-copy">No challenges or lessons have been added yet. Update this project’s data after you have real implementation details to share.</p>
          )}
        </Reveal>
      </div>
    </article>
  )
}
