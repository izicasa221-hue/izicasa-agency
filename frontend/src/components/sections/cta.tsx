"use client";

import Link from "next/link";

import { motion } from "framer-motion";
import Magnetic from "@/components/cursor/magnetic";

import {
  ArrowRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import Container from "../layout/container";

export default function CTA() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        {/* MAIN GRADIENT */}
        <div className="absolute inset-0 bg-linear-to-br from-(--primary) via-(--primary-dark) to-(--primary-dark) dark:from-[#0a1e1c] dark:via-[#0b2b26] dark:to-[#051411]" />

        {/* LIGHT BLOBS */}
        <div className="absolute top-0 left-0 w-125 h-125 rounded-full bg-(--secondary)/20 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--card)/10 blur-3xl" />

        {/* GRID */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-size-[70px_70px]" />
      </div>

      <Container>
        <motion.div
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
            duration: 0.8,
          }}
          className="relative overflow-hidden rounded-[3rem] border border-(--border)/10 bg-(--card)/10 backdrop-blur-2xl p-10 md:p-16 shadow-2xl shadow-black/10"
        >
          {/* INNER GLOW */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-(--secondary)/10 blur-3xl" />

          {/* CONTENT */}
          <div className="relative max-w-4xl mx-auto text-center">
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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--card)/10 border border-(--border)/10 mb-8"
            >
              <Sparkles
                size={16}
                className="text-(--secondary)"
              />

              <span className="text-sm font-medium text-white">
                Donnons vie à votre projet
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
              className="text-4xl md:text-6xl font-black leading-tight text-white"
            >
              Transformons votre
              <span className="block text-(--secondary)">
                présence digitale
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
              className="mt-8 text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl mx-auto"
            >
              Que vous soyez une entreprise,
              une startup ou une marque,
              Izicasa Sénégal vous accompagne
              avec des solutions digitales
              modernes, créatives et orientées
              performance.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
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
                delay: 0.2,
              }}
              className="mt-12 flex flex-col sm:flex-row justify-center gap-5"
            >
              {/* PRIMARY CTA */}
              <Magnetic>
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-(--secondary) px-8 py-4 text-lg font-semibold text-(--primary-dark) transition-all duration-300 hover:scale-105 shadow-2xl shadow-black/10"
                >
                  Démarrer un projet

                  <ArrowRight
                    size={20}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </Magnetic>
              

              {/* WHATSAPP CTA */}
              <Link
                href="https://wa.me/221770000000"
                target="_blank"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-(--border)/20 bg-(--card)/10 backdrop-blur-md px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-(--card)/20"
              >
                <MessageCircle
                  size={20}
                  className="text-(--secondary)"
                />

                WhatsApp

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            {/* TRUST TEXT */}
            <motion.p
              initial={{
                opacity: 0,
              }}
              whileInView={{
                opacity: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.3,
              }}
              className="mt-10 text-sm text-white/50"
            >
              Réponse rapide • Accompagnement personnalisé • Solutions premium
            </motion.p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}