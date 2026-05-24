"use client";

import Image from "next/image";

import Link from "next/link";

import { motion } from "framer-motion";

import {
  ArrowUpRight,
} from "lucide-react";

import Container from "../layout/container";

interface Project {
  id: number;

  title: string;

  slug: string;

  excerpt: string;

  category: string;

  cover: string | null;
}

interface Props {
  projects: Project[];
}

export default function PortfolioClient({
  projects,
}: Props) {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-125 h-125 rounded-full bg-(--primary)/5 blur-3xl" />

        <div className="absolute bottom-0 left-0 w-125 h-125 rounded-full bg-(--secondary)/10 blur-3xl" />
      </div>

      <Container>
        {/* HEADER */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-6">
            <div className="w-2 h-2 rounded-full bg-(--secondary)" />

            <span className="text-sm font-medium text-(--primary)">
              Nos réalisations
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)">
            Des projets qui
            <span className="gradient-text block">
              créent de l’impact
            </span>
          </h2>

          <p className="mt-6 text-lg text-(--foreground)/70 leading-relaxed">
            Découvrez quelques projets réalisés
            pour accompagner les marques dans
            leur croissance digitale.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{
                y: -8,
              }}
              className="group relative overflow-hidden rounded-4xl bg-(--card) border border-(--border) shadow-lg shadow-black/5"
            >
              {/* IMAGE */}
              <div className="relative h-80 overflow-hidden">
                {project.cover && (
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw,
                           (max-width: 1280px) 50vw,
                           33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* CONTENT */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white text-sm font-medium w-fit mb-4">
                  {project.category}
                </div>

                <h3 className="text-3xl font-black text-white leading-tight">
                  {project.title}
                </h3>

                <p className="mt-4 text-white/70 leading-relaxed">
                  {project.excerpt}
                </p>

                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-2 mt-6 text-(--secondary) font-semibold"
                >
                  Voir le projet

                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-20 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
          >
            Voir toutes les réalisations

            <ArrowUpRight size={20} />
          </Link>
        </div>
      </Container>
    </section>
  );
}