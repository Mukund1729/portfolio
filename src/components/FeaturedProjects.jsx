import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../styles/components/_featured-projects.module.scss';
import { fadeInUp } from '../utils/motionVariants';
import projectsData from '../utils/projectsData';

const FeaturedProjects = () => {
  const [expandedId, setExpandedId] = useState(null);
  
  // Filter for primary resume-verified projects
  const selectedProjects = projectsData.filter(p => p.primary);

  const toggleExpand = (id) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="work" className={styles.featuredProjects}>
      <div className="container">
        
        <motion.div
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <span className="section-mono-title">01 / Selected Work</span>
          <h2 className={styles.title}>Selected Projects</h2>
        </motion.div>

        <div className={styles.rows}>
          {selectedProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            
            return (
              <div 
                key={project.id} 
                className={styles.row}
                onClick={() => toggleExpand(project.id)}
                aria-expanded={isExpanded}
              >
                {/* Accordion indicator symbol */}
                <div 
                  className={styles.expandIcon} 
                  style={{ transform: isExpanded ? 'rotate(45deg)' : 'rotate(0deg)' }}
                >
                  +
                </div>

                {/* Primary Row Header info */}
                <div className={styles.rowHeader}>
                  <div className={styles.number}>
                    {project.number}
                  </div>
                  <div className={styles.titleBlock}>
                    <h3>{project.title}</h3>
                    <span className={styles.tagline}>{project.tagline}</span>
                  </div>
                  <div className={styles.techMono}>
                    {project.tech.slice(0, 5).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                    {project.tech.length > 5 && <span>+{project.tech.length - 5}</span>}
                  </div>
                </div>

                {/* Collapsible Panel */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className={styles.rowContent}
                    >
                      <div className={styles.detailsBlock} onClick={(e) => e.stopPropagation()}>
                        <p className={styles.desc}>{project.description}</p>
                        
                        <ul className={styles.bullets}>
                          {project.details.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>

                        <div className={styles.actions}>
                          {project.github && (
                            <a 
                              href={project.github} 
                              target="_blank" 
                              rel="noopener noreferrer"
                            >
                              [ Code ]
                            </a>
                          )}
                          {project.live && (
                            <a 
                              href={project.live} 
                              target="_blank" 
                              rel="noopener noreferrer"
                            >
                              [ Live ]
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
