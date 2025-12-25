import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_header.module.scss';
import { fadeInUp } from '../utils/motionVariants';
import FloatingShapes from './FloatingShapes';
import logo from './image.png';

const Header = () => {
  const scrollToHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={styles.header}>
      <FloatingShapes />
      <div className={styles.inner}>
        <motion.div
          className={styles.logo}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          custom={0}
        >
          <img 
            src={logo} 
            alt="Mukund Mangal" 
            onClick={scrollToHome}
            className={styles.logoImg}
            title="Back to home"
          />
        </motion.div>

        <motion.div
          className={styles.title}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          custom={1}
        >
          <h1>Mukund Mangal</h1>
        </motion.div>

        <motion.nav
          className={styles.nav}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.2 } }}
        >
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </motion.nav>

        <div className={styles.heroActions}>
          <a className={`${styles.btn} ${styles.primary}`} href="#contact">Get in Touch</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
