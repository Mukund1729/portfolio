import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_contact.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send email via formspree or your email service
      const response = await fetch('https://formspree.io/f/xyzabc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <motion.h2 initial="hidden" animate="visible" variants={fadeInUp}>
          Let's Connect
        </motion.h2>

        <motion.p 
          className={styles.intro}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.1 } }}
        >
          Have a project in mind? Want to collaborate? Or just want to chat about tech, AI, or filmmaking? Reach out! I'm always open to interesting opportunities and conversations.
        </motion.p>

        <motion.div 
          className={styles.content}
          initial="hidden" 
          animate="visible" 
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {/* Contact Methods */}
          <motion.div className={styles.contactInfo} variants={fadeInUp}>
            <h3>Get in Touch</h3>
            <div className={styles.infoItem}>
              <span className={styles.icon}>✉️</span>
              <div>
                <p className={styles.label}>Primary Email</p>
                <a href="mailto:mukundmangal_23ce078@dtu.ac.in">
                  mukundmangal_23ce078@dtu.ac.in
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>📧</span>
              <div>
                <p className={styles.label}>Secondary Email</p>
                <a href="mailto:mukundmangal2173@gmail.com">
                  mukundmangal2173@gmail.com
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>📱</span>
              <div>
                <p className={styles.label}>Phone</p>
                <a href="tel:+919817422973">+91 9817 422 973</a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>📍</span>
              <div>
                <p className={styles.label}>Location</p>
                <p>Delhi, India</p>
              </div>
            </div>

            <div className={styles.socialLinks}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                LinkedIn
              </a>
              <a href="https://codeforces.com" target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                Codeforces
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form className={styles.contactForm} onSubmit={handleSubmit} variants={fadeInUp}>
            <h3>Send a Message</h3>
            
            <div className={styles.formGroup}>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                rows="5"
                required
              />
            </div>

            <button 
              type="submit" 
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {submitted && (
              <motion.div 
                className={styles.successMessage}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ✓ Thanks! I'll get back to you soon.
              </motion.div>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
