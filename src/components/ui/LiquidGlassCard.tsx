import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  delay?: number;
}

export function LiquidGlassCard({
  children,
  className = '',
  interactive = false,
  delay = 0,
}: LiquidGlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.98, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15, margin: '-40px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        interactive
          ? { y: -6, scale: 1.012, transition: { type: 'spring', stiffness: 300, damping: 22 } }
          : undefined
      }
      whileTap={interactive ? { scale: 0.995 } : undefined}
      className={`liquid-glass rounded-3xl ${
        interactive ? 'liquid-glass-interactive' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
