import { ArrowUpRight, Coffee, Code2, ListTodo } from 'lucide-react'

const visuals = {
  portfolio: { Icon: Code2, label: 'PERSONAL PORTFOLIO', accent: 'violet' },
  coffee: { Icon: Coffee, label: 'COFFEE SHOP', accent: 'amber' },
  tasks: { Icon: ListTodo, label: 'TASK BOARD', accent: 'blue' },
}

export function ProjectVisual({ visual = 'portfolio', compact = false }) {
  const { Icon, label, accent } = visuals[visual] || visuals.portfolio

  return (
    <div className={`project-visual project-visual-${accent}${compact ? ' project-visual-compact' : ''}`} aria-hidden="true">
      <div className="visual-orbit visual-orbit-one" />
      <div className="visual-orbit visual-orbit-two" />
      <div className="visual-window">
        <div className="visual-window-bar">
          <span /><span /><span />
          <span className="visual-window-label">{label}</span>
        </div>
        <div className="visual-window-body">
          <div className="visual-mark"><Icon size={compact ? 23 : 30} strokeWidth={1.5} /></div>
          <div className="visual-lines"><i /><i /><i /></div>
          <ArrowUpRight className="visual-arrow" size={18} />
        </div>
      </div>
      <span className="visual-caption">{label}</span>
    </div>
  )
}
