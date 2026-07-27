import { motion } from 'framer-motion';
import RainbowArcs from './RainbowArcs.jsx';
import GooglyEyes from './GooglyEyes.jsx';
import CountdownTimer from './CountdownTimer.jsx';

export default function HeroSection() {
  return (
    <section id="hero" className="section hero-section">
      <RainbowArcs position="top-left" />
      <RainbowArcs position="top-right" />
      
      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-badges">
            <motion.div 
              className="badge-sun interactive"
              whileHover={{ scale: 1.1, rotate: 10 }}
            >
              <GooglyEyes />
            </motion.div>
            <div className="pill-date">EST. 2026 • VIT BHOPAL</div>
          </div>
          
          <h1 className="hero-title">
            <span className="headline-outline">Data.</span><br/>
            <span className="headline-outline">Curiosity.</span><br/>
            Chaos, <span className="accent-pill">structured.</span>
          </h1>

          <div style={{ marginTop: '2rem' }}>
            <CountdownTimer targetDate="2026-10-15T00:00:00" />
          </div>
        </div>

        <motion.div 
          className="hero-polaroid"
          initial={{ rotate: -15, scale: 0.8, opacity: 0 }}
          animate={{ rotate: 6, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          whileHover={{ rotate: 8, scale: 1.05 }}
        >
          <div className="polaroid-photo">
            {/* Placeholder for the photo */}
            <div className="polaroid-placeholder"></div>
          </div>
          <div className="polaroid-caption">Hackathon 2025</div>
        </motion.div>
      </div>
    </section>
  );
}
