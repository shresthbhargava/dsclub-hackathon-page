import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  // Compress header height on scroll
  const headerHeight = useTransform(scrollY, [0, 60], [88, 64]);
  // Optional: add a slight shadow or border when scrolled
  const headerBorder = useTransform(scrollY, [0, 60], ['0px solid transparent', '2px solid var(--color-ink)']);
  const headerBg = useTransform(scrollY, [0, 60], ['var(--color-bg)', 'var(--color-bg)']); // Can add opacity if needed

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      style={{
        height: headerHeight,
        borderBottom: headerBorder,
        backgroundColor: headerBg
      }}
      className="site-header"
    >
      <div className="container header-inner">
        <a href="#hero" className="logo">
          <span className="logo-ds">DS</span>
          <span className="logo-club">CLUB</span>
        </a>

        <nav className="main-nav">
          <a href="#about">About</a>
          <a href="#schedule">Schedule</a>
          <a href="#prizes">Prizes</a>
          <a href="#sponsors">Sponsors</a>
          <a href="#faq">FAQ</a>
        </nav>

        <motion.a
          href="#register"
          className="btn-pill primary header-btn"
          whileHover={{
            scaleX: 1.05,
            scaleY: 0.95,
            y: -2,
            boxShadow: '4px 4px 0px 0px var(--color-ink)'
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          Join the Club
        </motion.a>
      </div>
    </motion.header>
  );
}
