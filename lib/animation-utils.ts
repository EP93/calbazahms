import { Variants } from 'framer-motion';

// Consistent viewport config for all whileInView animations.
// amount: 0.2 makes triggers reliable for above-the-fold items
// and sections partially covered by the fixed header.
export const inViewViewport = {
  once: true,
  amount: 0.2,
} as const;

// Animation variants with immediate trigger for hero sections
export const fadeInUpImmediate: Variants = {
  hidden: { 
    opacity: 0, 
    y: 20 // Reduced from 30 for subtler animation
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.5, // Faster animation
      ease: "easeOut"
    }
  }
};

// Standard fade in up for scroll-triggered content
export const fadeInUp: Variants = {
  hidden: { 
    opacity: 0, 
    y: 30 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Container variants with stagger
export const containerVariants: Variants = {
  hidden: { 
    opacity: 0 
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Faster stagger
      delayChildren: 0
    }
  }
};

// Fade in from left
export const fadeInLeft: Variants = {
  hidden: { 
    opacity: 0, 
    x: -30 
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Fade in from right
export const fadeInRight: Variants = {
  hidden: { 
    opacity: 0, 
    x: 30 
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Scale up animation
export const scaleUp: Variants = {
  hidden: { 
    opacity: 0, 
    scale: 0.95 
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.5,
      ease: "easeOut"
    }
  }
};
