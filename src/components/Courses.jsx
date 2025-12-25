import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_courses.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const courseCategories = [
  {
    category: 'Core Computer Science',
    courses: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Object Oriented Programming',
      'Software Engineering',
      'Operating System Design',
      'Computer Networks'
    ]
  },
  {
    category: 'Mathematics & Fundamentals',
    courses: [
      'Scientific Calculation',
      'Linear Algebra',
      'Mathematical Statistics',
      'Probability'
    ]
  }
];

const Courses = () => (
  <section id="courses" className={styles.courses}>
    <div className={styles.inner}>
      <motion.h2 initial="hidden" animate="visible" variants={fadeInUp}>Key Courses Taken</motion.h2>
      <motion.p className={styles.lead} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.1 } }}>
        Foundation and specialized knowledge from Delhi Technological University.
      </motion.p>

      <motion.div className={styles.grid} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
        {courseCategories.map((cat) => (
          <motion.div key={cat.category} className={styles.category} variants={fadeInUp}>
            <h3>{cat.category}</h3>
            <ul className={styles.courseList}>
              {cat.courses.map((course) => (
                <li key={course}>
                  <span className={styles.bullet}>•</span>
                  {course}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Courses;
