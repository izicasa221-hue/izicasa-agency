"use client";

import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, Clock, GraduationCap } from "lucide-react";

import Container from "@/components/layout/container";

import type { Training } from "@/types/training";

interface Props {
  trainings: Training[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const levelColors: Record<string, string> = {
  débutant: "bg-green-500/20 text-green-400 border-green-500/30",
  intermédiaire: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  avancé: "bg-red-500/20 text-red-400 border-red-500/30",
  expert: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

const levelDefault = "bg-(--secondary)/20 text-(--primary) border-(--secondary)/30";

export default function TrainingsHomeClient({ trainings }: Props) {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />
      </div>

      <Container>
        {/* HEADER */}
        <div className="max-w-3xl mx-auto text-center">
          {/* BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-6"
          >
            <GraduationCap size={16} className="text-(--secondary)" />
            <span className="text-sm font-medium text-(--primary)">
              Nos formations
            </span>
          </motion.div>

          {/* TITLE */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)"
          >
            Montez en compétences
            <span className="gradient-text block">
              avec nos formations
            </span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-lg text-(--foreground)/70 leading-relaxed"
          >
            Des formations pratiques et adaptées à tous les niveaux pour
            maîtriser les technologies modernes et accélérer votre carrière.
          </motion.p>
        </div>

        {/* GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {trainings.map((training) => {
            const levelClass =
              levelColors[training.level?.toLowerCase()] ?? levelDefault;

            return (
              <motion.div
                key={training.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="group relative bg-(--card) backdrop-blur-xl border border-(--border) rounded-4xl overflow-hidden shadow-lg shadow-black/5 hover:shadow-2xl hover:shadow-(--primary)/10 transition-all duration-500"
              >
                {/* HOVER GLOW */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br from-(--primary)/5 to-(--secondary)/10 pointer-events-none" />

                {/* COVER IMAGE */}
                {training.coverImage && (
                  <div className="relative h-56 sm:h-64 overflow-hidden">
                    <Image
                      src={training.coverImage}
                      alt={training.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* GRADIENT OVERLAY */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />

                    {/* BADGES */}
                    <div className="absolute top-4 left-4 right-4 flex items-start justify-between gap-2">
                      {training.level && (
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border ${levelClass}`}
                        >
                          <BarChart3 size={14} />
                          {training.level}
                        </span>
                      )}

                      {training.duration && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/20 text-white">
                          <Clock size={14} />
                          {training.duration}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* CONTENT */}
                <div className="relative p-8">
                  {training.shortDescription && (
                    <p className="text-(--foreground)/60 text-sm font-medium mb-3 line-clamp-1">
                      {training.shortDescription}
                    </p>
                  )}

                  <h3 className="text-2xl font-bold text-(--foreground) leading-tight group-hover:gradient-text transition-all duration-300">
                    {training.title}
                  </h3>

                  {training.description && (
                    <p className="mt-4 text-(--foreground)/70 leading-relaxed line-clamp-3">
                      {training.description}
                    </p>
                  )}

                  {training.technologies && training.technologies.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {training.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-(--card)/40 backdrop-blur-sm border border-(--border)/30 text-(--foreground)/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-8">
                    <Link
                      href={`/formations/${training.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-6 py-3 font-semibold text-sm hover:scale-105 transition-transform duration-300"
                    >
                      Voir la formation
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>

                {/* BOTTOM LINE */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-(--primary) to-(--secondary) group-hover:w-full transition-all duration-500" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* SEE ALL CTA */}
        <div className="mt-20 text-center">
          <Link
            href="/formations"
            className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
          >
            Voir toutes les formations
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </Container>
    </section>
  );
}