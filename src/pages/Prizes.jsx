import { motion } from 'framer-motion'
import TiltCard from '../components/TiltCard.jsx'

const podium = [
  { place: '2nd', amount: '$6,000', height: 'sm', color: 'var(--color-tan)', note: 'Runner-up · overall' },
  { place: '1st', amount: '$10,000', height: 'lg', color: 'var(--color-yellow)', note: 'Grand prize · overall' },
  { place: '3rd', amount: '$3,000', height: 'xs', color: 'var(--color-coral)', note: 'Third place · overall' },
]

const trackPrizes = [
  { track: 'Campus Life', amount: '$1,200', sponsor: 'Meridian Bank' },
  { track: 'Climate & Sustainability', amount: '$1,200', sponsor: 'GreenGrid Energy' },
  { track: 'AI for Good', amount: '$1,500', sponsor: 'Nova Cloud' },
  { track: 'Hardware & IoT', amount: '$1,000', sponsor: 'CircuitWorks' },
  { track: 'First-Timers', amount: '$1,100', sponsor: 'HackBoard Alumni Fund' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Prizes() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">$25,000 total</p>
          <h1>Prizes for the podium — and every track.</h1>
          <p className="page-hero__sub">
            Overall winners are chosen from every submission, regardless of track.
            Track prizes are judged separately, so a niche idea has just as much
            shot as a crowd-pleaser.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="podium">
            {podium.map((p) => (
              <motion.div
                key={p.place}
                className={`podium__step podium__step--${p.height}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="podium__card card" maxTilt={6}>
                  <span className="podium__place mono" style={{ color: p.color }}>{p.place}</span>
                  <strong className="podium__amount">{p.amount}</strong>
                  <span className="podium__note">{p.note}</span>
                </TiltCard>
                <div className="podium__block" style={{ background: p.color }}>
                  <span className="mono">{p.place}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Track prizes</p>
            <h2>Every track pays out its own winner</h2>
          </div>

          <motion.div
            className="track-prize-list"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            {trackPrizes.map((t) => (
              <motion.div key={t.track} className="track-prize-row card" variants={fadeUp}>
                <span className="track-prize-row__track">{t.track}</span>
                <span className="track-prize-row__amount mono">{t.amount}</span>
                <span className="track-prize-row__sponsor">sponsored by {t.sponsor}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
