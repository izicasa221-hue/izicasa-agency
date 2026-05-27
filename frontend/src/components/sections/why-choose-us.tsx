"use client";

import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Award,
  Lightbulb,
  Rocket,
  Users,
} from "lucide-react";

import Container from "../layout/container";

const features = [
  {
    title: "Créativité & Innovation",
    description:
      "Des concepts modernes et impactants adaptés à votre marque.",
    icon: Lightbulb,
  },

  {
    title: "Approche Stratégique",
    description:
      "Nous construisons des solutions orientées résultats et croissance.",
    icon: Rocket,
  },

  {
    title: "Accompagnement Humain",
    description:
      "Une équipe proche de vous à chaque étape de votre projet.",
    icon: Users,
  },

  {
    title: "Qualité Premium",
    description:
      "Des réalisations professionnelles alignées aux standards modernes.",
    icon: Award,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 w-125 h-125 bg-[#e7d64b]/10 rounded-full blur-3xl" />

        <div className="absolute left-0 bottom-0 w-100 h-100 bg-[#0e6b63]/10 rounded-full blur-3xl" />
      </div>

      <Container>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT SIDE */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
            }}
          >
            {/* BADGE */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-8">
              <div className="w-2 h-2 rounded-full bg-(--secondary)" />

              <span className="text-sm font-medium text-(--primary)">
                Pourquoi nous choisir
              </span>
            </div>

            {/* TITLE */}
            <h2 className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)">
              Une agence digitale
              <span className="gradient-text block">
                tournée vers l’impact
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p className="mt-8 text-lg text-(--foreground)/70 leading-relaxed">
              Chez Izicasa Sénégal, nous combinons
              créativité, stratégie et innovation
              pour aider les marques à développer
              une présence digitale forte et
              durable.
            </p>

            {/* FEATURES */}
            <div className="mt-12 space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={index}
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
                      duration: 0.6,
                      delay: index * 0.1,
                    }}
                    className="group flex gap-5"
                  >
                    {/* ICON */}
                    <div className="w-14 h-14 rounded-2xl bg-(--primary)/10 flex items-center justify-center text-(--primary) shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={26} />
                    </div>

                    {/* CONTENT */}
                    <div>
                      <h3 className="text-xl font-bold text-(--foreground)">
                        {feature.title}
                      </h3>

                      <p className="mt-2 text-(--foreground)/70 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{
              opacity: 0,
              x: 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >
            {/* MAIN CARD */}
            <div className="relative bg-(--card) backdrop-blur-xl border border-(--border)/50 rounded-[2.5rem] p-10 shadow-2xl shadow-black/5 overflow-hidden">
              {/* TOP SHAPE */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#e7d64b]/20 rounded-full blur-3xl" />

              {/* MOCKUP */}
              <div className="relative space-y-6">
                {/* HEADER */}
                <div className="flex items-center justify-between">
                  <div>
                      <h3 className="text-2xl font-black text-(--foreground)">
                        Croissance Digitale
                      </h3>

                      <p className="text-(--foreground)/60 mt-1">
                      Performance & Innovation
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-(--primary) text-white flex items-center justify-center">
                    <ArrowUpRight size={24} />
                  </div>
                </div>

                {/* BIG BLOCK */}
                <div className="h-56 rounded-4xl bg-linear-to-br from-(--primary) to-(--secondary) p-8 flex flex-col justify-end">
                  <div className="bg-white/20 backdrop-blur-md rounded-2xl p-5">
                    <h4 className="text-white text-xl font-bold">
                      Stratégie digitale moderne
                    </h4>

                    <p className="text-white/80 text-sm mt-2">
                      Nous aidons les marques à
                      accélérer leur visibilité et
                      leur croissance.
                    </p>
                  </div>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-2 gap-5">
                  <motion.div
                    whileHover={{
                      y: -5,
                    }}
                    className="bg-[#0e6b63]/5 rounded-3xl p-6"
                  >
                    <h4 className="text-4xl font-black text-(--primary)">
                      +50
                    </h4>

                    <p className="text-(--foreground)/70 mt-2">
                      Projets livrés
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{
                      y: -5,
                    }}
                    className="bg-[#e7d64b]/20 rounded-3xl p-6"
                  >
                    <h4 className="text-4xl font-black text-(--primary)">
                      +30
                    </h4>

                    <p className="text-(--foreground)/70 mt-2">
                      Clients satisfaits
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* FLOATING CARD */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -bottom-10 -left-10 bg-(--card) rounded-3xl p-6 shadow-xl border border-(--border)/50"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-(--secondary) flex items-center justify-center text-(--primary) text-2xl font-black">
                  ★
                </div>

                <div>
                  <h4 className="font-bold text-(--foreground)">
                    Excellence Créative
                  </h4>

                  <p className="text-sm text-(--foreground)/60">
                    Design & Communication
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}