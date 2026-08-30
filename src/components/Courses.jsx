import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_courses.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const courseCategories = [
  {
    category: 'Computing',
    courses: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Object Oriented Programming',
      'Software Engineering',
      'Operating Systems',
      'Computer Networks'
    ]
  },
  {
    category: 'Mathematics',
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
    <div className="container">
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
      >
        <span className="section-mono-title">07 / Academics</span>
        <h2 className={styles.title}>Key Courses</h2>
      </motion.div>

      <div className={styles.grid}>
        {courseCategories.map((cat) => (
          <div key={cat.category} className={styles.category}>
            <h3 className={styles.categoryName}>// {cat.category}</h3>
            <ul className={styles.courseList}>
              {cat.courses.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

    </div>
  </section>
);

export default Courses;
