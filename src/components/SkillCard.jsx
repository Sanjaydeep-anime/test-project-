import { motion, useReducedMotion } from 'framer-motion'
import { Braces, Code2, Database, GitBranch, Layers3, Sparkles } from 'lucide-react'
import {
  siCss,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siNodedotjs,
  siNpm,
  siPython,
  siReact,
  siTailwindcss,
  siVite,
} from 'simple-icons'

const icons = {
  frontend: Code2,
  backend: Database,
  programming: Braces,
  design: Layers3,
  tools: GitBranch,
  learning: Sparkles,
}

const brandIcons = {
  'HTML5': siHtml5,
  'CSS3': siCss,
  'JavaScript': siJavascript,
  'React.js': siReact,
  React: siReact,
  Vite: siVite,
  'Tailwind CSS': siTailwindcss,
  'Node.js': siNodedotjs,
  Python: siPython,
  Figma: siFigma,
  Git: siGit,
  GitHub: siGithub,
  npm: siNpm,
  Laravel: siLaravel,
}

export function SkillCard({ group, index = 0 }) {
  const Icon = icons[group.icon] || Layers3
  const reduceMotion = useReducedMotion()

  return (
    <article className={`skill-card${group.id === 'learning' ? ' skill-card-learning' : ''}`} style={{ '--card-index': index }}>
      <div className="skill-card-heading">
        <motion.span
          className="skill-icon"
          whileHover={reduceMotion ? undefined : { rotate: [0, -8, 8, 0], scale: 1.08 }}
          transition={{ duration: reduceMotion ? 0 : .42 }}
        >
          <Icon size={20} strokeWidth={1.7} />
        </motion.span>
        {group.level && <span className="skill-level">{group.level}</span>}
      </div>
      <h3>{group.title}</h3>
      <p>{group.intro}</p>
      <ul className="skill-list">
        {group.skills.map((skill) => {
          const item = typeof skill === 'string' ? { name: skill } : skill
          const BrandIcon = brandIcons[item.name]
          return (
            <li key={item.name}>
              {BrandIcon && <svg className="skill-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={BrandIcon.path} /></svg>}
              <span>{item.name}</span>
              {item.status && <small>{item.status}</small>}
            </li>
          )
        })}
      </ul>
    </article>
  )
}
