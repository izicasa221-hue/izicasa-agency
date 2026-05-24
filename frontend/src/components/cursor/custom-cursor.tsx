"use client";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  useEffect,
  useState,
} from "react";

export default function CustomCursor() {
  const [isPointer, setIsPointer] =
    useState(false);

  const [isVisible, setIsVisible] =
    useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = {
    damping: 25,
    stiffness: 300,
  };

  const cursorX = useSpring(
    mouseX,
    springConfig
  );

  const cursorY = useSpring(
    mouseY,
    springConfig
  );

  useEffect(() => {
    const moveCursor = (
      e: MouseEvent
    ) => {
      mouseX.set(e.clientX - 12);

      mouseY.set(e.clientY - 12);

      setIsVisible(true);

      const target =
        e.target as HTMLElement;

      const isClickable =
        target.closest(
          "a, button, input, textarea"
        );

      setIsPointer(!!isClickable);
    };

    window.addEventListener(
      "mousemove",
      moveCursor
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* MAIN CURSOR */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-9999 hidden lg:block mix-blend-difference"
        style={{
          translateX: cursorX,
          translateY: cursorY,
        }}
      >
        <motion.div
          animate={{
            scale: isPointer
              ? 2.2
              : 1,

            opacity: isVisible
              ? 1
              : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
          className="w-6 h-6 rounded-full bg-white"
        />
      </motion.div>

      {/* OUTER RING */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-9998 hidden lg:block"
        style={{
          translateX: cursorX,
          translateY: cursorY,
        }}
      >
        <motion.div
          animate={{
            scale: isPointer
              ? 1.8
              : 1,

            opacity: isVisible
              ? 1
              : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 20,
          }}
          className="w-10 h-10 rounded-full border border-(--primary)/40"
        />
      </motion.div>
    </>
  );
}