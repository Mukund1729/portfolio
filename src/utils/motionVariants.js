export const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, ease: 'easeOut', duration: 0.5 },
  }),
};

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// Cinematic glow effect
export const glowPulse = {
  initial: { opacity: 0.5 },
  animate: {
    opacity: [0.5, 0.8, 0.5],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
};

// Scale bounce for emphasis
export const scaleBounce = {
  initial: { scale: 0.95 },
  animate: { scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  hover: { scale: 1.02, transition: { duration: 0.2 } },
};

// Hover lift effect
export const hoverLift = {
  initial: { y: 0 },
  hover: { y: -4, transition: { duration: 0.2 } },
};

// New cinematic animation variants
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i = 1) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.08 * i, ease: 'easeOut', duration: 0.6 },
  }),
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: (i = 1) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 * i, ease: 'easeOut', duration: 0.5 },
  }),
};

export const slideInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 * i, ease: 'easeOut', duration: 0.5 },
  }),
};

export const rotateIn = {
  hidden: { opacity: 0, rotate: -10 },
  visible: (i = 1) => ({
    opacity: 1,
    rotate: 0,
    transition: { delay: 0.08 * i, ease: 'easeOut', duration: 0.6 },
  }),
};
