"use client";

import {
  motion,
} from "framer-motion";

interface Props {
  children:
    React.ReactNode;

  className?: string;
}

export default function Reveal({
  children,
  className,
}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.8,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}