import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_competitive-programming.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const CompetitiveProgramming = () => (
  <section className={styles.competitiveSection}>
    <div className="container">
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
      >
        <span className="section-mono-title">04 / Algorithmic Stats</span>
        <h2 className={styles.title}>Competitive Practice</h2>
      </motion.div>

      <motion.div
        className={styles.terminal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
      >
        {/* Terminal Header Bar */}
        <div className={styles.terminalHeader}>
          <div className={styles.dots}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span className={styles.host}>mukund@algorithm-engine ~ ssh cp-stats</span>
          <span>bash 5.2</span>
        </div>

        {/* Platforms Grid */}
        <div className={styles.statsGrid}>
          
          {/* Codeforces Block */}
          <div className={styles.platformBlock}>
            <h3 className={styles.platformName}>// Codeforces</h3>
            <div className={styles.statsRow}>
              <span className={styles.mainStat}>1656</span>
              <span className={styles.statUnit}>Rating (EXPERT)</span>
            </div>
            <div className={styles.subList}>
              <div>Handle // <span>Kratos457</span></div>
              <div>Problems // <span>400+ Solved</span></div>
              <div>Standing // <span>Top 10% active contests</span></div>
            </div>
            <a 
              href="https://codeforces.com/profile/Kratos457"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaLink}
            >
              [ view_profile ]
            </a>
          </div>

          {/* LeetCode Block */}
          <div className={styles.platformBlock}>
            <h3 className={styles.platformName}>// LeetCode</h3>
            <div className={styles.statsRow}>
              <span className={styles.mainStat}>200+</span>
              <span className={styles.statUnit}>Problems Solved</span>
            </div>
            <div className={styles.subList}>
              <div>Handle // <span>mukundmangal23</span></div>
              <div>Focus // <span>Data Structures & Advanced Algorithms</span></div>
              <div>Status // <span>Consistent solver</span></div>
            </div>
            <a 
              href="https://leetcode.com/u/mukundmangal23/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaLink}
            >
              [ view_profile ]
            </a>
          </div>

        </div>
      </motion.div>

    </div>
  </section>
);

export default CompetitiveProgramming;
