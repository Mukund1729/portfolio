import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_work.module.scss';
import { fadeInUp, stagger } from '../utils/motionVariants';
import projectsData from '../utils/projectsData';

const Work = () => {
  // Filter for secondary projects (other builds)
  const secondaryProjects = projectsData.filter(p => !p.primary);

  return (
    <section id="other-builds" className={styles.work}>
      <div className="container">
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <span className="section-mono-title">02 / Other Builds</span>
          <h2 className={styles.title}>Other Creations</h2>
        </motion.div>

        <motion.div 
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
        >
          {secondaryProjects.map((project, idx) => (
            <motion.article 
              key={project.title} 
              className={styles.card} 
              variants={fadeInUp}
              custom={idx + 1}
            >
              <div>
                <h3>{project.title}</h3>
                <p className={styles.desc}>{project.description}</p>
              </div>

              <div>
                <div className={styles.tags}>
                  {(project.tech || []).map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>

                <div className={styles.actions}>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      [ Code ]
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      [ Live ]
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Work;
