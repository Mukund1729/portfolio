import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_achievements.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const achievements = [
  {
    title: 'Codeforces Expert',
    subtitle: 'Competitive Programming',
    detail: 'Solved 400+ problems with a rating of 1656 | Handle: kratos457'
  },
  {
    title: '2nd Runner Up',
    subtitle: 'Chill-O-Mania Hackathon',
    detail: 'Secured 3rd place out of 15+ teams at IEEE TechFest, 2025'
  },
  {
    title: 'Full-Stack Projects',
    subtitle: 'Real-World Deployment',
    detail: 'Developed and deployed 5+ production projects with live dashboards and responsive UX'
  },
  {
    title: 'Film Direction & Performance',
    subtitle: 'Arts & Media',
    detail: 'Directed and performed in plays at prestigious institutes including AIIMS and IIT-B'
  },
  {
    title: 'Content Creator',
    subtitle: 'Technical Writing',
    detail: 'Authored and published 15+ articles on tech, software development, and film analysis on Medium'
  },
  {
    title: 'AI Integration Expertise',
    subtitle: 'Generative AI',
    detail: 'Built real-world AI-powered applications using LLMs and prompt engineering'
  }
];

const Achievements = () => (
  <section id="achievements" className={styles.achievements}>
    <div className={styles.inner}>
      <motion.h2 initial="hidden" animate="visible" variants={fadeInUp}>Achievements & Milestones</motion.h2>
      <motion.p className={styles.lead} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.1 } }}>
        Competitive excellence, creative pursuits, and real-world impact.
      </motion.p>

      <motion.div className={styles.grid} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.06 } } }}>
        {achievements.map((ach, idx) => (
          <motion.div key={idx} className={styles.card} variants={fadeInUp}>
            <div className={styles.number}>{String(idx + 1).padStart(2, '0')}</div>
            <h3>{ach.title}</h3>
            <p className={styles.subtitle}>{ach.subtitle}</p>
            <p className={styles.detail}>{ach.detail}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Achievements;
