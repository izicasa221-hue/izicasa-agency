import PortfolioGrid from "@/components/portfolio/portfolio-grid";

import CTA from "@/components/sections/cta";

import {
  getProjects,
} from "@/services/get-projects";

import {
  mapProject,
} from "@/mappers/project-mapper";

import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Réalisations | Izicasa Sénégal",

  description:
    "Découvrez les réalisations premium d'Izicasa Sénégal : branding, développement web, marketing digital et expériences immersives.",
};

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  let projects: ReturnType<typeof mapProject>[] = [];

  try {
    const projectsData =
      await getProjects();

    projects =
      projectsData.map(
        mapProject
      );
  } catch (error) {
    console.error(
      "Failed to fetch projects:",
      error
    );
  }

  return (
    <main className="relative overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        {/* BG */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />

          <div className="absolute bottom-0 right-0 w-175 h-175 rounded-full bg-(--secondary)/10 blur-3xl" />
        </div>

        <div className="container-custom text-center max-w-6xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-8">
            <div className="w-2 h-2 rounded-full bg-(--secondary)" />

            {/* <span className="text-sm font-medium text-(--primary)">
              Portfolio Izicasa
            </span> */}
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] text-(--foreground)">
            Des réalisations
            <span className="gradient-text block">
              pensées pour marquer
            </span>
          </h1>

          <p className="mt-10 text-xl leading-relaxed text-(--foreground)/70 max-w-4xl mx-auto">
            {"Découvrez une sélection de projets créatifs et d'expériences digitales conçues pour accompagner la croissance des marques ambitieuses."}
          </p>
        </div>
      </section>

      {/* GRID */}
      <PortfolioGrid
        projects={projects}
      />

      {/* CTA */}
      <CTA />
    </main>
  );
}