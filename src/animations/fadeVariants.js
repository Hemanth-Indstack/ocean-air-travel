// src/animations/fadeVariants.js

// used for simple fade-up animations
export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: "easeOut",
    },
  },
};

// container that staggers children (Nicepage-style)
export const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25, // cards come one after another
    },
  },
};

// individual item animation (cards, text, icons)
export const fadeItem = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
    
  },
};
