import { useEffect } from 'react'
import { ArrowLeft, Telescope } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFound() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = '404 | defthsan'
    return () => { document.title = previousTitle }
  }, [])

  return (
    <section className="not-found page-shell">
      <div className="not-found-orbit"><Telescope size={36} strokeWidth={1.2} /></div>
      <p className="eyebrow">SIGNAL LOST / 404</p>
      <h1>This page drifted<br /><span>out of orbit.</span></h1>
      <p>The destination may have moved. Let’s get you back to the portfolio.</p>
      <Link className="button button-primary" to="/"><ArrowLeft size={17} /> Return home</Link>
    </section>
  )
}
