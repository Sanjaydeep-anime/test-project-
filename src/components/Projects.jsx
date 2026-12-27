import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { ProjectCard } from './ProjectCard.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { projects } from '../data/projects.js'

export function Projects() {
  return (
    <section className="section-shell projects-section" id="projects">
      <SectionHeading
        label="SELECTED WORK & IDEAS"
        title="Projects, In Progress."
        description="A transparent look at what I’m building, planning, and thinking about. Status labels distinguish active work from future ideas."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.07}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      <div className="projects-footnote"><ArrowRight size={16} /><span>Each project’s detail page is ready to grow with screenshots, implementation notes, and lessons learned.</span></div>
    </section>
  )
}
