import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_skills.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const skillCategories = [
  {
    category: 'Programming Languages',
    skills: ['C', 'C++', 'JavaScript', 'TypeScript', 'Python', 'Java']
  },
  {
    category: 'Frontend Development',
    skills: ['React', 'Angular', 'Svelte', 'Vue.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS', 'SCSS']
  },
  {
    category: 'Backend Development',
    skills: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'GraphQL', 'JWT Authentication']
  },
  {
    category: 'Database Management',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'SQL']
  },
  {
    category: 'AI & GenAI',
    skills: ['LLMs (GPT, Claude)', 'Prompt Engineering', 'LangChain', 'TensorFlow', 'Fine-tuning']
  },
  {
    category: 'Deployment & DevOps',
    skills: ['Docker', 'Kubernetes', 'Vercel', 'Netlify', 'Heroku', 'Render', 'AWS']
  },
  {
    category: 'Tools & Others',
    skills: ['Git', 'GitHub', 'Yarn', 'NPM', 'Postman', 'CI/CD', 'Responsive Design']
  }
];

const Skills = () => (
  <section id="skills" className={styles.skills}>
    <div className={styles.inner}>
      <motion.h2 initial="hidden" animate="visible" variants={fadeInUp}>Technical Skills</motion.h2>
      <motion.p className={styles.lead} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.1 } }}>
        Production-focused technologies and tools across the full stack.
      </motion.p>

      <motion.div className={styles.grid} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
        {skillCategories.map((cat) => (
          <motion.div key={cat.category} className={styles.category} variants={fadeInUp}>
            <h3>{cat.category}</h3>
            <div className={styles.tagGroup}>
              {cat.skills.map((skill) => (
                <span key={skill} className={styles.tag}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;
