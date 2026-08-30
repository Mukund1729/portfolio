import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/components/_experience.module.scss';
import { fadeInUp } from '../utils/motionVariants';

const RedHatExperience = () => {
  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        
        <motion.div
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <span className="section-mono-title">00 / Professional Experience</span>
          <h2 className={styles.title}>Red Hat</h2>
        </motion.div>

        <motion.div
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <div className={styles.metaRow}>
            <div className={styles.roleBlock}>
              <h3 className={styles.role}>Software Development Engineer Intern</h3>
              <p className={styles.company}>Red Hat, India</p>
            </div>
            <div className={styles.dateBlock}>
              <span className={styles.date}>June 2026 — August 2026</span>
            </div>
          </div>

          <div className={styles.grid}>
            {/* Responsibilities */}
            <div className={styles.bulletsBlock}>
              <p className={styles.sectionLabel}>Responsibilities & Tech Stack</p>
              <ul className={styles.bullets}>
                <li>Architected and optimized backend microservices utilizing <strong>Go</strong> and <strong>Java</strong> to support high-throughput cloud operations.</li>
                <li>Developed high-integrity REST APIs with modular routing, input validation, and structured error handling.</li>
                <li>Engineered containerized deployments and orchestrated workloads using <strong>Docker</strong>, <strong>Kubernetes</strong>, and <strong>Red Hat OpenShift</strong>.</li>
                <li>Automated deployment processes and infrastructure provisioning using <strong>Ansible</strong> playbooks.</li>
                <li>Constructed robust CI/CD pipelines to enforce automated testing, code quality checks, and automated environment promotion.</li>
                <li>Maintained and debugged services inside a secure, high-performance Linux and cloud-native environment.</li>
              </ul>
            </div>

            {/* Impact Metrics */}
            <div className={styles.metricsBlock}>
              <p className={styles.sectionLabel}>Measurable Impact</p>
              <div className={styles.metricsGrid}>
                <div className={styles.metricCard}>
                  <div className={styles.metricVal}>-25%</div>
                  <div className={styles.metricLabel}>API Response Latency</div>
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricVal}>+30%</div>
                  <div className={styles.metricLabel}>Deployment Frequency</div>
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricVal}>8 hrs</div>
                  <div className={styles.metricLabel}>Weekly Manual Effort Saved</div>
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricVal}>-15%</div>
                  <div className={styles.metricLabel}>Application Downtime</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RedHatExperience;
