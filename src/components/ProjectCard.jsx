import { useMotionValue, useReducedMotion, useSpring, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectVisual } from './ProjectVisual.jsx'

export function ProjectCard({ project, featured = false }) {
  const reduceMotion = useReducedMotion()
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 190, damping: 22, mass: .25 })
  const rotateY = useSpring(rawRotateY, { stiffness: 190, damping: 22, mass: .25 })

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const relativeX = (event.clientX - bounds.left) / bounds.width - .5
    const relativeY = (event.clientY - bounds.top) / bounds.height - .5
    rawRotateX.set(relativeY * -7)
    rawRotateY.set(relativeX * 7)
  }

  function resetTilt() {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <motion.article
      className={`project-card${featured ? ' project-card-featured' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
    >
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
          {project.demoUrl && (
            <a className="text-link" href={project.demoUrl} target="_blank" rel="noreferrer">Live preview <ArrowUpRight size={16} /></a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
