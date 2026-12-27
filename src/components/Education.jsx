import { GraduationCap } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { education } from '../data/education.js'

export function Education() {
  return (
    <section className="section-shell education-section" id="education">
      <SectionHeading
        label="LEARNING FOUNDATIONS"
        title="Education & Direction."
        description="My academic path in information and software technology. Institution names, dates, grades, and other specifics are intentionally left editable."
      />
      <div className="education-grid">
        {education.map((item, index) => (
          <Reveal className={`education-card${item.id === 'software-degree' ? ' education-card-current' : ''}`} key={item.id} delay={index * 0.06}>
            <div className="education-card-icon"><GraduationCap size={22} strokeWidth={1.6} /></div>
            <p className="eyebrow">0{index + 1} / EDUCATION</p>
            <h3>{item.qualification}</h3>
            <span className="education-status">{item.status}</span>
            <p>{item.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
