import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const DAYS = [
  {
    day: 'Day 1 — Saturday, Sept 12',
    events: [
      { time: '08:30', title: 'Check-in & badge pickup', tag: 'logistics' },
      { time: '09:30', title: 'Opening ceremony + track reveal', tag: 'main-stage' },
      { time: '10:30', title: 'Team formation mixer', tag: 'social' },
      { time: '11:00', title: 'Hacking begins', tag: 'main-stage' },
      { time: '13:00', title: 'Workshop: Shipping an MVP in 24 hours', tag: 'workshop' },
      { time: '16:00', title: 'Mentor office hours open', tag: 'mentor' },
      { time: '19:00', title: 'Dinner + late-night trivia', tag: 'social' },
    ],
  },
  {
    day: 'Day 2 — Sunday, Sept 13',
    events: [
      { time: '02:00', title: 'Midnight snack drop', tag: 'social' },
      { time: '09:00', title: 'Workshop: Pitching to non-technical judges', tag: 'workshop' },
      { time: '12:00', title: 'Hacking ends — submissions lock', tag: 'main-stage' },
      { time: '13:00', title: 'Project expo & judging', tag: 'main-stage' },
      { time: '16:30', title: 'Finalist demos on main stage', tag: 'main-stage' },
      { time: '18:00', title: 'Awards ceremony', tag: 'main-stage' },
    ],
  },
]

const TAG_COLOR = {
  logistics: 'var(--color-text-dim)',
  'main-stage': 'var(--color-yellow)',
  social: 'var(--color-coral)',
  workshop: 'var(--color-green)',
  mentor: 'var(--color-tan)',
}

function TimelineItem({ ev, index }) {
  const fromLeft = index % 2 === 0
  return (
    <motion.li
      className={`timeline-item ${fromLeft ? 'from-left' : 'from-right'}`}
      initial={{ opacity: 0, x: fromLeft ? -28 : 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="timeline-item__dot" style={{ background: TAG_COLOR[ev.tag] }} />
      <div className="timeline-item__card card">
        <span className="mono timeline-item__time">{ev.time}</span>
        <h4>{ev.title}</h4>
        <span className="pill" style={{ borderColor: TAG_COLOR[ev.tag], color: TAG_COLOR[ev.tag] }}>{ev.tag}</span>
      </div>
    </motion.li>
  )
}

export default function Schedule() {
  const trackRef = useRef(null)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.75', 'end 0.4'],
  })
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">48 hours, hour by hour</p>
          <h1>The schedule doesn't pause for anyone.</h1>
          <p className="page-hero__sub">
            Every session is optional except two: the clock starts at 11:00 Saturday,
            and submissions lock at noon Sunday. Everything in between is yours to spend.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="timeline-wrap" ref={trackRef}>
            {!reduced && (
              <motion.div
                className="timeline-rail"
                style={{ scaleY: railScale }}
                aria-hidden="true"
              />
            )}
            <div className="timeline-rail timeline-rail--track" aria-hidden="true" />

            {DAYS.map((d) => (
              <div key={d.day} className="timeline-day">
                <h2 className="timeline-day__title">{d.day}</h2>
                <ul className="timeline-list">
                  {d.events.map((ev, i) => (
                    <TimelineItem ev={ev} index={i} key={ev.time + ev.title} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
