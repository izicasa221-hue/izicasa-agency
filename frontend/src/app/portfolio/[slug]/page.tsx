import Image from "next/image";

import {
  notFound,
} from "next/navigation";

import {
  ArrowUpRight,
} from "lucide-react";

import {
  mapProjectDetail,
} from "@/mappers/project-detail-mapper";

import {
  getProjectBySlug,
} from "@/services/get-project-by-slug";


interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: Props) {
  const { slug } =
    await params;

  let project;

  try {
    const projectData =
      await getProjectBySlug(slug);

    if (!projectData) {
      return {};
    }

    project =
      mapProjectDetail(
        projectData
      );
  } catch (error) {
    console.error(
      "Failed to fetch project for metadata:",
      error
    );

    return {};
  }

  return {
    title: project.title,

    description:
      project.excerpt,

    openGraph: {
      title: project.title,

      description:
        project.excerpt,

      images: project.cover
        ? [project.cover]
        : [],
    },
  };
}

export default async function ProjectPage({
  params,
}: Props) {
  const { slug } =
    await params;

  let project;

  try {
    const projectData =
      await getProjectBySlug(slug);

    if (!projectData) {
      notFound();
    }

    project =
      mapProjectDetail(
        projectData
      );
  } catch (error) {
    console.error(
      "Failed to fetch project:",
      error
    );

    notFound();
  }

  return (
    <main className="relative overflow-hidden">
      {/* HERO */}
      <section className="relative h-screen min-h-212.5 flex items-end">
        {/* IMAGE */}
        {project.cover && (
          <Image
            src={project.cover}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-black/20" />

        {/* CONTENT */}
        <div className="relative z-10 container-custom pb-24">
          {/* CATEGORY */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white text-sm font-medium mb-8">
            {project.category}
          </div>

          {/* TITLE */}
          <h1 className="max-w-5xl text-5xl md:text-7xl font-black leading-[0.95] text-white">
            {project.title}
          </h1>

          {/* DESCRIPTION */}
          <p className="max-w-3xl mt-8 text-xl text-white/70 leading-relaxed">
            {project.excerpt}
          </p>

          {/* CTA */}
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              className="inline-flex items-center gap-3 mt-10 px-8 py-4 rounded-full bg-(--secondary) text-black font-semibold hover:scale-105 transition-transform"
            >
              Voir le site

              <ArrowUpRight size={20} />
            </a>
          )}
        </div>
      </section>

      {/* CONTENT */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-20">
            {/* LEFT */}
            <div>
              <h2 className="text-4xl font-black text-(--foreground)">
                Présentation du projet
              </h2>

              <p className="mt-8 text-lg leading-relaxed text-(--foreground)/70">
                {project.description}
              </p>
            </div>

            {/* RIGHT */}
            <div className="space-y-10">
              {/* CLIENT */}
              {project.client && (
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-(--foreground)/40 mb-3">
                    Client
                  </p>

                  <h3 className="text-2xl font-bold text-(--foreground)">
                    {project.client}
                  </h3>
                </div>
              )}

              {/* TECHNOLOGIES */}
              {project.technologies && (
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-(--foreground)/40 mb-3">
                    Technologies
                  </p>

                  <p className="text-lg text-(--foreground)/70">
                    {project.technologies}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      {project.gallery.length > 0 && (
        <section className="pb-32">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.gallery.map(
                (
                  image: string,
                  index: number
                ) => (
                  <div
                    key={index}
                    className="relative aspect-4/3 overflow-hidden rounded-4xl"
                  >
                    <Image
                      src={image}
                      alt={`${project.title} ${index}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}