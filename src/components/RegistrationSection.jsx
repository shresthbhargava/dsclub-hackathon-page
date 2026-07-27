import { useState } from 'react';
import { motion } from 'framer-motion';

export default function RegistrationSection() {
  const [formData, setFormData] = useState({ name: '', email: '', role: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.role) newErrors.role = "Please select a role";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      // In a real app, send data to backend here
    }
  };

  return (
    <section id="register" className="section registration-section">
      <div className="container">
        <h2 className="section-title">Secure Your <span className="headline-outline">Ticket</span></h2>
        
        {submitted ? (
          <motion.div 
            className="success-message card"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h3>You're In! 🎉</h3>
            <p>Keep an eye on your inbox for further details.</p>
          </motion.div>
        ) : (
          <form className="registration-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>College Email</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>Primary Role</label>
              <select 
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
                className={errors.role ? 'error' : ''}
              >
                <option value="">Select one...</option>
                <option value="dev">Developer</option>
                <option value="design">Designer</option>
                <option value="data">Data Scientist</option>
                <option value="other">Other</option>
              </select>
              {errors.role && <span className="error-text">{errors.role}</span>}
            </div>

            <motion.button 
              type="submit" 
              className="btn-pill primary interactive"
              style={{ width: '100%', marginTop: '1rem' }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Claim Spot
            </motion.button>
          </form>
        )}
      </div>
    </section>
  );
}
