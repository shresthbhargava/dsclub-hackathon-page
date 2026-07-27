import { motion } from 'framer-motion';

export default function SponsorsSection() {
  const sponsors = Array.from({ length: 8 }); // Placeholders

  return (
    <section id="sponsors" className="section sponsors-section">
      <div className="container">
        <h2 className="section-title">Backed by the <span className="headline-outline">Best</span></h2>
        
        <div className="sponsors-grid">
          {sponsors.map((_, idx) => (
            <motion.div 
              key={idx} 
              className="sponsor-card interactive"
              whileHover={{ scale: 1.05, rotate: (idx % 2 === 0 ? 2 : -2) }}
            >
              <div className="sponsor-logo-placeholder">LOGO {idx + 1}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
