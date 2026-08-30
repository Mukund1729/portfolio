import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_contact.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const contactLinks = [
  {
    label: 'Email',
    val: 'mukundmangal_23ce078@dtu.ac.in',
    href: 'mailto:mukundmangal_23ce078@dtu.ac.in'
  },
  {
    label: 'GitHub',
    val: 'github.com/Mukund1729',
    href: 'https://github.com/Mukund1729'
  },
  {
    label: 'LinkedIn',
    val: 'linkedin.com/in/mukund-mangal-1a9274283',
    href: 'https://www.linkedin.com/in/mukund-mangal-1a9274283'
  },
  {
    label: 'Codeforces',
    val: 'codeforces.com/profile/Kratos457',
    href: 'https://codeforces.com/profile/Kratos457'
  },
  {
    label: 'LeetCode',
    val: 'leetcode.com/u/mukundmangal23/',
    href: 'https://leetcode.com/u/mukundmangal23/'
  }
];

const Contact = () => {
  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <span className="section-mono-title">08 / Let's Connect</span>
          <h2 className={styles.title}>Get in touch.</h2>
        </motion.div>

        <motion.p 
          className={styles.intro}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Want to talk about a project, software, or cinema?
        </motion.p>

        <motion.p 
          className={styles.subText}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Feel free to reach out via email or connect through my developer handles.
        </motion.p>

        <div className={styles.linksGrid}>
          {contactLinks.map((link, idx) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={link.href.startsWith('mailto:') ? `${styles.linkCard} ${styles.emailCard}` : styles.linkCard}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeInUp}
              custom={idx}
            >
              <span className={styles.label}>{link.label}</span>
              <span className={styles.val}>{link.val}</span>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Contact;
