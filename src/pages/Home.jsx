import { About } from '../components/About.jsx'
import { BeyondWhatIKnow } from '../components/BeyondWhatIKnow.jsx'
import { Contact } from '../components/Contact.jsx'
import { Education } from '../components/Education.jsx'
import { Experience } from '../components/Experience.jsx'
import { Hero } from '../components/Hero.jsx'
import { Projects } from '../components/Projects.jsx'
import { Skills } from '../components/Skills.jsx'
import { TechStrip } from '../components/TechStrip.jsx'

export function Home() {
  return (
    <>
      <Hero />
      <TechStrip />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Experience />
      <BeyondWhatIKnow />
      <Contact />
    </>
  )
}
