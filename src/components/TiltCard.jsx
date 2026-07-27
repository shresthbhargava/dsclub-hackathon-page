import { useRef, useState, useCallback } from 'react'
import { motion, useSpring } from 'framer-motion'

/**
 * Card that tilts continuously toward the cursor position (not a canned
 * hover transition). Disabled to a flat static card under reduced motion.
 */
export default function TiltCard({ children, className = '', maxTilt = 8, ...rest }) {
  const ref = useRef(null)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const rx = useSpring(0, { stiffness: 200, damping: 20 })
  const ry = useSpring(0, { stiffness: 200, damping: 20 })
  const scale = useSpring(1, { stiffness: 200, damping: 20 })

  const handleMove = useCallback((e) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    ry.set((px - 0.5) * maxTilt * 2)
    rx.set(-(py - 0.5) * maxTilt * 2)
    scale.set(1.02)
  }, [reduced, maxTilt, rx, ry, scale])

  const handleLeave = useCallback(() => {
    rx.set(0)
    ry.set(0)
    scale.set(1)
  }, [rx, ry, scale])

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduced ? undefined : { rotateX: rx, rotateY: ry, scale, transformPerspective: 800 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
