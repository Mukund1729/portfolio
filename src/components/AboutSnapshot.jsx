import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_about-snapshot.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const AboutSnapshot = () => (
  <section className={styles.aboutSnapshot}>
    <div className={styles.container}>
      <motion.div
        className={styles.content}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.h2 variants={fadeInUp} custom={1}>
          About Me
        </motion.h2>

        <motion.p
          className={styles.intro}
          variants={fadeInUp}
          custom={2}
        >
          I'm a Full Stack Developer and GenAI Engineer who specializes in building production-ready systems where performance, scalability, and user experience converge. With a competitive programming background (Codeforces Expert) and real-world experience shipping AI-powered products, I design solutions that work at scale.
        </motion.p>

        <motion.div
          className={styles.highlights}
          variants={fadeInUp}
          custom={3}
        >
          <div className={styles.highlight}>
            <span className={styles.emoji}>💻</span>
            <h4>Full Stack</h4>
            <p>MERN, Spring Boot, cloud architecture, databases</p>
          </div>
          <div className={styles.highlight}>
            <span className={styles.emoji}>🤖</span>
            <h4>GenAI</h4>
            <p>LLM integration, RAG, API orchestration</p>
          </div>
          <div className={styles.highlight}>
            <span className={styles.emoji}>🏗️</span>
            <h4>Systems</h4>
            <p>Backend design, APIs, security, scalability</p>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          className={styles.learnMore}
          variants={fadeInUp}
          custom={4}
        >
          Learn More →
        </motion.a>
      </motion.div>
    </div>
  </section>
);

export default AboutSnapshot;
