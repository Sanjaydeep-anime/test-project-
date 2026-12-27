import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Terminal as TerminalIcon, X } from 'lucide-react'
import { contactDetails } from '../data/contact.js'
import { projects } from '../data/projects.js'
import { skillGroups } from '../data/skills.js'

const initialTranscript = [{ id: 0, command: '', output: 'Type "help" to see available portfolio commands.' }]

export function DeveloperTerminal() {
  const [isOpen, setIsOpen] = useState(false)
  const [command, setCommand] = useState('')
  const [transcript, setTranscript] = useState(initialTranscript)
  const inputRef = useRef(null)
  const triggerRef = useRef(null)
  const nextId = useRef(1)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  function closeTerminal() {
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  function runCommand(event) {
    event.preventDefault()
    const submitted = command.trim().toLowerCase()
    if (!submitted) return

    if (submitted === 'clear') {
      setTranscript([{ id: nextId.current++, command: '', output: 'Terminal cleared. Type "help" to continue.' }])
      setCommand('')
      return
    }

    const output = {
      help: 'Available commands: about, skills, projects, contact, clear. This terminal displays portfolio information only.',
      about: 'San (defthsan) — software engineering student and aspiring software developer in Sri Lanka.',
      skills: `Current areas: ${skillGroups.filter((group) => group.id !== 'learning').map((group) => group.title).join(', ')}. Learning: ${skillGroups.find((group) => group.id === 'learning')?.skills.join(', ')}.`,
      projects: projects.map((project) => `${project.title} — ${project.status}`).join('\n'),
      contact: contactDetails.emailIsPlaceholder
        ? `${contactDetails.email} (placeholder — replace with your real email)`
        : contactDetails.email,
    }[submitted] || `Command not found: ${submitted}. Type "help" for the available portfolio commands.`

    setTranscript((entries) => [...entries, { id: nextId.current++, command: submitted, output }])
    setCommand('')
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') closeTerminal()
  }

  return (
    <div className="terminal-launcher">
      <button
        ref={triggerRef}
        className="button button-terminal"
        type="button"
        aria-expanded={isOpen}
        aria-controls="developer-terminal"
        onClick={() => setIsOpen((open) => !open)}
      >
        <TerminalIcon size={15} aria-hidden="true" />
        <span>{isOpen ? 'Close terminal' : 'Open terminal'}</span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.section
            id="developer-terminal"
            className="developer-terminal"
            role="region"
            aria-labelledby="terminal-title"
            onKeyDown={handleKeyDown}
            initial={reduceMotion ? false : { opacity: 0, y: 12, scale: .98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 8, scale: .99 }}
            transition={{ duration: reduceMotion ? 0 : .18 }}
          >
            <header className="terminal-header">
              <div className="terminal-title-wrap">
                <span className="terminal-status-dot" />
                <h2 id="terminal-title">defthsan / terminal</h2>
              </div>
              <button className="terminal-close" type="button" onClick={closeTerminal} aria-label="Close developer terminal">
                <X size={15} />
              </button>
            </header>
            <p className="terminal-disclaimer">Portfolio commands only. Nothing runs on your system.</p>
            <div className="terminal-output" role="log" aria-live="polite" aria-relevant="additions text">
              {transcript.map((entry) => (
                <div className="terminal-entry" key={entry.id}>
                  {entry.command && <p className="terminal-command"><span aria-hidden="true">$</span> {entry.command}</p>}
                  <pre>{entry.output}</pre>
                </div>
              ))}
            </div>
            <form className="terminal-form" onSubmit={runCommand}>
              <label className="sr-only" htmlFor="terminal-command">Enter a portfolio command</label>
              <span aria-hidden="true">$</span>
              <input
                ref={inputRef}
                id="terminal-command"
                name="command"
                type="text"
                autoComplete="off"
                spellCheck="false"
                value={command}
                onChange={(event) => setCommand(event.target.value)}
                placeholder="try help"
              />
              <button type="submit" aria-label="Run command"><ArrowUpRight size={16} /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}
