import { motion } from 'framer-motion'
import TiltCard from '../components/TiltCard.jsx'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

const tracks = [
  { name: 'Open Track', desc: 'Build anything. No theme, no rules — just ship something that works.' },
  { name: 'Campus Life', desc: 'Tools that make student life easier: housing, food, transit, wellness.' },
  { name: 'Climate & Sustainability', desc: 'Projects tackling waste, energy, or environmental data.' },
  { name: 'AI for Good', desc: 'Applied ML/AI projects with a clear, useful outcome.' },
  { name: 'Hardware & IoT', desc: 'Physical builds — sensors, wearables, robotics, embedded systems.' },
  { name: 'First-Timers', desc: 'Never hacked before? This track is judged separately, beginners only.' },
]

const criteria = [
  { label: 'Execution', pct: 30 },
  { label: 'Originality', pct: 25 },
  { label: 'Impact', pct: 25 },
  { label: 'Presentation', pct: 20 },
]

const organizers = [
  { name: 'Priya N.', role: 'Lead Organizer' },
  { name: 'Marcus O.', role: 'Sponsor Relations' },
  { name: 'Wren T.', role: 'Logistics' },
  { name: 'Devon K.', role: 'Mentor Program' },
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">About the event</p>
          <h1>Built by students who were tired of hackathons that felt like career fairs.</h1>
          <p className="page-hero__sub">
            HackBoard started in a dorm common room as a whiteboard of half-finished
            ideas. Three years later it's a 500-person hybrid event — but the board
            is still the point: pin an idea, find a team, build for 48 hours straight.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <motion.div className="card chalk-panel" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp}>
            <h3>What it is</h3>
            <p>A 48-hour build sprint open to any student, any major, any skill
              level. Come solo or with a team of up to four. Work on campus in the
              Main Hall, or dial in fully remote — both tracks are judged equally.</p>
          </motion.div>
          <motion.div className="card chalk-panel" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} transition={{ delay: 0.08 }}>
            <h3>Who it's for</h3>
            <p>Half of last year's hackers had never written a line of code outside
              class. We pair first-timers with mentors on day one, and run a
              separate beginner-only prize track so nobody's competing with a team
              of CS seniors.</p>
          </motion.div>
          <motion.div className="card chalk-panel" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} transition={{ delay: 0.16 }}>
            <h3>Why hybrid</h3>
            <p>Not everyone can get to campus for a weekend. Remote hackers get the
              same mentor office hours, the same Discord stage for demos, and are
              eligible for every track prize — judged from the same rubric.</p>
          </motion.div>
        </div>
      </section>

      <section className="section section--tracks">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Tracks</p>
            <h2>Pick a lane, or don't</h2>
            <p>Every team declares one track at registration. You can pivot your
              idea during the event — the track stays flexible, the deadline doesn't.</p>
          </div>
          <div className="track-grid">
            {tracks.map((t) => (
              <TiltCard key={t.name} className="card track-card" maxTilt={5}>
                <h4>{t.name}</h4>
                <p>{t.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container criteria-layout">
          <div className="section-head" style={{ marginBottom: 'var(--space-4)' }}>
            <p className="eyebrow">Judging</p>
            <h2>How projects get scored</h2>
          </div>
          <div className="criteria-bars">
            {criteria.map((c) => (
              <div className="criteria-row" key={c.label}>
                <span className="criteria-row__label mono">{c.label}</span>
                <div className="criteria-row__track">
                  <motion.div
                    className="criteria-row__fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${c.pct}%` }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <span className="criteria-row__pct mono">{c.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section organizer-section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Organizers</p>
            <h2>Who's running the board</h2>
          </div>
          <div className="organizer-strip">
            {organizers.map((o) => (
              <div className="organizer-card" key={o.name}>
                <div className="organizer-card__avatar" aria-hidden="true">{o.name.charAt(0)}</div>
                <div>
                  <strong>{o.name}</strong>
                  <p className="mono">{o.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
