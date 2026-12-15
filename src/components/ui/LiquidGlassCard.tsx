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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={interactive ? { y: -3 } : undefined}
      className={`liquid-glass rounded-3xl ${
        interactive ? 'liquid-glass-interactive' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
