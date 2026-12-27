import { Reveal } from './Reveal.jsx'

export function TimelineItem({ item, index = 0 }) {
  return (
    <Reveal className="timeline-entry" delay={index * 0.06}>
      <span className="timeline-dot" aria-hidden="true" />
      <div className="timeline-entry-head">
        <span className="eyebrow">{item.kind || 'Education'}</span>
        <span className="timeline-period">{item.period || item.status}</span>
      </div>
      <h3>{item.role || item.qualification}</h3>
      <p className="timeline-organization">{item.organization || item.institution || 'Institution details to add'}</p>
      <p className="timeline-description">{item.description}</p>
      {item.technologies && (
        <ul className="tag-list">
          {item.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      )}
    </Reveal>
  )
}
