"use client";

import { useState, useMemo } from "react";

import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Filter } from "lucide-react";
import Link from "next/link";

import Container from "@/components/layout/container";
import TrainingCard from "@/components/sections/trainings/training-card";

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

const levelIcons: Record<string, string> = {
  débutant: "🟢",
  intermédiaire: "🟡",
  avancé: "🔴",
  expert: "🟣",
};

export default function TrainingsClient({ trainings }: Props) {
  const [activeLevel, setActiveLevel] = useState<string | null>(null);

  // Compute unique levels from actual API data
  const levels = useMemo(() => {
    const unique = new Set<string>();
    trainings.forEach((t) => {
      if (t.level) unique.add(t.level.toLowerCase());
    });
    return Array.from(unique);
  }, [trainings]);

  // Filter trainings based on active level
  const filtered = useMemo(() => {
    if (!activeLevel) return trainings;
    return trainings.filter(
      (t) => t.level?.toLowerCase() === activeLevel
    );
  }, [trainings, activeLevel]);

  return (
    <main className="relative overflow-hidden">
      {/* ===================== HERO ===================== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-175 h-175 rounded-full bg-(--secondary)/10 blur-3xl" />
        </div>

        <Container>
          <div className="max-w-4xl mx-auto text-center">
            {/* BADGE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-8"
            >
              <GraduationCap size={16} className="text-(--secondary)" />
              <span className="text-sm font-medium text-(--primary)">
                Nos formations
              </span>
            </motion.div>

            {/* TITLE */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-5xl md:text-7xl font-black leading-[0.95] text-(--foreground)"
            >
              Des formations pour
              <span className="gradient-text block">
                maîtriser le digital
              </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-10 text-xl leading-relaxed text-(--foreground)/70 max-w-3xl mx-auto"
            >
              Izicasa propose des formations pratiques et accessibles à tous les
              niveaux pour vous aider à maîtriser les technologies modernes,
              développer vos compétences et accélérer votre carrière.
            </motion.p>

            {/* HERO CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-5 mt-12"
            >
              <Link
                href="/devis"
                className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
              >
                Demander une formation
                <ArrowUpRight size={20} />
              </Link>

              <Link
                href="#formations"
                className="inline-flex items-center gap-3 rounded-full border border-(--border) px-8 py-4 font-semibold"
              >
                Découvrir les formations
              </Link>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ===================== FILTERS + GRID ===================== */}
      <section id="formations" className="section-padding relative overflow-hidden">
        {/* BACKGROUND */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--secondary)/10 blur-3xl" />
        </div>

        <Container>
          {/* SECTION HEADER */}
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-(--secondary)" />
              <span className="text-sm font-medium text-(--primary)">
                Catalogue
              </span>
            </motion.div>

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

          {/* LEVEL FILTERS — dynamically generated from API data */}
          {levels.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-14 flex flex-wrap justify-center gap-3"
            >
              <button
                onClick={() => setActiveLevel(null)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 ${
                  activeLevel === null
                    ? "bg-(--primary) text-white border-(--primary)"
                    : "bg-(--card)/40 backdrop-blur-sm border-(--border)/30 text-(--foreground)/70 hover:border-(--primary)/50"
                }`}
              >
                <Filter size={14} />
                Toutes
              </button>

              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() =>
                    setActiveLevel(
                      activeLevel === level ? null : level
                    )
                  }
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border capitalize transition-all duration-300 ${
                    activeLevel === level
                      ? "bg-(--primary) text-white border-(--primary)"
                      : "bg-(--card)/40 backdrop-blur-sm border-(--border)/30 text-(--foreground)/70 hover:border-(--primary)/50"
                  }`}
                >
                  <span>{levelIcons[level] ?? "●"}</span>
                  {level}
                </button>
              ))}
            </motion.div>
          )}

          {/* GRID */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {filtered.length > 0 ? (
              filtered.map((training, index) => (
                <TrainingCard
                  key={training.id}
                  training={training}
                  index={index}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <p className="text-xl text-(--foreground)/50">
                  Aucune formation trouvée pour ce niveau.
                </p>
                <button
                  onClick={() => setActiveLevel(null)}
                  className="mt-4 text-(--primary) font-semibold underline hover:no-underline"
                >
                  Voir toutes les formations
                </button>
              </div>
            )}
          </motion.div>

          {/* INSCRIPTION CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-24 text-center"
          >
            <div className="relative inline-block rounded-[3rem] border border-(--border)/10 bg-(--card)/10 backdrop-blur-2xl p-12 md:p-16 shadow-2xl shadow-black/10 max-w-3xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-black text-(--foreground)">
                Vous souhaitez une formation
                <span className="gradient-text block">
                  sur mesure ?
                </span>
              </h3>

              <p className="mt-6 text-lg text-(--foreground)/70 leading-relaxed max-w-xl mx-auto">
                Nous concevons des programmes adaptés à vos objectifs, que vous
                soyez débutant ou expert. Contactez-nous pour en discuter.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link
                  href="/devis"
                  className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
                >
                  Demander une formation
                  <ArrowUpRight size={20} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-full border border-(--border) px-8 py-4 font-semibold hover:bg-(--card)/30 transition-colors"
                >
                  Nous contacter
                  <ArrowUpRight size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}