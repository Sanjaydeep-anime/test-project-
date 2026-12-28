import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import logo from '../assets/defthsan-navbar-logo.png'
import { Button } from './Button.jsx'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()
  const isHome = location.pathname === '/'
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isHome || !('IntersectionObserver' in window)) return undefined

    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.15, 0.35, 0.6] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  const sectionHref = (href) => isHome ? href : `/${href}`

  return (
    <header className="site-header">
      <nav className="page-shell nav-inner" aria-label="Main navigation">
        <a className="brand" href={sectionHref('#home')} onClick={() => setMenuOpen(false)} aria-label="defthsan, home">
          <span className="brand-geometry" aria-hidden="true"><i /></span>
          <img className="brand-logo navbar-logo" src={logo} alt="" width="768" height="768" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>

        <div id="primary-links" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
          {links.map(({ href, label }) => {
            const sectionId = href.slice(1)
            return (
              <motion.a
                key={href}
                href={sectionHref(href)}
                className={isHome && activeSection === sectionId ? 'is-active' : ''}
                aria-current={isHome && activeSection === sectionId ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: .98 }}
                transition={{ duration: reduceMotion ? 0 : .16 }}
              >
                {label}
              </motion.a>
            )
          })}
          <Button className="nav-cta" href={sectionHref('#contact')} variant="secondary" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" />
          </Button>
        </div>
      </nav>
    </header>
  )
}
