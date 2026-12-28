import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { ProjectCard } from './ProjectCard.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { projects } from '../data/projects.js'

export function Projects() {
  return (
    <section className="section-shell projects-section" id="projects">
      <SectionHeading
        label="SELECTED WORK & EXPERIMENTS"
        title="Built, building, becoming."
        description="A transparent look at what I’m building, planning, and thinking about. Status labels distinguish active work from future ideas."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.slug} className={index === 0 ? 'project-grid-featured' : ''} delay={index * 0.07}>
            <ProjectCard project={project} featured={index === 0} />
          </Reveal>
        ))}
      </div>
      <div className="projects-footnote"><ArrowRight size={16} /><span>Project visuals are illustrative; real screenshots, repositories, and live previews will appear as they become available.</span></div>
    </section>
  )
}
