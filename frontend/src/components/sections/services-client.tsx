"use client";

import Image from "next/image";

import { motion } from "framer-motion";

import Container from "../layout/container";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Service {
  id: number;

  title: string;

  description: string;

  icon: string | null;

  image?: string | null;
}

interface Props {
  services: Service[];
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

export default function ServicesClient({
  services,
}: Props) {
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
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-(--secondary)" />

            <span className="text-sm font-medium text-(--primary)">
              Nos expertises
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
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)"
          >
            Des solutions digitales
            <span className="gradient-text block">
              créatives & performantes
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
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            className="mt-6 text-lg text-(--foreground)/70 leading-relaxed"
          >
            Nous accompagnons les entreprises,
            marques et entrepreneurs dans leur
            transformation digitale avec des
            solutions modernes et innovantes.
          </motion.p>
        </div>

        {/* GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
          }}
          className="mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {services.map(
            (
              service,
            ) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                }}
                className="group relative bg-(--card) backdrop-blur-xl border border-(--border) rounded-4xl p-8 overflow-hidden shadow-lg shadow-black/5 hover:shadow-2xl hover:shadow-(--primary)/10 transition-all duration-500"
              >
                {/* HOVER BG */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br from-(--primary)/5 to-(--secondary)/10" />

                {/* ICON */}
                <div className="relative w-16 h-16 rounded-2xl bg-(--primary)/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 overflow-hidden">
                  {service.icon ? (
                    <Image
                      src={service.icon}
                      alt={service.title}
                      width={34}
                      height={34}
                      className="object-contain"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-(--primary)" />
                  )}
                </div>

                {/* OPTIONAL IMAGE */}
                {service.image && (
                  <div className="relative h-52 rounded-3xl overflow-hidden mb-8">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw,
                              (max-width: 1280px) 50vw,
                              33vw"
                      className="object-cover"
                    />
                  </div>
                )}

                {/* CONTENT */}
                <div className="relative">
                  <h3 className="text-2xl font-bold text-(--foreground) mb-4">
                    {service.title}
                  </h3>

                  <p className="text-(--foreground)/70 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* LINE */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-(--primary) to-(--secondary) group-hover:w-full transition-all duration-500" />
              </motion.div>
            )
          )}
        </motion.div>

        <div className="mt-20 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
          >
            Voir tous les services

            <ArrowUpRight size={20} />
          </Link>
        </div>
      </Container>
    </section>
    
  );
}