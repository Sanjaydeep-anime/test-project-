import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { SkillCard } from './SkillCard.jsx'
import { skillGroups } from '../data/skills.js'

export function Skills() {
  return (
    <section className="section-shell skills-section" id="skills">
      <SectionHeading
        label="TOOLS I WORK WITH"
        title="A Toolkit in Progress."
        description="A clear snapshot of the technologies I use, the foundations I’m developing, and what I’m exploring next. No inflated proficiency scores—just an honest view of the journey."
      />
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <Reveal key={group.id} delay={index * 0.035}>
            <SkillCard group={group} index={index} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
