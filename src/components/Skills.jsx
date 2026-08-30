import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_skills.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const skillCategories = [
  {
    category: 'Languages',
    skills: 'C · C++ · Java · JavaScript · Python · TypeScript · SQL · Go · Ruby'
  },
  {
    category: 'Backend',
    skills: 'Node.js · Express.js · Spring Boot · FastAPI · REST APIs'
  },
  {
    category: 'Frontend',
    skills: 'HTML · CSS · React.js · Next.js · Redux.js · Angular · Tailwind CSS'
  },
  {
    category: 'Database',
    skills: 'PostgreSQL · MongoDB · MySQL · Redis · Qdrant · pgvector'
  },
  {
    category: 'AI / GenAI',
    skills: 'LLM Integration · LangChain · RAG · Prompt Engineering · Generative AI'
  },
  {
    category: 'DevOps / Cloud',
    skills: 'Git · Docker · Kubernetes · CI/CD · LangSmith · AWS S3 · Vercel · Render'
  },
  {
    category: 'Systems',
    skills: 'Microservices · Event-driven Architecture · JWT · Agile · System Design'
  }
];

const Skills = () => (
  <section id="skills" className={styles.skills}>
    <div className="container">
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
      >
        <span className="section-mono-title">05 / Technical Stack</span>
        <h2 className={styles.title}>Technologies</h2>
      </motion.div>

      <motion.div 
        className={styles.grid}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        {skillCategories.map((cat) => (
          <motion.div key={cat.category} className={styles.category} variants={fadeInUp}>
            <h3 className={styles.categoryName}>// {cat.category}</h3>
            <p className={styles.skillsText}>{cat.skills}</p>
          </motion.div>
        ))}
      </motion.div>

    </div>
  </section>
);

export default Skills;
