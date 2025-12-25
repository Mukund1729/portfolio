import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_hero.module.scss';
import { fadeInUp } from '../utils/motionVariants';
import FloatingCube from './FloatingCube';

const Hero = () => (
  <section className={styles.hero} style={{ 
      position: 'relative', 
      overflow: 'hidden', 
      // 1. HEIGHT: 'auto' rakha hai taaki extra white space na bane
      minHeight: 'auto', 
      display: 'flex', 
      alignItems: 'flex-start', 
      justifyContent: 'center',
      // 2. TOP SPACING: Navbar se thoda door
      paddingTop: '100px',    
      // 3. BOTTOM SPACING: Ye wo "minimum gap" hai jo aapko chahiye (Stats section se pehle)
      paddingBottom: '100px'  
  }}>
    
    <div className={styles.container} style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: '2rem', 
        width: '100%',
        maxWidth: '1100px', 
        margin: '0 auto',
        padding: '0 20px',
        flexWrap: 'wrap-reverse' 
    }}>
      
      {/* LEFT SIDE: Text Content */}
      <motion.div
        className={styles.content}
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        style={{ 
            flex: '1 1 450px', 
            textAlign: 'left', 
            zIndex: 10 
        }} 
      >
        
        {/* Headline */}
        <motion.h1 
            variants={fadeInUp} 
            custom={1} 
            style={{ 
                fontSize: 'clamp(2rem, 3vw, 2.8rem)', // Text size compact rakha hai
                fontWeight: '800',
                lineHeight: '1.2', 
                color: 'white',
                marginBottom: '0.8rem'
            }}
        >
          I build production-ready <br />
          <span style={{ 
              background: 'linear-gradient(to right, #60a5fa, #22d3ee)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent' 
          }}>
            web & AI systems.
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p 
            variants={fadeInUp} 
            custom={2} 
            style={{ 
                color: '#94a3b8', 
                fontSize: '0.95rem', 
                maxWidth: '450px', 
                lineHeight: '1.6',
                marginBottom: '1.5rem'
            }}
        >
          Full Stack Developer & GenAI Engineer specializing in <strong style={{color: '#e2e8f0'}}>MERN</strong>, <strong style={{color: '#e2e8f0'}}>Spring Boot</strong>, and <strong style={{color: '#e2e8f0'}}>LLM-powered products</strong>.
        </motion.p>

        {/* Buttons */}
        <motion.div variants={fadeInUp} custom={4} style={{ display: 'flex', gap: '1rem' }}>
          <a href="#featured-projects" style={{
              background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
              color: 'white',
              padding: '10px 24px',
              borderRadius: '8px',
              fontWeight: '600',
              textDecoration: 'none',
              fontSize: '0.9rem'
          }}>
            View Projects
          </a>
          <a href="mailto:mukundmangal2173@gmail.com" style={{
              background: 'transparent',
              color: '#e2e8f0',
              padding: '10px 24px',
              borderRadius: '8px',
              fontWeight: '600',
              textDecoration: 'none',
              border: '1px solid #334155',
              fontSize: '0.9rem'
          }}>
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      {/* RIGHT SIDE: 3D Object */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        style={{ 
            flex: '0 0 350px', 
            height: '350px',   
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
        }}
      >
        <FloatingCube />
      </motion.div>

    </div>
  </section>
);

export default Hero;