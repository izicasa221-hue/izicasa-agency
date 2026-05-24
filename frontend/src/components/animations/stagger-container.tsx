"use client";

import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;

  className?: string;
}

const variants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function StaggerContainer({
  children,
  className,
}: Props) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}