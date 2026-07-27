import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="section-title">What is <br/><span className="headline-outline">HackBoard?</span></h2>
            <p className="about-text">
              We are a collective of data nerds, designers, and developers at VIT Bhopal. 
              We believe the best way to learn is to build things that break, fix them, and then show them off.
            </p>
            <p className="about-text">
              Whether you're building your first linear regression model or deploying a massive LLM, 
              you'll find your people here. No gatekeeping, just <span className="accent-pill" style={{transform: 'rotate(2deg)'}}>pure vibes</span> and a lot of caffeine.
            </p>
          </div>
          
          <div className="about-visuals">
            <motion.div 
              className="doodle-card"
              whileHover={{ rotate: -5, scale: 1.05 }}
            >
              <div className="doodle-icon">💡</div>
              <h3>Ideas</h3>
            </motion.div>
            <motion.div 
              className="doodle-card"
              style={{ background: 'var(--color-pink)', marginTop: '2rem' }}
              whileHover={{ rotate: 5, scale: 1.05 }}
            >
              <div className="doodle-icon">💻</div>
              <h3>Code</h3>
            </motion.div>
            <motion.div 
              className="doodle-card"
              style={{ background: 'var(--color-orange)', alignSelf: 'center' }}
              whileHover={{ rotate: -3, scale: 1.05 }}
            >
              <div className="doodle-icon">🚀</div>
              <h3>Launch</h3>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
