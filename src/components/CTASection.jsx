import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_cta-section.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const CTASection = () => (
  <section className={styles.ctaSection}>
    <div className={styles.container}>
      <motion.div
        className={styles.content}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.h2 variants={fadeInUp} custom={1}>
          Ready to build something amazing?
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          custom={2}
        >
          Whether you need a full-stack web app, AI integration, or backend architecture, I'm here to help.
        </motion.p>

        <motion.div
          className={styles.buttonGroup}
          variants={fadeInUp}
          custom={3}
        >
          <a href="mailto:mukundmangal2173@gmail.com" className={`${styles.btn} ${styles.primary}`}>
            Get in Touch
          </a>
          <a href="https://github.com/Mukund1729" target="_blank" rel="noopener noreferrer" className={styles.btn}>
            GitHub
          </a>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
