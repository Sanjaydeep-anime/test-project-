import { ArrowUpRight, Orbit } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { currentGoals, learningTopics, roadmap } from '../data/roadmap.js'

export function BeyondWhatIKnow() {
  return (
    <section className="section-shell beyond-section" id="learning">
      <SectionHeading
        label="CURIOSITY IN MOTION"
        title="Beyond What I Know."
        description="The next edge of my learning: subjects I’m exploring and milestones I want to work toward. These are goals, not completed achievements."
      />
      <div className="beyond-layout">
        <Reveal className="beyond-panel">
          <div className="beyond-panel-title"><span className="bento-icon"><Orbit size={19} /></span><span className="eyebrow">CURRENTLY EXPLORING</span></div>
          <div className="learning-topics">
            {learningTopics.map((topic, index) => <span key={topic}><i>{String(index + 1).padStart(2, '0')}</i>{topic}</span>)}
          </div>
          <div className="working-towards">
            <p className="eyebrow">CURRENTLY WORKING TOWARDS</p>
            <ul>{currentGoals.map((goal) => <li key={goal}>{goal}</li>)}</ul>
          </div>
        </Reveal>
        <div className="roadmap-panel">
          <div className="roadmap-heading">
            <p className="eyebrow">AN EDITABLE LEARNING ROADMAP</p>
            <h3>Progress, one milestone at a time.</h3>
          </div>
          <div className="roadmap-list">
            {roadmap.map((milestone, index) => (
              <Reveal className="roadmap-item" key={milestone.number} delay={index * 0.06}>
                <span className="roadmap-number">{milestone.number}</span>
                <div><small>{milestone.status}</small><h4>{milestone.title}</h4><p>{milestone.description}</p></div>
                <ArrowUpRight size={16} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
