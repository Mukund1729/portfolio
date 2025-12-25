import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_about.module.scss';
import { fadeInUp } from '../utils/motionVariants';
import { EngineerIcon, ProblemSolverIcon, CreativeIcon } from './CardIcons';

// About: engineered to be recruiter-friendly and concise. Emphasize engineering + creativity.
// Now includes meaningful visual cards with SVG icons.
const About = () => (
  <section id="about" className={styles.about}>
    <div className={styles.container}>
      <motion.h2 initial="hidden" animate="visible" variants={fadeInUp}>
        About Me
      </motion.h2>

      <motion.div className={styles.intro} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.08 } }}>
        <p>
          I'm <strong>Mukund Mangal</strong> — a Full Stack Developer and Generative AI Engineer specializing in building production-ready web and AI systems. With a strong competitive programming background (Codeforces Expert, 1656 rating) and hands-on experience across MERN, Spring Boot, and LLM-powered applications, I combine algorithmic problem-solving with practical system design.
        </p>
        <p>
          I excel at architecting scalable backends, building intuitive frontends, and integrating cutting-edge AI into real-world products. Whether it's optimizing database queries, implementing REST/GraphQL APIs, or fine-tuning LLMs for specific use cases, I'm driven to deliver solutions that are both technically sound and user-focused.
        </p>
      </motion.div>

      <motion.div className={styles.grid} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.06 } } }}>
        <motion.div className={styles.card} variants={fadeInUp}>
          <div className={styles.cardIcon}>
            <EngineerIcon />
          </div>
          <h4>Backend & System Design</h4>
          <p>Building scalable APIs, designing database schemas, optimizing queries, ensuring data integrity and security.</p>
        </motion.div>

        <motion.div className={styles.card} variants={fadeInUp}>
          <div className={styles.cardIcon}>
            <ProblemSolverIcon />
          </div>
          <h4>Problem Solver</h4>
          <p>Competitive programming expertise (1656 Codeforces rating, 400+ problems solved). Debug production issues with algorithmic precision.</p>
        </motion.div>

        <motion.div className={styles.card} variants={fadeInUp}>
          <div className={styles.cardIcon}>
            <CreativeIcon />
          </div>
          <h4>Full-Stack Developer</h4>
          <p>5+ production deployments. MERN, Spring Boot, Next.js. Responsive design, real-world dashboards, and AI integration.</p>
        </motion.div>
      </motion.div>

      <motion.div className={styles.details} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
        <motion.div className={styles.section} variants={fadeInUp}>
          <h3>Education</h3>
          <p><strong>B.Tech </strong></p>
          <p className={styles.muted}>Delhi Technological University (2023–2027)</p>
        </motion.div>

        <motion.div className={styles.section} variants={fadeInUp}>
          <h3>Core Competencies</h3>
          <div className={styles.competencies}>
            <div>
              <strong>Backend:</strong> Node.js, Express.js, Spring Boot, REST APIs, GraphQL, JWT Authentication
            </div>
            <div>
              <strong>Frontend:</strong> React, Angular, Svelte, Next.js, TypeScript, Tailwind CSS, Responsive Design
            </div>
            <div>
              <strong>Databases:</strong> MongoDB, PostgreSQL, MySQL, Firebase
            </div>
            <div>
              <strong>AI & GenAI:</strong> LLMs, Prompt Engineering, LangChain, Fine-tuning, RAG Basics
            </div>
            <div>
              <strong>Deployment:</strong> Docker, Vercel, Netlify, Heroku, Render, AWS
            </div>
          </div>
        </motion.div>

        <motion.div className={styles.section} variants={fadeInUp}>
          <h3>Work Philosophy</h3>
          <p>
            Clean code, thoughtful architecture, and relentless attention to detail. I debug with precision (competitive programming rigor), design with empathy (filmmaker's sensibility), and ship with confidence (production experience). Every feature solves a real problem; every line of code earns its place.
          </p>
        </motion.div>
      </motion.div>

      <motion.ul className={styles.meta} initial="hidden" animate="visible" variants={fadeInUp}>
        <li><span>📍</span> Delhi, India</li>
        <li><span>💻</span> Full Stack Developer, GenAI Engineer</li>
        <li><span>🎬</span> Also: Filmmaker & Content Creator</li>
      </motion.ul>
    </div>
  </section>
);

export default About;
