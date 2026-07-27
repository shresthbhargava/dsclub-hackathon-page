import { motion, useReducedMotion } from 'framer-motion';

export default function TestimonialSection() {
  const shouldReduceMotion = useReducedMotion();

  const floatAnimation = shouldReduceMotion ? {} : {
    y: ["-8px", "8px"],
    transition: {
      y: {
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="testimonial" className="section testimonial-section">
      <div className="bg-wordmark headline-outline">DS CLUB LOVE</div>
      
      <div className="container testimonial-inner">
        <motion.div 
          className="testimonial-card"
          initial={{ rotate: -4 }}
          animate={floatAnimation}
        >
          <p className="quote">"I came for the free pizza, but stayed because I accidentally learned how to build a neural network. This club is pure chaotic good."</p>
          <div className="attribution">
            <div className="avatar"></div>
            <div>
              <strong>@shresth_dev</strong>
              <span>Batch of 2026</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
