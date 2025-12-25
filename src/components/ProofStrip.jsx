import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_proof-strip.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const ProofStrip = () => {
  const proofs = [
    {
      icon: '⚡',
      label: 'Codeforces Expert',
      value: 'Rating 1656',
    },
    {
      icon: '🤖',
      label: 'GenAI Products',
      value: 'Production-grade',
    },
    {
      icon: '🏗️',
      label: 'Backend Systems',
      value: 'Enterprise scale',
    },
  ];

  return (
    <section className={styles.proofStrip}>
      <div className={styles.container}>
        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {proofs.map((proof, idx) => (
            <motion.div
              key={proof.label}
              className={styles.proofItem}
              variants={fadeInUp}
              custom={idx + 1}
            >
              <div className={styles.icon}>{proof.icon}</div>
              <div className={styles.content}>
                <p className={styles.label}>{proof.label}</p>
                <p className={styles.value}>{proof.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProofStrip;
