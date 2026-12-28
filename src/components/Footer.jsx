import { ArrowUpRight, BriefcaseBusiness, GitBranch, Mail } from 'lucide-react'
import logo from '../assets/defthsan-navbar-logo.png'
import { contactDetails } from '../data/contact.js'

const footerLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Education', href: '/#education' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
]

export function Footer() {
  const socialProfiles = [
    { label: 'GitHub', href: contactDetails.githubUrl, Icon: GitBranch },
    { label: 'LinkedIn', href: contactDetails.linkedinUrl, Icon: BriefcaseBusiness },
  ]

  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-about">
          <a className="brand footer-brand" href="/#home" aria-label="defthsan, back to home">
            <img className="brand-logo" src={logo} alt="" width="1536" height="1024" />
          </a>
          <p>Software engineering student, aspiring developer, and lifelong technology enthusiast—learning by building useful things.</p>
          <span className="footer-location">Sri Lanka <i>·</i> Open to suitable opportunities</span>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <p className="eyebrow">EXPLORE</p>
          {footerLinks.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="footer-connect">
          <p className="eyebrow">FIND ME ELSEWHERE</p>
          {socialProfiles.map(({ label, href, Icon }) => href
            ? <a key={label} href={href} target="_blank" rel="noreferrer"><Icon size={15} /> {label} <ArrowUpRight size={13} /></a>
            : <span key={label}><Icon size={15} /> {label} <small>Profile URL to add</small></span>)}
          <a href={`mailto:${contactDetails.email}`}><Mail size={15} /> Email <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="page-shell footer-bottom-inner">
          <span>© 2026 defthsan. Built with curiosity and code.</span>
          <a href="/#home">Back to the beginning <ArrowUpRight size={13} /></a>
        </div>
      </div>
    </footer>
  )
}
