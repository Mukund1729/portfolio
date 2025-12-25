import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_work.module.scss';
import { fadeInUp, stagger } from '../utils/motionVariants';
import client, { urlFor } from '../sanity/client';
import { AIInterfaceIcon, GlobeIcon, VaultIcon } from './ProjectIcons';

// Work: tries to fetch from Sanity but falls back to hardcoded projects for local dev.
// Now includes project icons and case study styling.
const fallbackProjects = [
  {
    title: 'CineShelf',
    slug: 'cineshelf',
    description: 'GenAI-powered MERN platform with LLM chatbot, JWT auth, and personalized watchlists.',
    tags: ['React', 'Node.js', 'GenAI', 'MongoDB'],
    projectLink: 'https://visualcineaste.vercel.app/',
    codeLink: 'https://github.com/Mukund1729/cineshelf_project',
    icon: 'ai',
  },
  {
    title: 'TerraAlert',
    slug: 'terraalert',
    description: '3D disaster dashboard using Three.js and React Three Fiber for immersive geospatial visualization.',
    tags: ['Three.js', 'R3F', 'Visualization'],
    projectLink: 'https://terra-alert-eight.vercel.app/',
    codeLink: 'https://github.com/Mukund1729/terraalert',
    icon: 'globe',
  },
  {
    title: 'Secure Banking System',
    slug: 'secure-banking',
    description: 'Spring Boot + PostgreSQL system with ACID guarantees and fraud detection pipelines.',
    tags: ['Spring Boot', 'PostgreSQL', 'Security'],
    projectLink: 'https://secure-bank123.onrender.com/',
    codeLink: 'https://github.com/Mukund1729/secure-bank',
    icon: 'vault',
  },
  {
    title: 'NaukriDunga',
    slug: 'naukridunga',
    description: 'Job portal with RBAC, Next.js frontend and MongoDB backend, built for scale and security.',
    tags: ['Next.js', 'MongoDB', 'RBAC'],
    projectLink: 'https://github.com/Mukund1729/naukridunga',
    codeLink: 'https://github.com/Mukund1729/naukridunga',
    icon: 'ai',
  },
  {
    title: 'MeetMind',
    slug: 'meetmind',
    description: 'Full-stack web application that converts audio into accurate transcripts and concise summaries using modern AI APIs.',
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'OpenAI', 'AssemblyAI'],
    projectLink: null,
    codeLink: 'https://github.com/Mukund1729/meetmind',
    icon: 'ai',
  },
];

const getIconComponent = (iconType) => {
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

const Work = () => {
  const [projects, setProjects] = useState([]);

  const getIconComponent = (iconType) => {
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

  useEffect(() => {
    let mounted = true;
    const query = '*[_type == "project"] | order(order asc) {title,slug,description,tags,cover}';

    client
      .fetch(query)
      .then((data) => {
        if (!mounted) return;
        if (data && data.length) setProjects(data);
        else setProjects(fallbackProjects);
      })
      .catch(() => {
        if (mounted) setProjects(fallbackProjects);
      });

    return () => { mounted = false; };
  }, []);

  return (
    <section id="work" className={styles.work}>
      <div className={styles.container}>
        <motion.h2 initial="hidden" animate="visible" variants={fadeInUp}>Selected Work</motion.h2>

        <motion.div className={styles.grid} initial="hidden" animate="visible" variants={stagger}>
          {projects.map((p, idx) => (
            <motion.article key={p.slug || p.title} className={styles.card} variants={fadeInUp} custom={idx + 1}>
              <div className={styles.cardIcon}>
                {getIconComponent(p.icon)}
              </div>

              <div className={styles.cardHead}>
                <h3>{p.title}</h3>
                <div className={styles.tags}>
                  {(p.tags || []).map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>

              {p.cover && (
                <div className={styles.cover}>
                  {typeof p.cover === 'string' ? (
                    <img src={p.cover} alt={p.title} />
                  ) : (
                    <img src={urlFor(p.cover).width(800).url()} alt={p.title} />
                  )}
                </div>
              )}

              <p className={styles.desc}>{p.description}</p>

              <div className={styles.actions}>
                {p.projectLink && (
                  <a href={p.projectLink} className={`${styles.cta} ${styles.primary}`} target="_blank" rel="noopener noreferrer">Live</a>
                )}
                {p.codeLink && (
                  <a href={p.codeLink} className={styles.cta} target="_blank" rel="noopener noreferrer">Code</a>
                )}
                {!p.projectLink && (
                  <a href={`/projects/${p.slug || ''}`} className={styles.cta}>View</a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Work;
