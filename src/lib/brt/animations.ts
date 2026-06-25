import type { Transition, Variants } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

export const revealTransition: Transition = {
  duration: 0.55,
  ease,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.45, ease } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

export const mockupReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

export const viewportOnce = {
  once: true,
  margin: "-60px" as const,
};

export const hoverLift = {
  y: -2,
  transition: { duration: 0.2, ease },
};
