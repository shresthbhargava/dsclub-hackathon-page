import { motion } from 'framer-motion';

export default function TeamSection() {
  const teamMembers = [
    { name: "Aditi", role: "Machine Learning", color: "var(--color-orange)", tilt: -3 },
    { name: "Rahul", role: "Web Dev", color: "var(--color-pink)", tilt: 4 },
    { name: "Sneha", role: "Design", color: "var(--color-yellow)", tilt: -5 },
    { name: "Karan", role: "Ops", color: "var(--color-red)", tilt: 2 },
    { name: "Priya", role: "Outreach", color: "var(--color-ink)", tilt: -2, textColor: "var(--color-bg)" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotate: -15, scale: 0.8 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      rotate: custom.tilt,
      scale: 1,
      transition: { type: 'spring', stiffness: 200, damping: 15 }
    }),
  };

  return (
    <section id="team" className="section team-section">
      <div className="container">
        <h2 className="section-title">Meet the <span className="accent-pill">Crew</span></h2>
        
        <motion.div 
          className="team-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {teamMembers.map((member, idx) => (
            <motion.div
              key={idx}
              className="team-card"
              custom={member}
              variants={cardVariants}
              style={{ 
                backgroundColor: member.color,
                color: member.textColor || "var(--color-ink)",
              }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 10, transition: { duration: 0.2 } }}
            >
              <div className="team-avatar-placeholder"></div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
