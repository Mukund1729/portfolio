import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_about.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const About = () => (
  <section id="about" className={styles.about}>
    <div className="container">
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
      >
        <span className="section-mono-title">03 / About Me</span>
        <h2 className={styles.title}>A little about me.</h2>
      </motion.div>

      <motion.p 
        className={styles.introText}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        I like building things that sit somewhere between engineering and creativity.
      </motion.p>

      <motion.p 
        className={styles.subText}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        I am a software developer specializing in backend systems, distributed architectures, and applied AI. I enjoy designing clean REST APIs, writing secure code, and experimenting with hybrid vector retrieval pipelines. Beyond programming, I have a deep passion for cinema and visual storytelling—directing short films, writing screenplay drafts, and performing in theatrical productions.
      </motion.p>

      <motion.div 
        className={styles.grid}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {/* Card 1: Engineering */}
        <motion.div className={styles.card} variants={fadeInUp}>
          <span className={styles.cardTitle}>01 / Engineering</span>
          <h3 className={styles.cardVal}>Backend & Full-Stack</h3>
          <p className={styles.cardDesc}>
            Designing clean microservices, building secure databases (PostgreSQL, MongoDB), and scaling cloud applications.
          </p>
        </motion.div>

        {/* Card 2: CP */}
        <motion.div className={styles.card} variants={fadeInUp}>
          <span className={styles.cardTitle}>02 / Algorithmic</span>
          <h3 className={styles.cardVal}>Problem Solving</h3>
          <p className={styles.cardDesc}>
            Active competitive programmer. Codeforces Expert (Max 1656 rating, 400+ problems solved).
          </p>
        </motion.div>

        {/* Card 3: Cinema */}
        <motion.div className={styles.card} variants={fadeInUp}>
          <span className={styles.cardTitle}>03 / Creative</span>
          <h3 className={styles.cardVal}>Cinema & Theatre</h3>
          <p className={styles.cardDesc}>
            Wrote and directed independent short films. Theatre actor with performances at IIT Bombay and IIT Kanpur.
          </p>
        </motion.div>
      </motion.div>

    </div>
  </section>
);

export default About;
