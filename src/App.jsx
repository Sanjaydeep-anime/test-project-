import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { BackToTop } from './components/BackToTop.jsx'
import { CustomCursor } from './components/CustomCursor.jsx'
import { Footer } from './components/Footer.jsx'
import { Navbar } from './components/Navbar.jsx'
import { Home } from './pages/Home.jsx'
import { NotFound } from './pages/NotFound.jsx'
import { ProjectDetails } from './pages/ProjectDetails.jsx'

function ScrollToRoute() {
  const location = useLocation()

  useEffect(() => {
    const hash = location.hash || window.location.hash
    if (hash) {
      let frame
      const timeout = window.setTimeout(() => {
        frame = window.requestAnimationFrame(() => {
          const target = document.getElementById(hash.slice(1))
          if (!target) return
          const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
        })
      }, 260)
      return () => {
        window.clearTimeout(timeout)
        if (frame) window.cancelAnimationFrame(frame)
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
    return undefined
  }, [location.pathname, location.hash])

  return null
}

function AppLayout() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollToRoute />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main"
          key={location.pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
          transition={{ duration: reduceMotion ? 0 : .22 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <BackToTop />
      <CustomCursor />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
