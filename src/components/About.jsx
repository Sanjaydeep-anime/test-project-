import { useState } from 'react'
import { ArrowUpRight, Check, Compass, Copy, Heart, Layers3, MapPin, Sparkles } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { education } from '../data/education.js'
import { contactDetails } from '../data/contact.js'

const interests = ['Cybersecurity', 'Cloud computing', 'Machine learning', 'Data engineering', 'Software architecture']

export function About() {
  const [copyState, setCopyState] = useState('idle')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactDetails.email)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 1800)
    } catch (error) {
      console.error('Unable to copy the email address:', error)
      setCopyState('error')
    }
  }

  return (
    <section className="section-shell about-section" id="about">
      <SectionHeading
        label="A LITTLE ABOUT ME"
        title="More Than Just Code."
        description="I’m a software engineering student who enjoys understanding how technology works and using that knowledge to build useful digital experiences. From frontend development and UI/UX design to backend technologies and software architecture, I’m continuously exploring different areas of engineering. I believe that becoming a good developer means never stopping the learning process."
      />
      <div className="about-grid">
        <Reveal className="bento-card bento-background">
          <div className="bento-card-top"><span className="bento-icon"><Compass size={19} /></span><span className="eyebrow">01 / BACKGROUND</span></div>
          <h3>Curious by nature.<br />Building step by step.</h3>
          <p>My journey is rooted in software engineering studies, hands-on practice, and a habit of learning by making.</p>
          <div className="education-mini-list">
            {education.map((item) => (
              <div key={item.id}><span>{item.qualification}</span><small>{item.id === 'software-degree' ? 'In progress' : 'Details to add'}</small></div>
            ))}
          </div>
          <a className="text-link" href="#education">Explore education <ArrowUpRight size={15} /></a>
        </Reveal>

        <Reveal className="bento-card bento-do" delay={0.04}>
          <div className="bento-card-top"><span className="bento-icon"><Layers3 size={19} /></span><span className="eyebrow">02 / WHAT I DO</span></div>
          <h3>Turning ideas into interfaces.</h3>
          <div className="chip-cloud">
            {['Web development', 'Frontend', 'UI/UX design', 'Programming', 'Software engineering'].map((item) => <span key={item}>{item}</span>)}
          </div>
        </Reveal>

        <Reveal className="bento-card bento-interests" delay={0.08}>
          <div className="bento-card-top"><span className="bento-icon"><Sparkles size={19} /></span><span className="eyebrow">03 / AREAS I EXPLORE</span></div>
          <h3>Always looking further.</h3>
          <ul className="interest-list">
            {interests.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Reveal>

        <Reveal className="bento-card bento-philosophy" delay={0.12}>
          <div className="bento-card-top"><span className="bento-icon"><Heart size={19} /></span><span className="eyebrow">04 / MY PHILOSOPHY</span></div>
          <blockquote>“Learn continuously. Build consistently. Improve constantly.”</blockquote>
          <span className="philosophy-orbit" aria-hidden="true" />
        </Reveal>

        <Reveal className="bento-card bento-contact" delay={0.16}>
          <div className="bento-card-top"><span className="bento-icon"><MapPin size={19} /></span><span className="eyebrow">05 / SAY HELLO</span></div>
          <p className="location-line">Based in Sri Lanka <span aria-hidden="true">·</span> Open to suitable opportunities</p>
          <button className="email-copy" type="button" onClick={copyEmail}>
            <span>{contactDetails.email}</span>
            {copyState === 'copied' ? <Check size={17} /> : <Copy size={17} />}
          </button>
          <small className="placeholder-note">
            {copyState === 'copied'
              ? 'Copied to clipboard.'
              : copyState === 'error'
                ? 'Could not copy. Check clipboard permissions.'
                : 'Placeholder address — replace with your real email.'}
          </small>
        </Reveal>
      </div>
    </section>
  )
}
