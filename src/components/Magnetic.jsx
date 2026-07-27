import { useRef, useState, useCallback, useMemo } from 'react'
import { motion, useSpring } from 'framer-motion'

/**
 * Wraps any element and pulls it toward the cursor while the cursor is
 * within `radius` px of its center. Springs back to rest on leave.
 * Fully inert (no transform) when prefers-reduced-motion is set — the
 * element remains completely usable, just static.
 */
export default function Magnetic({ children, strength = 0.35, radius = 90, as: Tag = 'div', className, ...rest }) {
  const ref = useRef(null)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const x = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 })
  const y = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 })

  const handleMove = useCallback((e) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.hypot(dx, dy)
    if (dist < radius) {
      x.set(dx * strength)
      y.set(dy * strength)
    } else {
      x.set(0)
      y.set(0)
    }
  }, [reduced, radius, strength, x, y])

  const handleLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  const MotionTag = useMemo(
    () => (typeof Tag === 'string' ? motion[Tag] : motion(Tag)),
    [Tag]
  )

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduced ? undefined : { x, y }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
