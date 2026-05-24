"use client";

import {
  useMemo,
  useState,
} from "react";

import Image from "next/image";

import Link from "next/link";

import {
  motion,
} from "framer-motion";

import {
  ArrowUpRight,
} from "lucide-react";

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

export default function PortfolioGrid({
  projects,
}: Props) {
  const categories =
    useMemo(() => {
      const all =
        projects.map(
          (
            project
          ) =>
            project.category
        );

      return [
        "Tous",
        ...new Set(all),
      ];
    }, [projects]);

  const [
    activeCategory,
    setActiveCategory,
  ] = useState("Tous");

  const filteredProjects =
    useMemo(() => {
      if (
        activeCategory ===
        "Tous"
      ) {
        return projects;
      }

      return projects.filter(
        (project) =>
          project.category ===
          activeCategory
      );
    }, [
      activeCategory,
      projects,
    ]);

  return (
    <section className="pb-32">
      <div className="container-custom">
        {/* FILTERS */}
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map(
            (category) => {
              const active =
                category ===
                activeCategory;

              return (
                <button
                  key={category}
                  onClick={() =>
                    setActiveCategory(
                      category
                    )
                  }
                  className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                    active
                      ? "bg-linear-to-r from-(--primary) to-(--primary-dark) text-white"
                      : "bg-(--card) border border-(--border) hover:border-(--primary)/30"
                  }`}
                >
                  {category}
                </button>
              );
            }
          )}
        </div>

        {/* GRID */}
        <motion.div
          layout
          className="mt-20 columns-1 md:columns-2 xl:columns-3 gap-8 space-y-8"
        >
          {filteredProjects.map(
            (
              project,
              index
            ) => (
              <motion.div
                layout
                key={project.id}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay:
                    index * 0.05,
                }}
                className="break-inside-avoid group relative overflow-hidden rounded-[2.5rem] border border-(--border) bg-(--card)"
              >
                {/* IMAGE */}
                <div
                  className={`relative overflow-hidden ${
                    index % 3 === 0
                      ? "h-137.5"
                      : "h-105"
                  }`}
                >
                  {project.cover && (
                    <Image
                      src={
                        project.cover
                      }
                      alt={
                        project.title
                      }
                      fill
                      sizes="33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent opacity-90" />
                </div>

                {/* CONTENT */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="inline-flex w-fit px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white text-sm font-medium mb-5">
                    {project.category}
                  </div>

                  <h3 className="text-3xl font-black text-white leading-tight">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-white/70 leading-relaxed">
                    {
                      project.excerpt
                    }
                  </p>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-2 mt-6 text-(--secondary) font-semibold"
                  >
                    Voir le projet

                    <ArrowUpRight
                      size={18}
                    />
                  </Link>
                </div>
              </motion.div>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}