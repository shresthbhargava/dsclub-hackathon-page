import { motion } from 'framer-motion';

export default function PrizesSection() {
  const prizes = [
    { title: "First Place", amount: "$1,500", color: "var(--color-yellow)", icon: "🏆" },
    { title: "Second Place", amount: "$800", color: "var(--color-pink)", icon: "🥈" },
    { title: "Third Place", amount: "$400", color: "var(--color-orange)", icon: "🥉" },
    { title: "Best AI Hack", amount: "RTX 4070", color: "var(--color-red)", icon: "🤖" },
  ];

  return (
    <section id="prizes" className="section prizes-section">
      <div className="container">
        <h2 className="section-title">The <span className="accent-pill">Loot</span></h2>
        
        <div className="prizes-grid">
          {prizes.map((prize, idx) => (
            <motion.div 
              key={idx} 
              className="prize-card interactive"
              style={{ backgroundColor: prize.color }}
              whileHover={{ y: -10, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="prize-icon">{prize.icon}</div>
              <h3>{prize.title}</h3>
              <div className="prize-amount">{prize.amount}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
