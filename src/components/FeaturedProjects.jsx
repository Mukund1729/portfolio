import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_featured-projects.module.scss';
import { fadeInUp, stagger } from '../utils/motionVariants';
import { AIInterfaceIcon, GlobeIcon, VaultIcon } from './ProjectIcons';

const FeaturedProjects = () => {
  const projects = [
    {
      id: 1,
      title: 'CineShelf',
      tagline: 'AI-powered movie recommendation engine',
      description: 'GenAI-powered MERN platform with LLM chatbot, JWT auth, and personalized watchlists. Intelligent recommendations powered by OpenAI APIs.',
      features: [
        '🎬 AI-powered recommendation engine',
        '💬 LLM chatbot integration',
        '📋 Personalized watchlists',
        '🔐 JWT authentication',
        '✨ Modern, responsive UI',
      ],
      tech: ['React', 'Node.js', 'GenAI', 'MongoDB', 'OpenAI'],
      github: 'https://github.com/Mukund1729/cineshelf_project',
      live: 'https://visualcineaste.vercel.app/',
      icon: 'ai',
      featured: true,
    },
    {
      id: 2,
      title: 'MeetMind',
      tagline: 'AI-powered audio transcription',
      description: 'Full-stack web application that converts audio into accurate transcripts and summaries using modern AI APIs.',
      tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'OpenAI', 'AssemblyAI'],
      github: 'https://github.com/Mukund1729/meetmind',
      live: null,
      icon: 'ai',
    },
    {
      id: 3,
      title: 'TerraAlert',
      tagline: '3D disaster visualization dashboard',
      description: '3D disaster dashboard using Three.js and React Three Fiber for immersive geospatial visualization. Real-time data integration with cinematic rendering.',
      tech: ['Three.js', 'R3F', 'Visualization'],
      github: 'https://github.com/Mukund1729/terraalert',
      live: 'https://terra-alert-eight.vercel.app/',
      icon: 'globe',
    },
    {
      id: 4,
      title: 'Secure Banking System',
      tagline: 'Enterprise-grade financial platform',
      description: 'Spring Boot + PostgreSQL system with ACID guarantees and fraud detection pipelines. Production-ready backend architecture.',
      tech: ['Spring Boot', 'PostgreSQL', 'Security'],
      github: 'https://github.com/Mukund1729/secure-bank',
      live: 'https://secure-bank123.onrender.com/',
      icon: 'vault',
    },
  ];

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'ai':
        return <AIInterfaceIcon />;
      case 'globe':
        return <GlobeIcon />;
      case 'vault':
        return <VaultIcon />;
      default:
        return <AIInterfaceIcon />;
    }
  };

  return (
    <section id="featured-projects" className={styles.featuredProjects}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <h2>Featured Projects</h2>
          <p>Selected work showcasing full-stack development, AI integration, and system design.</p>
        </motion.div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
        >
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              className={`${styles.card} ${project.featured ? styles.featured : ''}`}
              variants={fadeInUp}
              custom={idx + 1}
            >
              {/* Icon */}
              <div className={styles.cardIcon}>{getIcon(project.icon)}</div>

              {/* Header */}
              <div className={styles.cardHeader}>
                <h3>{project.title}</h3>
                <p className={styles.tagline}>{project.tagline}</p>
              </div>

              {/* Description */}
              <p className={styles.description}>{project.description}</p>

              {/* Features (only for MeetMind) */}
              {project.features && (
                <ul className={styles.features}>
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )}

              {/* Tech Stack */}
              <div className={styles.techStack}>
                {project.tech.map((tech) => (
                  <span key={tech} className={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className={styles.links}>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.primary}`}>
                    Live Demo
                  </a>
                )}
                <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  GitHub
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className={styles.viewAll}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <a href="#work" className={styles.viewAllBtn}>
            View All Projects →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
