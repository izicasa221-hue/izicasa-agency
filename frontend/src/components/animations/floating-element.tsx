"use client";

import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;

  className?: string;
}

export default function FloatingElement({
  children,
  className,
}: Props) {
  return (
    <motion.div
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}