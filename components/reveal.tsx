"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  interactive?: boolean;
  scale?: number;
  y?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  interactive = false,
  scale = 0.985,
  y = 28,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={interactive ? { y: -4, transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] } } : undefined}
      whileTap={interactive ? { scale: 0.992, transition: { duration: 0.12 } } : undefined}
      viewport={{ once: true, margin: "-64px", amount: 0.12 }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
