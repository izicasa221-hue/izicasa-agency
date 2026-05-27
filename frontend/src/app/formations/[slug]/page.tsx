import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import {
  ArrowUpRight,
  Clock,
  BarChart3,
  MessageCircle,
  Check,
} from "lucide-react";

import { getTrainingBySlug } from "@/services/get-training-by-slug";
import { getTrainings } from "@/services/get-trainings";
import { mapTraining } from "@/mappers/training-mapper";

import SimilarTrainings from "@/components/sections/trainings/similar-trainings";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    const rawTraining = await getTrainingBySlug(slug);

    if (!rawTraining) return {};

    const training = mapTraining(rawTraining);

    return {
      title:
        training.seoTitle ||
        `${training.title} | Formation Izicasa`,
      description:
        training.seoDescription ||
        training.shortDescription ||
        `Formation ${training.title} — ${training.level} — ${training.duration}. ${training.shortDescription}`,
      openGraph: {
        title:
          training.seoTitle ||
          `${training.title} | Formation Izicasa`,
        description:
          training.seoDescription ||
          training.shortDescription ||
          "",
        images: training.coverImage
          ? [training.coverImage]
          : [],
      },
    };
  } catch (error) {
    console.error("Failed to fetch training for metadata:", error);
    return {};
  }
}

const levelColors: Record<string, string> = {
  débutant: "bg-green-500/20 text-green-400 border-green-500/30",
  intermédiaire: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  avancé: "bg-red-500/20 text-red-400 border-red-500/30",
  expert: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

export default async function TrainingDetailPage({
  params,
}: Props) {
  const { slug } = await params;

  let training;
  let allTrainings: ReturnType<typeof mapTraining>[] = [];

  try {
    const rawTraining = await getTrainingBySlug(slug);

    if (!rawTraining) {
      notFound();
    }

    training = mapTraining(rawTraining);
  } catch (error) {
    console.error("Failed to fetch training:", error);
    notFound();
  }

  // Fetch all trainings for the "similar" section
  try {
    const rawAll = await getTrainings();
    allTrainings = rawAll.map(mapTraining);
  } catch (error) {
    console.error("Failed to fetch all trainings:", error);
  }

  const levelClass =
    levelColors[training.level?.toLowerCase()] ??
    "bg-(--secondary)/20 text-(--primary) border-(--secondary)/30";

  return (
    <main className="relative overflow-hidden">
      {/* ===================== HERO ===================== */}
      <section className="relative h-screen min-h-144 flex items-end">
        {/* COVER IMAGE */}
        {training.coverImage && (
          <Image
            src={training.coverImage}
            alt={training.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-black/20" />

        {/* CONTENT */}
        <div className="relative z-10 container-custom pb-20 md:pb-28">
          {/* BADGES — level + duration */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            {training.level && (
              <span
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-md border ${levelClass}`}
              >
                <BarChart3 size={16} />
                {training.level}
              </span>
            )}

            {training.duration && (
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-white/10 backdrop-blur-md border border-white/20 text-white">
                <Clock size={16} />
                {training.duration}
              </span>
            )}
          </div>

          {/* TITLE */}
          <h1 className="max-w-5xl text-5xl md:text-7xl font-black leading-[0.95] text-white">
            {training.title}
          </h1>

          {/* SHORT DESCRIPTION */}
          {training.shortDescription && (
            <p className="max-w-3xl mt-8 text-xl text-white/70 leading-relaxed">
              {training.shortDescription}
            </p>
          )}

          {/* HERO CTAs */}
          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              href="/devis"
              className="inline-flex items-center gap-3 rounded-full bg-(--secondary) text-(--primary-dark) px-8 py-4 font-semibold hover:scale-105 transition-transform"
            >
              Demander un devis
              <ArrowUpRight size={20} />
            </Link>

            <a
              href="https://wa.me/221773679985"
              target="_blank"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-8 py-4 font-semibold text-white hover:bg-white/20 transition-all"
            >
              <MessageCircle size={20} className="text-(--secondary)" />
              Discuter sur WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ===================== DETAILS ===================== */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-24">
            {/* ——— LEFT: Description ——— */}
            <div>
              <h2 className="text-4xl font-black text-(--foreground)">
                Description de la formation
              </h2>

              {training.description ? (
                <div className="mt-8 text-lg leading-relaxed text-(--foreground)/70 space-y-5">
                  {training.description
                    .split("\n")
                    .map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                </div>
              ) : (
                <p className="mt-8 text-lg text-(--foreground)/50">
                  Aucune description détaillée disponible.
                </p>
              )}

              {/* BENEFITS */}
              <div className="mt-12 space-y-4">
                {[
                  "Formation pratique et orientée résultat",
                  "Accompagnement personnalisé",
                  "Certificat de fin de formation",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-(--primary)/10 text-(--primary) flex items-center justify-center shrink-0">
                      <Check size={18} />
                    </div>
                    <p className="text-lg text-(--foreground)/70">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ——— RIGHT: Meta sidebar ——— */}
            <div className="space-y-10">
              {/* DURATION */}
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-(--foreground)/40 mb-3">
                  Durée
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-(--primary)/10 border border-(--primary)/20 text-(--foreground) font-semibold">
                  <Clock size={18} className="text-(--primary)" />
                  {training.duration || "Non spécifiée"}
                </div>
              </div>

              {/* LEVEL */}
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-(--foreground)/40 mb-3">
                  Niveau
                </p>
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border font-semibold ${
                    levelColors[
                      training.level?.toLowerCase()
                    ] ??
                    "bg-(--primary)/10 border-(--primary)/20 text-(--foreground)"
                  }`}
                >
                  <BarChart3 size={18} />
                  {training.level || "Non spécifié"}
                </div>
              </div>

              {/* TECHNOLOGIES */}
              {training.technologies &&
                training.technologies.length > 0 && (
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-(--foreground)/40 mb-3">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {training.technologies.map((tech: string) => (
                        <span
                          key={tech}
                          className="px-4 py-2 rounded-full text-sm font-medium bg-(--card)/40 backdrop-blur-sm border border-(--border)/30 text-(--foreground)/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              {/* SIDEBAR CTA */}
              <div className="pt-6 border-t border-(--border)/30 space-y-4">
                <p className="text-sm text-(--foreground)/50 leading-relaxed">
                  Intéressé par cette formation ? Contactez-nous pour
                  plus d&apos;informations ou pour vous inscrire.
                </p>

                <Link
                  href="/devis"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-[1.02] transition-transform"
                >
                  Demander un devis
                  <ArrowUpRight size={20} />
                </Link>

                <a
                  href="https://wa.me/221773679985"
                  target="_blank"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-(--border) px-8 py-4 font-semibold hover:bg-(--card)/30 transition-colors"
                >
                  <MessageCircle size={20} className="text-(--secondary)" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SIMILAR TRAININGS ===================== */}
      <SimilarTrainings
        currentSlug={slug}
        trainings={allTrainings}
      />
    </main>
  );
}