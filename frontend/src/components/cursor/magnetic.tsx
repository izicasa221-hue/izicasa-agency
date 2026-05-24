"use client";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  useRef,
} from "react";

interface Props {
  children: React.ReactNode;

  className?: string;
}

export default function Magnetic({
  children,
  className,
}: Props) {
  const ref =
    useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, {
    stiffness: 300,
    damping: 20,
  });

  const smoothY = useSpring(y, {
    stiffness: 300,
    damping: 20,
  });

  const handleMouseMove = (
    e: React.MouseEvent
  ) => {
    if (!ref.current) return;

    const rect =
      ref.current.getBoundingClientRect();

    const offsetX =
      e.clientX -
      (rect.left + rect.width / 2);

    const offsetY =
      e.clientY -
      (rect.top + rect.height / 2);

    x.set(offsetX * 0.2);

    y.set(offsetY * 0.2);
  };

  const resetPosition = () => {
    x.set(0);

    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{
        x: smoothX,
        y: smoothY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPosition}
      className={className}
    >
      {children}
    </motion.div>
  );
}