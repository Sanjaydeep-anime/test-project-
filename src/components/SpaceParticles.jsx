import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const PARTICLE_COUNT = 54

export function SpaceParticles() {
  const canvasRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) {
      console.error('Unable to initialize the space particle canvas.')
      return undefined
    }

    let width = 0
    let height = 0
    let pixelRatio = 1
    let animationFrame = 0
    let isVisible = true
    const pointer = { x: 0, y: 0, active: false }
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      radius: .55 + Math.random() * 1.15,
      alpha: .2 + Math.random() * .52,
      phase: Math.random() * Math.PI * 2,
      accent: Math.random() > .83,
    }))

    function resize() {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      particles.forEach((particle) => {
        particle.x = Math.random() * width
        particle.y = Math.random() * height
      })
      draw(0)
    }

    function draw(time) {
      context.clearRect(0, 0, width, height)
      particles.forEach((particle) => {
        if (!reduceMotion) {
          particle.vx += Math.cos(time * .00017 + particle.phase) * .0012
          particle.vy += Math.sin(time * .00013 + particle.phase) * .0012

          if (pointer.active) {
            const dx = particle.x - pointer.x
            const dy = particle.y - pointer.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            if (distance > 0 && distance < 125) {
              const force = (1 - distance / 125) * .045
              particle.vx += (dx / distance) * force
              particle.vy += (dy / distance) * force
              context.beginPath()
              context.moveTo(pointer.x, pointer.y)
              context.lineTo(particle.x, particle.y)
              context.strokeStyle = `rgba(164, 138, 255, ${(1 - distance / 125) * .14})`
              context.lineWidth = .6
              context.stroke()
            }
          }

          particle.x += particle.vx
          particle.y += particle.vy
          particle.vx *= .985
          particle.vy *= .985
          if (particle.x < 0) particle.x = width
          if (particle.x > width) particle.x = 0
          if (particle.y < 0) particle.y = height
          if (particle.y > height) particle.y = 0
        }

        const twinkle = reduceMotion ? 1 : .72 + Math.sin(time * .0012 + particle.phase) * .28
        const color = particle.accent ? '164, 138, 255' : '231, 228, 255'
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(${color}, ${particle.alpha * twinkle})`
        context.fill()
      })
    }

    function animate(time) {
      animationFrame = 0
      if (!isVisible || reduceMotion) return
      draw(time)
      animationFrame = window.requestAnimationFrame(animate)
    }

    function startAnimation() {
      if (!reduceMotion && isVisible && !animationFrame) {
        animationFrame = window.requestAnimationFrame(animate)
      }
    }

    function stopAnimation() {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame)
        animationFrame = 0
      }
    }

    function handlePointerMove(event) {
      if (reduceMotion) return
      const bounds = canvas.getBoundingClientRect()
      pointer.x = event.clientX - bounds.left
      pointer.y = event.clientY - bounds.top
      pointer.active = pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height
    }

    function handlePointerLeave() {
      pointer.active = false
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible) startAnimation()
        else stopAnimation()
      }, { threshold: 0 })
      : null
    observer?.observe(canvas)

    if (!reduceMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('pointerleave', handlePointerLeave)
      startAnimation()
    }

    return () => {
      stopAnimation()
      observer?.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [reduceMotion])

  return <canvas ref={canvasRef} className="space-particle-canvas" aria-hidden="true" />
}
