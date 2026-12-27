import { useState } from 'react'
import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { contactDetails } from '../data/contact.js'

export function Contact() {
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity()) {
      setStatus('Please check the required fields and try again.')
      return
    }

    setStatus('Not sent: this form is not connected to a message service yet. Nothing was transmitted or stored.')
  }

  return (
    <section className="section-shell contact-section" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="contact-layout">
        <Reveal className="contact-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> OPEN TO THE RIGHT OPPORTUNITY</p>
          <h2>Let&apos;s Build<br /><span>Something Together.</span></h2>
          <p>Have an interesting idea, a project in mind, or an opportunity to discuss?</p>
          <p>I&apos;m always interested in connecting with developers, designers, recruiters and people who share a passion for technology.</p>
          <p>Let&apos;s create something meaningful.</p>
          <a className="contact-email" href={`mailto:${contactDetails.email}`}>
            <span><Mail size={18} /> {contactDetails.email}</span><ArrowUpRight size={17} />
          </a>
          {contactDetails.emailIsPlaceholder && <small className="placeholder-note">Placeholder address — update this in src/data/contact.js.</small>}
        </Reveal>

        <Reveal className="contact-form-wrap" delay={.08}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-fields-row">
              <label className="field-label">
                Full name
                <input name="name" type="text" autoComplete="name" placeholder="Your name" required minLength={2} />
              </label>
              <label className="field-label">
                Email address
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label className="field-label">
              Subject
              <input name="subject" type="text" placeholder="What would you like to discuss?" required minLength={3} />
            </label>
            <label className="field-label">
              Message
              <textarea name="message" placeholder="A little about what you have in mind..." required minLength={10} rows={5} />
            </label>
            <div className="form-footer">
              <p className="form-note">The form is not connected to a backend or email service. Submissions are not sent or stored.</p>
              <button className="button button-primary form-submit" type="submit">
                Send Message <Send size={15} aria-hidden="true" />
              </button>
            </div>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
