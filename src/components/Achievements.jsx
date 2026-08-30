import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_achievements.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const achievementsList = [
  {
    title: 'Codeforces Expert',
    description: 'Achieved max rating of 1656. Solved 400+ algorithmic problems.',
    category: 'Competitive'
  },
  {
    title: 'LeetCode practice',
    description: 'Solved 200+ interview-grade algorithm problems.',
    category: 'Competitive'
  },
  {
    title: '3rd Place out of 15+ Teams',
    description: 'Chill-O-Mania Hackathon, Invictus TechFest IEEE 2025.',
    category: 'Hackathon'
  },
  {
    title: 'Theatre Performings',
    description: 'Performed with Pratibimb Dramatics Society at AIIMS, IIT Kanpur, and IIT Bombay (Mood Indigo).',
    category: 'Creative'
  },
  {
    title: 'Independent Filmmaking',
    description: 'Directed, wrote, and produced independent short films from screenplay to final edit.',
    category: 'Creative'
  },
  {
    title: 'Technical & Film Writer',
    description: 'Published 15+ articles analyzing software and films on Medium.',
    category: 'Writing'
  },
  {
    title: '8+ Public Software Projects',
    description: 'Open-sourced multiple projects spanning distributed judge architectures, secure banking platforms, and RAG pipelines.',
    category: 'Code'
  }
];

const Achievements = () => (
  <section id="achievements" className={styles.achievements}>
    <div className="container">
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
      >
        <span className="section-mono-title">06 / Personal Records</span>
        <h2 className={styles.title}>Achievements</h2>
      </motion.div>

      <div className={styles.list}>
        {achievementsList.map((ach, idx) => (
          <motion.div 
            key={idx} 
            className={styles.item}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeInUp}
            custom={idx}
          >
            <div className={styles.detailsBlock}>
              <h3 className={styles.achTitle}>{ach.title}</h3>
              <p className={styles.achDesc}>{ach.description}</p>
            </div>
            <span className={styles.categoryMono}>
              // {ach.category}
            </span>
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);

export default Achievements;
