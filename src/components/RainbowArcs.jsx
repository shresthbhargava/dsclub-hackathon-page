import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function RainbowArcs({ position = 'top-left' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Parallax rates: inner to outer
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 170]);

  // Handle positioning
  const posStyles = {
    'top-left': { top: '-100px', left: '-100px' },
    'top-right': { top: '-100px', right: '-100px', transform: 'scaleX(-1)' },
    'bottom-left': { bottom: '-100px', left: '-100px', transform: 'scaleY(-1)' },
    'bottom-right': { bottom: '-100px', right: '-100px', transform: 'scale(-1, -1)' },
  };

  return (
    <div ref={ref} className={`rainbow-arcs ${position}`} style={posStyles[position]}>
      <motion.div className="arc arc-4" style={{ y: y4, borderColor: 'var(--color-red)' }} />
      <motion.div className="arc arc-3" style={{ y: y3, borderColor: 'var(--color-pink)' }} />
      <motion.div className="arc arc-2" style={{ y: y2, borderColor: 'var(--color-orange)' }} />
      <motion.div className="arc arc-1" style={{ y: y1, borderColor: 'var(--color-yellow)' }} />
    </div>
  );
}
