import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_hero.module.scss';
import { fadeInUp } from '../utils/motionVariants';
import FloatingCube from './FloatingCube';

const Hero = () => (
  <section className={styles.hero}>
    <div className={`container ${styles.container}`}>
      
      {/* LEFT COLUMN: Identity & Brief Intro */}
      <motion.div
        className={styles.left}
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.h1 className={styles.name} variants={fadeInUp}>
          Mukund Mangal
        </motion.h1>
        
        <motion.p className={styles.titleLine} variants={fadeInUp}>
          Software Developer · Builder · Filmmaker
        </motion.p>

        <motion.p className={styles.intro} variants={fadeInUp}>
          I build software across backend systems, full-stack products and applied AI. Outside code, I make films.
        </motion.p>

        {/* Action & Profile Links */}
        <motion.div className={styles.linksMono} variants={fadeInUp}>
          <a href="#work">View Work</a>
          <a href="https://github.com/Mukund1729" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/mukund-mangal-1a9274283" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
        </motion.div>

        {/* Location & SDE Intern Status */}
        <motion.div className={styles.metaMono} variants={fadeInUp}>
          <div><span>Location</span> // Delhi, India</div>
          <div><span>Education</span> // B.Tech Civil Engineering — DTU</div>
          <div><span>Currently</span> // Software Development Engineer Intern @ Red Hat</div>
        </motion.div>
      </motion.div>

      {/* CENTER COLUMN: 3D Visual Centerpiece */}
      <motion.div
        className={styles.center}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <FloatingCube />
      </motion.div>

      {/* RIGHT COLUMN: Monospaced Editorial Context (Desktop only) */}
      <motion.div
        className={styles.right}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className={styles.contextBlock}>
          <div className={styles.label}>Focus</div>
          <div className={styles.val}>Backend Systems<br />Applied AI & RAG<br />Cinematography</div>
        </div>

        <div className={styles.contextBlock}>
          <div className={styles.label}>Competitive</div>
          <div className={styles.val}>Codeforces Expert (1656)<br />LeetCode 200+ Solved</div>
        </div>

        <div className={styles.contextBlock}>
          <div className={styles.label}>Index</div>
          <div className={styles.val}>M. Mangal // Vol. 2.0<br />Delhi Technological Univ.</div>
        </div>
      </motion.div>

    </div>
  </section>
);

export default Hero;