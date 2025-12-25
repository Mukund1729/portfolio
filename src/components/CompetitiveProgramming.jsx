import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_competitive-programming.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const CompetitiveProgramming = () => (
  <section className={styles.competitiveSection}>
    <div className={styles.container}>
      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
      >
        Competitive Programming
      </motion.h2>

      <motion.div
        className={styles.grid}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
      >
        {/* Codeforces */}
        <motion.a
          href="https://codeforces.com/profile/Kratos457"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.card}
          variants={fadeInUp}
          whileHover={{ y: -8 }}
        >
          <div className={styles.header}>
            <div className={styles.icon}>⚡</div>
            <h3>Codeforces</h3>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.label}>Rating</span>
              <span className={styles.value}>1656</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.label}>Rank</span>
              <span className={styles.value}>Expert</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.label}>Problems Solved</span>
              <span className={styles.value}>400+</span>
            </div>
          </div>
          <p className={styles.description}>
            Competitive programming excellence with strong problem-solving skills across algorithms, data structures, mathematical optimization, and real-world contest strategy.
          </p>
          <div className={styles.cta}>
            View Profile →
          </div>
        </motion.a>

        {/* LeetCode */}
        <motion.a
          href="https://leetcode.com/u/mukundmangal23/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.card}
          variants={fadeInUp}
          whileHover={{ y: -8 }}
        >
          <div className={styles.header}>
            <div className={styles.icon}>🎯</div>
            <h3>LeetCode</h3>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.label}>Problems Solved</span>
              <span className={styles.value}>150+</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.label}>Consistency</span>
              <span className={styles.value}>Daily Practice</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.label}>Difficulty</span>
              <span className={styles.value}>Easy, Medium, Hard</span>
            </div>
          </div>
          <p className={styles.description}>
            Consistent daily practice with focus on system design patterns, advanced algorithms, and interview-ready coding patterns.
          </p>
          <div className={styles.cta}>
            View Profile →
          </div>
        </motion.a>

        {/* Total Achievement */}
        <motion.div
          className={`${styles.card} ${styles.highlightCard}`}
          variants={fadeInUp}
        >
          <div className={styles.header}>
            <div className={styles.icon}>🏆</div>
            <h3>Total Achievement</h3>
          </div>
          <div className={styles.totalStats}>
            <div className={styles.totalStat}>
              <span className={styles.totalLabel}>Problems Solved</span>
              <span className={styles.totalValue}>550+</span>
              <span className={styles.totalDesc}>Across all platforms</span>
            </div>
          </div>
          <ul className={styles.skillsList}>
            <li>Algorithms & Data Structures</li>
            <li>Graph Theory & Dynamic Programming</li>
            <li>System Design & Scalability</li>
            <li>Problem Decomposition & Optimization</li>
            <li>Code Quality & Best Practices</li>
            <li>Real-time Competitive Problem Solving</li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default CompetitiveProgramming;
