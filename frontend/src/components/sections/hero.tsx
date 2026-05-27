"use client";

import Link from "next/link";

import { motion } from "framer-motion";

import {
  ArrowRight,
  Play,
} from "lucide-react";

import Container from "../layout/container";

import type { Statistic } from "@/types/statistic";

interface HeroProps {
  statistics: Statistic[];
}

function parseStatValue(value: string): {
  prefix: string;
  number: number;
  suffix: string;
} {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);

  if (!match) {
    return {
      prefix: "",
      number: 0,
      suffix: value,
    };
  }

  return {
    prefix: match[1],
    number: parseInt(match[2], 10),
    suffix: match[3],
  };
}

export default function Hero({ statistics }: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 pb-20 flex items-center">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient principal */}
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-[#f8f8f4] via-[#f8f8f4] to-[#e7d64b]/20 dark:from-[#051411] dark:via-[#071412] dark:to-transparent" />

        {/* Blob jaune */}
        <div className="absolute top-20 right-0 w-125 h-125 bg-[#e7d64b]/30 rounded-full blur-3xl dark:bg-[#e7d64b]/10" />

        {/* Blob vert */}
        <div className="absolute bottom-0 left-0 w-100 h-100 bg-[#0e6b63]/20 rounded-full blur-3xl dark:bg-[#14b8a6]/10" />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-size-[70px_70px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />
      </div>

      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div>
            {/* BADGE */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-(--secondary)" />

              <span className="text-sm font-medium text-(--primary)">
                Agence Digitale & Multimédia
              </span>
            </motion.div>

            {/* TITLE */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
              className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-(--foreground)"
            >
              Nous créons des
              <span className="gradient-text block">
                expériences digitales
              </span>
              puissantes.
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
              className="mt-8 text-lg md:text-xl text-(--foreground) leading-relaxed max-w-2xl"
            >
              Izicasa Sénégal accompagne
              les entreprises, marques et
              entrepreneurs dans leur
              communication digitale,
              leur branding et leur
              présence en ligne.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.3,
              }}
              className="mt-10 flex flex-col sm:flex-row gap-5"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-(--primary) hover:bg-(--primary-dark) text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-xl shadow-teal-900/20 dark:shadow-teal-950/40"
              >
                Démarrer un projet

                <ArrowRight size={20} />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 border border-(--border) hover:border-(--primary) bg-(--card)/70 backdrop-blur-sm text-(--foreground) px-8 py-4 rounded-full font-semibold transition-all duration-300"
              >
                <Play size={18} />

                Voir nos réalisations
              </Link>
            </motion.div>

            {/* STATS */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.4,
              }}
              className="mt-16 grid grid-cols-3 gap-8"
            >
              {statistics.slice(0, 3).map((stat) => {
                const parsed = parseStatValue(stat.value);

                return (
                  <div key={stat.id}>
                    <h3 className="text-3xl font-black text-(--primary)">
                      {parsed.prefix}
                      {parsed.number}
                      {parsed.suffix}
                    </h3>

                    <p className="text-sm text-(--foreground) mt-2">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >
            {/* MAIN CARD */}
            <div className="relative bg-(--card)/70 backdrop-blur-xl border border-(--border)/50 rounded-4xl p-8 shadow-2xl shadow-black/5">
              {/* TOP BAR */}
              <div className="flex items-center gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>

              {/* MOCKUP CONTENT */}
              <div className="space-y-6">
                <div className="h-16 rounded-2xl bg-linear-to-r from-(--primary) to-(--secondary)" />

                <div className="grid grid-cols-2 gap-4">
                  <div className="h-40 rounded-2xl bg-[#0e6b63]/10 dark:bg-[#14b8a6]/10" />

                  <div className="space-y-4">
                    <div className="h-18 rounded-2xl bg-[#e7d64b]/20 dark:bg-[#e7d64b]/10" />

                    <div className="h-18 rounded-2xl bg-[#0e6b63]/10 dark:bg-[#14b8a6]/10" />
                  </div>
                </div>

                <div className="h-24 rounded-2xl bg-[#0e6b63]/10 dark:bg-[#14b8a6]/10" />
              </div>

              {/* FLOATING CARD */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute -bottom-8 -left-8 bg-(--card) rounded-3xl p-5 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-(--secondary) flex items-center justify-center text-(--primary) font-black text-xl">
                    ↑
                  </div>

                  <div>
                    <h4 className="font-bold text-(--foreground)">
                      Croissance Digitale
                    </h4>

                    <p className="text-sm text-(--foreground)/60">
                      Stratégie & Visibilité
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}