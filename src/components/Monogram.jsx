import React from 'react';
import { motion } from 'framer-motion';

// Signature monogram "M" for branding across navbar, footer, and loading states
export const Monogram = ({ className = '', animated = true }) => {
  const variants = {
    initial: { opacity: 0, scale: 0.9 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 },
    },
  };

  const lineVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.2, ease: 'easeInOut' },
    },
  };

  if (animated) {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        className={`monogram ${className}`}
        initial="initial"
        animate="animate"
        whileHover="hover"
        variants={variants}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="monogramGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#5b7bff" />
          </linearGradient>
        </defs>
        {/* Geometric M from lines */}
        <motion.line x1="20" y1="80" x2="20" y2="20" stroke="url(#monogramGradient)" strokeWidth="3" strokeLinecap="round" variants={lineVariants} />
        <motion.line x1="20" y1="20" x2="50" y2="60" stroke="url(#monogramGradient)" strokeWidth="3" strokeLinecap="round" variants={lineVariants} />
        <motion.line x1="50" y1="60" x2="80" y2="20" stroke="url(#monogramGradient)" strokeWidth="3" strokeLinecap="round" variants={lineVariants} />
        <motion.line x1="80" y1="20" x2="80" y2="80" stroke="url(#monogramGradient)" strokeWidth="3" strokeLinecap="round" variants={lineVariants} />
      </motion.svg>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      className={`monogram ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="monogramGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#5b7bff" />
        </linearGradient>
      </defs>
      <line x1="20" y1="80" x2="20" y2="20" stroke="url(#monogramGradient)" strokeWidth="3" strokeLinecap="round" />
      <line x1="20" y1="20" x2="50" y2="60" stroke="url(#monogramGradient)" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="60" x2="80" y2="20" stroke="url(#monogramGradient)" strokeWidth="3" strokeLinecap="round" />
      <line x1="80" y1="20" x2="80" y2="80" stroke="url(#monogramGradient)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export default Monogram;
