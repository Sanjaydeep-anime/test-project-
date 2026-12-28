import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import astronautImage from '../assets/neon-astronaut.png'
import { Button } from './Button.jsx'
import { DeveloperTerminal } from './DeveloperTerminal.jsx'
import { SpaceParticles } from './SpaceParticles.jsx'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const astronautParallax = useTransform(scrollY, [0, 600], [0, 30])

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="star-field" aria-hidden="true" />
      <SpaceParticles />
      <div className="hero-nebula" aria-hidden="true" />
      <div className="hero-planet" aria-hidden="true" />
      <div className="page-shell hero-inner">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: 'easeOut' }}
        >
          <p className="hero-intro">HELLO, I&apos;M <span>DEFTHSAN</span></p>
          <p className="hero-overline">Software engineering student <i>/</i> Digital builder</p>
          <h1 className="hero-title" id="hero-title" aria-label="Engineering ideas into digital experiences.">
            <span>Engineering ideas</span>
            <span className="hero-title-accent">into digital</span>
            <span>experiences.</span>
          </h1>
          <p className="hero-description">
            I&apos;m a software engineering student exploring modern web technologies and building thoughtful, useful digital experiences.
          </p>
          <p className="hero-status"><span aria-hidden="true" /> Currently learning &amp; building.</p>
          <div className="hero-actions">
            <Button href="#projects" variant="primary">
              Explore My Work <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button href="#contact" variant="secondary">
              Let&apos;s Connect <Sparkles size={15} aria-hidden="true" />
            </Button>
            <DeveloperTerminal />
          </div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={reduceMotion ? false : { opacity: 0, scale: .94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : .12, ease: 'easeOut' }}
          aria-label="Space illustration"
        >
          <div className="planet-orbit" aria-hidden="true" />
          <div className="orbit-dash" aria-hidden="true" />
          <motion.div className="astronaut-wrap" style={reduceMotion ? undefined : { y: astronautParallax }}>
            <div className="astronaut-float">
              <motion.img
                className="astronaut-image"
                src={astronautImage}
                alt="Neon astronaut tumbling through space"
                width={1305}
                height={1206}
                fetchPriority="high"
                decoding="async"
                draggable="false"
                initial={reduceMotion ? false : { opacity: 0, scale: .96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  opacity: { duration: .75, delay: .16 },
                  scale: { duration: .75, delay: .16 },
                }}
              />
            </div>
          </motion.div>
          <div className="art-caption" aria-hidden="true">
            <strong>Curiosity, in orbit</strong>
            <span>Keep building.</span>
          </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about">
        Scroll to explore <ArrowDown size={13} aria-hidden="true" />
      </a>
    </section>
  )
}
