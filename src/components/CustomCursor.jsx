import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export function CustomCursor() {
  const reduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hovered, setHovered] = useState(false)
  const hoveredRef = useRef(false)
  const pointerX = useMotionValue(-50)
  const pointerY = useMotionValue(-50)
  const x = useSpring(pointerX, { stiffness: 520, damping: 38, mass: .18 })
  const y = useSpring(pointerY, { stiffness: 520, damping: 38, mass: .18 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const updateAvailability = () => setEnabled(finePointer.matches && !reduceMotion)
    updateAvailability()
    finePointer.addEventListener('change', updateAvailability)
    return () => finePointer.removeEventListener('change', updateAvailability)
  }, [reduceMotion])

  useEffect(() => {
    if (!enabled) return undefined

    document.documentElement.classList.add('custom-cursor-active')

    function updateHover(target) {
      const next = target instanceof Element
        && Boolean(target.closest('a, button, input, textarea, select, [role="button"], [data-cursor]'))
      if (next !== hoveredRef.current) {
        hoveredRef.current = next
        setHovered(next)
      }
    }

    function handlePointerMove(event) {
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
      updateHover(event.target)
    }

    function handlePointerOut(event) {
      updateHover(event.relatedTarget)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerout', handlePointerOut, true)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerout', handlePointerOut, true)
      hoveredRef.current = false
    }
  }, [enabled, pointerX, pointerY])

  if (!enabled) return null

  return (
    <motion.div
      className={`custom-cursor${hovered ? ' is-hovered' : ''}`}
      aria-hidden="true"
      style={{ x, y }}
      animate={{ scale: hovered ? 1.8 : 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
    >
      <span />
    </motion.div>
  )
}
