import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  { question: "Do I need to know Python?", answer: "Nope! We start from absolute scratch. If you can type on a keyboard, you can learn." },
  { question: "Is this only for CS majors?", answer: "Not at all. Data science is for everyone. We have members from design, business, and biology." },
  { question: "When do you meet?", answer: "Every Thursday evening. Check the Events section for the next meetup location!" },
  { question: "How do I join the core team?", answer: "Show up, be active, build cool stuff, and talk to us. We recruit at the end of every semester." },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleOpen = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section faq-section">
      <div className="container faq-inner">
        <h2 className="section-title">Got <span className="accent-pill">Questions?</span></h2>
        
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="faq-item">
                <button 
                  className={`faq-header ${isOpen ? 'open' : ''}`}
                  onClick={() => toggleOpen(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question">{faq.question}</span>
                  <motion.span 
                    className="faq-icon"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      className="faq-body-container"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <div className="faq-body">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
