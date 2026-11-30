"use client";

import { motion, useReducedMotion } from "motion/react";
import { ReactNode } from "react";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

export function RevealHeroImage({
  children,
  delay = 0.1,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay, ease: EASE }}
      style={{ willChange: "transform, opacity" }}
    >
      <motion.div
        animate={{
          y: [0, -6, 0],
          rotate: [0, -0.8, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + 1,
          times: [0, 0.5, 1],
        }}
        style={{ willChange: "transform" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
