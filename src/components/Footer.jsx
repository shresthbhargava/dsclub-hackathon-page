import { motion } from 'framer-motion';
import GooglyEyes from './GooglyEyes.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="newsletter-section">
          <h3>Stay in the loop</h3>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="First Name" required />
            <input type="email" placeholder="Email Address" required />
            <motion.button 
              type="submit" 
              className="btn-pill"
              whileHover={{ scaleX: 1.05, scaleY: 0.95, y: -2, boxShadow: '4px 4px 0px 0px var(--color-pink)' }}
            >
              Subscribe
            </motion.button>
          </form>
        </div>

        <div className="footer-mascot-strip">
          <div className="attendee-photo photo-1 interactive"></div>
          <div className="attendee-photo photo-2 interactive"></div>
          <div className="giant-sun interactive"><GooglyEyes /></div>
          <div className="attendee-photo photo-3 interactive"></div>
          <div className="attendee-photo photo-4 interactive"></div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 Data Science Club, VIT Bhopal. Built with chaotic energy.</p>
        </div>
      </div>
    </footer>
  );
}
