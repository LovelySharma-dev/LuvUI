// src/lib/motion.ts
export const transitions = {
  spring: { type: "spring", stiffness: 400, damping: 28 },
  smooth: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
  fast: { duration: 0.15, ease: "easeOut" },
};

export const variants = {
  pageEnter: {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: transitions.smooth },
  },
  cardHover: {
    rest: { y: 0, scale: 1 },
    hover: { y: -4, scale: 1.015, transition: transitions.fast },
  },
  staggerList: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
  },
  listItem: {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: transitions.smooth },
  },
  buttonPress: {
    tap: { scale: 0.97 },
  },
  pulse: {
    animate: {
      scale: [1, 1.15, 1],
      opacity: [1, 0.5, 1],
      transition: { repeat: Infinity, duration: 1.5 },
    },
  },
  toastSlideUp: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: transitions.spring },
    exit: { opacity: 0, y: 8, transition: transitions.fast },
  },
  pageExit: {
    opacity: 0,
    transition: transitions.fast,
  },
};
