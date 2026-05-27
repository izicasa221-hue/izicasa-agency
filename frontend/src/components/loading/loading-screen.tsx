"use client";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

interface Props {
  isLoading: boolean;
}

export default function LoadingScreen({
  isLoading,
}: Props) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="fixed inset-0 z-10000 overflow-hidden bg-(--background)"
        >
          {/* BACKGROUND */}
          <div className="absolute inset-0">
            {/* GRADIENT */}
            <div className="absolute inset-0 bg-linear-to-br from-(--primary) via-(--primary-dark) to-(--primary-dark) dark:from-[#0a1e1c] dark:via-[#0b2b26] dark:to-[#051411]" />

            {/* BLOBS */}
            <div className="absolute top-0 left-0 w-125 h-125 rounded-full bg-(--secondary)/20 blur-3xl" />

            <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-white/10 blur-3xl" />

            {/* GRID */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-size-[70px_70px]" />
          </div>

          {/* CONTENT */}
          <div className="relative flex flex-col items-center justify-center h-full">
            {/* LOGO */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.8,
              }}
              className="text-center"
            >
              <motion.h1
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-7xl md:text-8xl font-black tracking-tight text-white"
              >
                IZI
              </motion.h1>

              <motion.h1
                animate={{
                  y: [0, 8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-7xl md:text-8xl font-black tracking-tight text-(--secondary)"
              >
                CASA
              </motion.h1>
            </motion.div>

            {/* SUBTITLE */}
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="mt-6 text-white/70 text-lg tracking-wide"
            >
              Agence Digitale & Multimédia
            </motion.p>

            {/* LOADER */}
            <div className="mt-14 w-72 h-1.5 rounded-full overflow-hidden bg-white/10">
              <motion.div
                initial={{
                  width: "0%",
                }}
                animate={{
                  width: "100%",
                }}
                transition={{
                  duration: 2.5,
                  ease: "easeInOut",
                }}
                className="h-full rounded-full bg-linear-to-r from-(--secondary) to-white"
              />
            </div>

            {/* LOADING TEXT */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
              className="mt-6 text-sm uppercase tracking-[0.3em] text-white/50"
            >
              Loading Experience
            </motion.div>
          </div>

          {/* REVEAL TOP */}
          <motion.div
            initial={{
              scaleY: 0,
            }}
            animate={{
              scaleY: 0,
            }}
            exit={{
              scaleY: 1,
            }}
            transition={{
              duration: 0.7,
            }}
            className="absolute top-0 left-0 w-full h-full bg-(--background) origin-top"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}