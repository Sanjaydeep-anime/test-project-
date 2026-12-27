import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const MotionLink = motion.create(Link)

export function Button({ children, href, to, variant = 'primary', className = '', ...props }) {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, { stiffness: 360, damping: 26, mass: .25 })
  const y = useSpring(pointerY, { stiffness: 360, damping: 26, mass: .25 })
  const classes = `button button-${variant} magnetic-button ${className}`.trim()

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left - bounds.width / 2) * .12)
    pointerY.set((event.clientY - bounds.top - bounds.height / 2) * .12)
  }

  function resetPointer() {
    pointerX.set(0)
    pointerY.set(0)
  }

  const motionProps = {
    style: reduceMotion ? undefined : { x, y },
    onPointerMove: handlePointerMove,
    onPointerLeave: resetPointer,
    whileHover: reduceMotion ? undefined : { scale: 1.02 },
    whileTap: reduceMotion ? undefined : { scale: .98 },
  }

  if (to) {
    return <MotionLink className={classes} to={to} {...motionProps} {...props}>{children}</MotionLink>
  }

  return <motion.a className={classes} href={href} {...motionProps} {...props}>{children}</motion.a>
}
