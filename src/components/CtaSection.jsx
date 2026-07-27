import { motion } from 'framer-motion';
import RainbowArcs from './RainbowArcs.jsx';

export default function CtaSection() {
  return (
    <section id="join" className="section cta-section">
      {/* Huge background swirls */}
      <div className="cta-swirl-container">
        <RainbowArcs position="bottom-right" />
        <RainbowArcs position="top-left" />
      </div>

      <div className="container cta-inner">
        <h2 className="cta-title">Join the <br/> <span className="headline-outline">community-led</span><br/> club of the year</h2>
        
        <motion.button 
          className="btn-pill primary cta-btn"
          whileHover={{
            scaleX: 1.05,
            scaleY: 0.95,
            y: -2,
            boxShadow: '4px 4px 0px 0px var(--color-ink)'
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          Count Me In
        </motion.button>
      </div>
    </section>
  );
}
