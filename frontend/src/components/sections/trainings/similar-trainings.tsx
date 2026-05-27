"use client";

import { motion } from "framer-motion";

import Container from "@/components/layout/container";
import TrainingCard from "@/components/sections/trainings/training-card";

import type { Training } from "@/types/training";

interface Props {
  currentSlug: string;
  trainings: Training[];
}

export default function SimilarTrainings({
  currentSlug,
  trainings,
}: Props) {
  const similar = trainings
    .filter((t) => t.slug !== currentSlug)
    .slice(0, 3);

  if (similar.length === 0) return null;

  return (
    <section className="section-padding relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--secondary)/10 blur-3xl" />
      </div>

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)">
            Autres formations
            <span className="gradient-text block">
              qui pourraient vous intéresser
            </span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {similar.map((training, index) => (
            <TrainingCard
              key={training.id}
              training={training}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}