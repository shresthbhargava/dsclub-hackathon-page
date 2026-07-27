import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import TiltCard from '../components/TiltCard.jsx'
import Magnetic from '../components/Magnetic.jsx'

const tiers = [
  {
    name: 'Title Sponsor', color: 'var(--color-yellow)',
    sponsors: ['Nova Cloud'],
  },
  {
    name: 'Gold', color: 'var(--color-tan)',
    sponsors: ['Meridian Bank', 'GreenGrid Energy'],
  },
  {
    name: 'Silver', color: 'var(--color-green)',
    sponsors: ['CircuitWorks', 'Beacon Analytics', 'Ridgeline Labs'],
  },
  {
    name: 'Community', color: 'var(--color-coral)',
    sponsors: ['Campus Coffee Co.', 'DevSoc', 'Open Source Guild', 'Late Night Diner'],
  },
]

function Logo({ name }) {
  return (
    <div className="sponsor-logo" role="img" aria-label={`${name} logo`}>
      <span>{name}</span>
    </div>
  )
}

export default function Sponsors() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Made possible by</p>
          <h1>The sponsors keeping the lights (and the coffee) on.</h1>
          <p className="page-hero__sub">
            Every dollar goes to prizes, food, travel grants, and swag — nothing
            else. Thank you to the companies who back student builders.
          </p>
        </div>
      </section>

      {tiers.map((tier) => (
        <section className="section sponsor-tier" key={tier.name}>
          <div className="container">
            <div className="sponsor-tier__head">
              <span className="tier-swatch" style={{ background: tier.color }} aria-hidden="true" />
              <h2>{tier.name}</h2>
            </div>
            <div className={`sponsor-grid sponsor-grid--${tier.name === 'Title Sponsor' ? 'single' : 'multi'}`}>
              {tier.sponsors.map((s) => (
                <TiltCard key={s} className="card sponsor-card" maxTilt={5}>
                  <Logo name={s} />
                </TiltCard>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <div className="cta-banner card corkboard-texture">
            <div>
              <h2>Want your logo on the board?</h2>
              <p>Sponsor packages start at $500 and include booth space, resume book access, and a demo-day shoutout.</p>
            </div>
            <Magnetic as="a" href="mailto:sponsors@hackboard.dev" className="btn btn-primary" strength={0.3} radius={140}>
              Become a sponsor →
            </Magnetic>
          </div>
        </div>
      </section>
    </>
  )
}
