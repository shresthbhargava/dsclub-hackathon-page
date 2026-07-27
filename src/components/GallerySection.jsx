import { motion } from 'framer-motion';

export default function GallerySection() {
  const images = Array.from({ length: 6 });

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <h2 className="section-title">Wall of <span className="accent-pill" style={{transform: 'rotate(-2deg)'}}>Fame</span></h2>
        
        <div className="gallery-grid">
          {images.map((_, idx) => {
            const rot = (idx % 2 === 0 ? 3 : -3) + (Math.random() * 2 - 1);
            return (
              <motion.div 
                key={idx} 
                className="gallery-item interactive"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, rotate: 0, zIndex: 10 }}
                style={{ rotate: rot }}
              >
                <div className="gallery-photo-placeholder"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
