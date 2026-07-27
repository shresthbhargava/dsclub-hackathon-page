import { motion } from 'framer-motion';

export default function ScheduleSection() {
  const scheduleData = [
    { time: "09:00 AM", title: "Check-in & Swag Drop", desc: "Get your badge, grab a coffee, and secure your spot." },
    { time: "10:30 AM", title: "Opening Ceremony", desc: "Kickoff speeches and theme reveal." },
    { time: "11:00 AM", title: "Hacking Begins", desc: "Start building! Mentors will be circulating." },
    { time: "02:00 PM", title: "Workshop: Intro to RAG", desc: "Learn how to build AI apps that actually know things." },
    { time: "07:00 PM", title: "Dinner & Networking", desc: "Pizza time! Mingle with sponsors." },
    { time: "11:59 PM", title: "Midnight Surprise", desc: "You'll have to be awake to find out." }
  ];

  return (
    <section id="schedule" className="section schedule-section">
      <div className="container">
        <h2 className="section-title">The <span className="headline-outline">Timeline</span></h2>
        
        <div className="timeline-container">
          {scheduleData.map((event, idx) => (
            <motion.div 
              key={idx} 
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", delay: idx * 0.1 }}
            >
              <div className="timeline-time">
                <span className="pill">{event.time}</span>
              </div>
              <div className="timeline-marker"></div>
              <div className="timeline-content card interactive">
                <h3>{event.title}</h3>
                <p>{event.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
