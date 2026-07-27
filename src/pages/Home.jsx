import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import CorkboardHero from '../components/CorkboardHero.jsx'
import StatsMarquee from '../components/StatsMarquee.jsx'
import TiltCard from '../components/TiltCard.jsx'
import Magnetic from '../components/Magnetic.jsx'
import useCountdown from '../components/useCountdown.js'

function pad(n) { return String(n).padStart(2, '0') }

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

const highlights = [
  {
    to: '/about', label: 'About', title: 'Why HackBoard exists',
    body: 'A hybrid, 48-hour build sprint for students of any major and any skill level — first-timers included.',
  },
  {
    to: '/schedule', label: 'Schedule', title: 'Two days, one clock',
    body: 'Kickoff, workshops, mentor hours, and a demo stage — laid out hour by hour so nobody loses the plot.',
  },
  {
    to: '/prizes', label: 'Prizes', title: '$25,000 on the table',
    body: 'Overall placements plus track-specific prizes, judged by engineers and founders from our sponsors.',
  },
]

export default function Home() {
  const { days } = useCountdown()

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <motion.div
            className="hero__copy"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.p className="eyebrow" variants={fadeUp}>
              {days > 0 ? `${days} days to kickoff` : 'Kickoff weekend is live'} · Sept 12–13, 2026
            </motion.p>
            <motion.h1 variants={fadeUp}>
              Pin your idea.<br />Beat the <span className="text-accent-green">clock.</span>
            </motion.h1>
            <motion.p className="hero__sub" variants={fadeUp}>
              HackBoard is a hybrid, 48-hour student hackathon. Show up with nothing
              but an idea, leave with a working build, new teammates, and maybe
              $25,000 richer.
            </motion.p>
            <motion.div className="hero__ctas" variants={fadeUp}>
              <Magnetic as={Link} to="/register" className="btn btn-primary">
                Register your team →
              </Magnetic>
              <Magnetic as={Link} to="/schedule" className="btn btn-ghost">
                See the schedule
              </Magnetic>
            </motion.div>
            <motion.div className="hero__meta mono" variants={fadeUp}>
              <span>📍 Main Hall + fully remote track</span>
              <span>🎟 Free to enter</span>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero__board-wrap"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <CorkboardHero />
          </motion.div>
        </div>
      </section>

      <StatsMarquee />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What's on the board</p>
            <h2>Everything you need before you pin your team</h2>
          </div>

          <div className="highlight-grid">
            {highlights.map((h) => (
              <TiltCard key={h.to} className="card highlight-card">
                <span className="pill">{h.label}</span>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
                <Link to={h.to} className="highlight-card__link">Explore {h.label.toLowerCase()} →</Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-banner-section">
        <div className="container">
          <div className="cta-banner card corkboard-texture">
            <div>
              <h2>Got a team? Got an idea? Got neither?</h2>
              <p>All three are a fine reason to show up. Registration takes four minutes.</p>
            </div>
            <Magnetic as={Link} to="/register" className="btn btn-primary" strength={0.3} radius={140}>
              Register now →
            </Magnetic>
          </div>
        </div>
      </section>
    </>
  )
}
