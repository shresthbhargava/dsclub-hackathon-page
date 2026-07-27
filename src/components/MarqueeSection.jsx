import { motion } from 'framer-motion';

export default function MarqueeSection() {
  const items = [
    "PYTHON", "•", "TENSORFLOW", "•", "PYTORCH", "•", "SCI-KIT LEARN", "•", 
    "VIT BHOPAL", "•", "KAGGLE", "•", "PANDAS", "•", "DATA VIZ", "•"
  ];
  
  // Duplicate the array to create a seamless loop
  const marqueeItems = [...items, ...items, ...items];

  return (
    <section className="marquee-section">
      <div className="marquee-container">
        <motion.div
          className="marquee-track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          whileHover={{ animationPlayState: 'paused' }} /* Fallback for hover pause if using CSS, but with framer motion we handle it via CSS */
        >
          {marqueeItems.map((item, index) => (
            <span key={index} className="marquee-item">
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
