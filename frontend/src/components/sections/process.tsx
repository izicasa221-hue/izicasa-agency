"use client";

import { motion } from "framer-motion";

import {
  Brush,
  Rocket,
  Search,
  Sparkles,
} from "lucide-react";

import Container from "../layout/container";

const steps = [
  {
    number: "01",
    title: "Analyse & Découverte",
    description:
      "Nous analysons votre activité, vos objectifs et votre audience afin de construire une stratégie adaptée.",
    icon: Search,
  },

  {
    number: "02",
    title: "Stratégie & Planification",
    description:
      "Nous définissons une direction créative et digitale orientée résultats et croissance.",
    icon: Rocket,
  },

  {
    number: "03",
    title: "Création & Production",
    description:
      "Nous concevons des expériences digitales modernes, impactantes et cohérentes avec votre marque.",
    icon: Brush,
  },

  {
    number: "04",
    title: "Lancement & Optimisation",
    description:
      "Nous déployons votre projet et optimisons continuellement ses performances digitales.",
    icon: Sparkles,
  },
];

export default function Process() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-125 h-125 rounded-full bg-(--secondary)/10 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--primary)/10 blur-3xl" />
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-(--secondary)" />

            <span className="text-sm font-medium text-(--primary)">
              Notre Processus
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
            className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)"
          >
            Une méthode pensée
            <span className="gradient-text block">
              pour créer de l’impact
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
            className="mt-6 text-lg text-(--foreground) leading-relaxed"
          >
            Nous suivons un processus structuré
            qui combine stratégie, créativité et
            innovation pour garantir des projets
            performants et modernes.
          </motion.p>
        </div>

        {/* TIMELINE */}
        <div className="relative mt-24">
          {/* LINE */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-linear-to-r from-transparent via-(--primary)/20 to-transparent" />

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={index}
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
                  className="group relative"
                >
                  {/* CARD */}
                  <div className="relative bg-(--card)/70 backdrop-blur-xl border border-(--border)/50 rounded-4xl p-8 shadow-xl shadow-black/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-(--primary)/10">
                    {/* HOVER BG */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br from-(--primary)/5 to-(--secondary)/10" />

                    {/* NUMBER */}
                    <div className="relative text-7xl font-black text-(--foreground)/10 leading-none">
                      {step.number}
                    </div>

                    {/* ICON */}
                    <div className="relative mt-6 w-16 h-16 rounded-2xl bg-(--primary)/10 text-(--primary) flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Icon size={30} />
                    </div>

                    {/* CONTENT */}
                    <div className="relative mt-8">
                      <h3 className="text-2xl font-bold text-(--foreground) leading-snug">
                        {step.title}
                      </h3>

                      <p className="mt-4 text-(--foreground) leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* BOTTOM LINE */}
                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-(--primary) to-(--secondary) group-hover:w-full transition-all duration-500" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}