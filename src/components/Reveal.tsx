import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Restrained compositor-only scroll reveal for editorial blocks.
 * Respects reduced-motion via MotionConfig at the app root.
 */
export function Reveal({ children, delay = 0, className = '', y = 16 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_SETTLE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
