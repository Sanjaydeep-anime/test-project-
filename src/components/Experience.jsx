import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { TimelineItem } from './TimelineItem.jsx'
import { experience } from '../data/experience.js'

export function Experience() {
  return (
    <section className="section-shell experience-section" id="experience">
      <SectionHeading
        label="THE JOURNEY SO FAR"
        title="Learning by Building."
        description="A factual timeline of my current hands-on work. I haven’t added employers, clients, or job history that I haven’t provided."
      />
      <div className="timeline">
        {experience.map((item, index) => <TimelineItem key={item.id} item={item} index={index} />)}
      </div>
      <Reveal className="experience-note">
        <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>
        <h3>Ready for the next opportunity.</h3>
        <p>Internship, freelance, and team experience can be added here when you have verified details to share.</p>
        <Link className="text-link" to="/#contact">Let’s connect <ArrowUpRight size={16} /></Link>
      </Reveal>
    </section>
  )
}
