"use client";

import CountUp from "react-countup";

import { motion } from "framer-motion";

import {
  BarChart3,
  BriefcaseBusiness,
  Globe,
  Users,
} from "lucide-react";

import Container from "../layout/container";

import type { Statistic } from "@/types/statistic";

interface StatsProps {
  statistics: Statistic[];
}

const iconMap = [
  BriefcaseBusiness,
  Users,
  BarChart3,
  Globe,
];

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

export default function Stats({ statistics }: StatsProps) {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        {/* MAIN GRADIENT */}
        <div className="absolute inset-0 bg-linear-to-br from-(--primary) via-(--primary-dark) to-(--primary-dark) dark:from-[#0a1e1c] dark:via-[#0b2b26] dark:to-[#051411]" />

        {/* LIGHT EFFECT */}
        <div className="absolute top-0 left-0 w-125 h-125 rounded-full bg-(--secondary)/20 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--card)/10 blur-3xl" />

        {/* GRID */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-size-[70px_70px]" />
      </div>

      <Container>
        {/* HEADER */}
        <div className="max-w-3xl mx-auto text-center">
          {/* BADGE */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--card)/10 backdrop-blur-md border border-(--border)/10 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-(--secondary)" />

            <span className="text-sm font-medium text-white">
              Nos chiffres clés
            </span>
          </motion.div>

          {/* TITLE */}
          <motion.h2
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
            }}
            className="text-4xl md:text-5xl font-black leading-tight text-white"
          >
            Des résultats qui
            <span className="block text-(--secondary)">
              parlent d&rsquo;eux-mêmes
            </span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            className="mt-6 text-lg text-white/70 leading-relaxed"
          >
            Nous accompagnons les marques,
            entreprises et entrepreneurs avec
            des solutions digitales modernes et
            orientées performance.
          </motion.p>
        </div>

        {/* STATS GRID */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
          {statistics.slice(0, 4).map((stat, index) => {
            const Icon = iconMap[index] || iconMap[0];
            const parsed = parseStatValue(stat.value);

            return (
              <motion.div
                key={stat.id}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-4xl"
              >
                {/* CARD */}
                <div className="relative bg-(--card)/10 backdrop-blur-xl border border-(--border)/10 rounded-4xl p-8 shadow-2xl shadow-black/10">
                  {/* HOVER EFFECT */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br from-white/10 to-(--secondary)/10" />

                  {/* ICON */}
                  <div className="relative w-18 h-18 rounded-3xl bg-(--card)/10 flex items-center justify-center text-(--secondary) mb-8 group-hover:scale-110 transition-transform duration-500">
                    <Icon size={34} />
                  </div>

                  {/* COUNTER */}
                  <div className="relative">
                    <h3 className="text-6xl font-black text-white leading-none">
                      <span>
                        {parsed.prefix}
                      </span>

                      <CountUp
                        end={parsed.number}
                        duration={3}
                      />

                      <span>
                        {parsed.suffix}
                      </span>
                    </h3>

                    <p className="mt-5 text-lg text-white/70 leading-relaxed">
                      {stat.label}
                    </p>
                  </div>

                  {/* GLOW */}
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-(--secondary)/10 blur-3xl" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}