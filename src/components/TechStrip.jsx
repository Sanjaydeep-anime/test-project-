import { Reveal } from './Reveal.jsx'

const technologies = ['JavaScript', 'React', 'Vite', 'Tailwind CSS', 'Git', 'Figma']

export function TechStrip() {
  return (
    <Reveal className="tech-strip">
      <p className="eyebrow">TOOLS IN MY CURRENT TOOLKIT</p>
      <div className="tech-strip-items">
        {technologies.map((technology, index) => (
          <span key={technology}><i>{String(index + 1).padStart(2, '0')}</i>{technology}</span>
        ))}
      </div>
    </Reveal>
  )
}
