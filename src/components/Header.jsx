import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_header.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const Header = () => {
  const scrollToHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <motion.div
          className={styles.title}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          custom={0}
        >
          <span className={styles.logoText} onClick={scrollToHome}>
            MUKUND MANGAL
          </span>
        </motion.div>

        <motion.nav
          className={styles.nav}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.1 } }}
        >
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </motion.nav>

        <div className={styles.resumeContainer}>
          <a 
            className={styles.resumeLink} 
            href="/resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            [ Resume ]
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
