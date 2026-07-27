import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const IDEAS = [
  { id: 'n1', text: 'AI study buddy that turns lecture notes into quizzes', color: 'var(--color-yellow)', rot: -6, top: '6%', left: '8%' },
  { id: 'n2', text: 'Campus food-waste tracker + share app', color: 'var(--color-coral)', rot: 4, top: '14%', left: '52%' },
  { id: 'n3', text: 'Accessible lab-booking system for shared equipment', color: 'var(--color-green)', rot: -3, top: '46%', left: '4%' },
  { id: 'n4', text: 'Real-time bus crowding predictor for the shuttle line', color: 'var(--color-tan)', rot: 7, top: '52%', left: '46%' },
  { id: 'n5', text: 'Peer-to-peer textbook swap w/ dorm pickup map', color: 'var(--color-yellow)', rot: 2, top: '72%', left: '18%' },
]

export default function CorkboardHero() {
  const boardRef = useRef(null)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  return (
    <div className="corkboard corkboard-texture" ref={boardRef}>
      <p className="corkboard__hint mono" aria-hidden={reduced}>
        {reduced ? 'Ideas pinned from the last cohort:' : 'drag the notes ↗'}
      </p>
      {IDEAS.map((note) => (
        <motion.div
          key={note.id}
          className="sticky-note"
          style={{
            background: note.color,
            top: note.top,
            left: note.left,
            rotate: reduced ? 0 : note.rot,
          }}
          drag={!reduced}
          dragConstraints={boardRef}
          dragElastic={0.18}
          dragMomentum={!reduced}
          dragTransition={{ bounceStiffness: 380, bounceDamping: 22 }}
          whileDrag={{ scale: 1.08, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.6)', zIndex: 5, cursor: 'grabbing' }}
          whileHover={reduced ? undefined : { scale: 1.03 }}
          tabIndex={0}
          role="note"
          aria-label={`Idea: ${note.text}. ${reduced ? '' : 'Draggable.'}`}
        >
          <span className="sticky-note__pin" aria-hidden="true" />
          {note.text}
        </motion.div>
      ))}
    </div>
  )
}
