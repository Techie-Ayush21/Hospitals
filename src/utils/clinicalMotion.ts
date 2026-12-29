import type { Transition, Variants } from 'framer-motion';

/**
 * Restrained clinical motion constants.
 * No bouncy springs, 3D tilts, or distracting loops.
 */
export const CLINICAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const CLINICAL_DURATION = 0.45;

export const clinicalTransition: Transition = {
  duration: CLINICAL_DURATION,
  ease: CLINICAL_EASE,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
} as const;

export const revealUpVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: CLINICAL_DURATION,
      ease: CLINICAL_EASE,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};
