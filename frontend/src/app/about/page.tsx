import Image from "next/image";

import Link from "next/link";

import { Metadata } from "next";

import {
  ArrowUpRight,
  Check,
} from "lucide-react";

// import {
//   getAbout,
// } from "@/services/get-about";

import {
  getValues,
} from "@/services/get-values";

import {
  getTimelineEvents,
} from "@/services/get-timeline-events";

import {
  getStatistics,
} from "@/services/get-statistics";

import {
  getPartners,
} from "@/services/get-partners";

import {
  getTeamMembers,
} from "@/services/get-team-members";

/* import {
  mapAbout,
} from "@/mappers/about-mapper"; */

import {
  mapValue,
} from "@/mappers/value-mapper";

import {
  mapTimelineEvent,
} from "@/mappers/timeline-event-mapper";

import {
  mapStatistic,
} from "@/mappers/statistic-mapper";

import {
  mapPartner,
} from "@/mappers/partner-mapper";

import {
  mapTeamMember,
} from "@/mappers/team-member-mapper";

import type {
  Statistic,
} from "@/types/statistic";

import type {
  Value,
} from "@/types/value";

import type {
  TimelineEvent,
} from "@/types/timeline-event";

import type {
  Partner,
} from "@/types/partner";

import type {
  AboutPage,
} from "@/types/about";
import Reveal from "@/components/animations/reveal";

export const metadata: Metadata = {
  title:
    "À propos | Izicasa Sénégal",

  description:
    "Découvrez Izicasa Sénégal, agence digitale premium spécialisée en branding, développement web et marketing digital.",
};

interface MappedTeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  linkedin: string | null;
  facebook: string | null;
  photo: string | null;
}

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  let values: Value[] = [];
  let timeline: TimelineEvent[] = [];
  let statistics: Statistic[] = [];
  let partners: Partner[] = [];
  let team: MappedTeamMember[] = [];

  try {
    const valuesData =
      await getValues();

    values =
      valuesData.map(
        mapValue
      );
  } catch (error) {
    console.error(
      "Failed to fetch values:",
      error
    );
  }

  try {
    const timelineData =
      await getTimelineEvents();

    timeline =
      timelineData.map(
        mapTimelineEvent
      );
  } catch (error) {
    console.error(
      "Failed to fetch timeline events:",
      error
    );
  }

  try {
    const statisticsData =
      await getStatistics();

    statistics =
      statisticsData.map(
        mapStatistic
      );
  } catch (error) {
    console.error(
      "Failed to fetch statistics:",
      error
    );
  }

  try {
    const partnersData =
      await getPartners();

    partners =
      partnersData.map(
        mapPartner
      );
  } catch (error) {
    console.error(
      "Failed to fetch partners:",
      error
    );
  }

  try {
    const teamData =
      await getTeamMembers();

    team =
      teamData.map(
        mapTeamMember
      );
  } catch (error) {
    console.error(
      "Failed to fetch team members:",
      error
    );
  }

  return (
    <main className="relative overflow-hidden">
      {/* HERO */}
      <Reveal>
        <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* BG */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />

          <div className="absolute bottom-0 right-0 w-175 h-175 rounded-full bg-(--secondary)/10 blur-3xl" />
        </div>

        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-8">
              <div className="w-2 h-2 rounded-full bg-(--secondary)" />

              <span className="text-sm font-medium text-(--primary)">
                À propos d’Izicasa
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[0.95] text-(--foreground)">
              Créée en 2022 à Ziguinchor,
              <span className="gradient-text block">
                la 1ʳᵉ agence digitale
              </span>
              de Casamance.
            </h1>

            <p className="mt-10 text-xl leading-relaxed text-(--foreground)/70">
              IziCasa Sénégal est une agence de communication digitale et multimédia spécialisée dans l&rsquo;accompagnement des organisations vers une présence numérique moderne, cohérente et performante. Avec plus de <strong>150 projets</strong> réalisés et <strong>5 ans d&rsquo;expertise cumulée</strong>, nous sommes le partenaire de confiance des entreprises, institutions et ONG pour une communication et gestion numériques impactantes et efficaces.
            </p>

            <div className="flex flex-wrap gap-5 mt-12">
              <Link
                href="/devis"
                className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
              >
                Parler de votre projet

                <ArrowUpRight size={20} />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-3 rounded-full border border-(--border) px-8 py-4 font-semibold"
              >
                Voir nos réalisations
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">
          <div className="relative aspect-4/5 overflow-hidden rounded-[3rem] flex items-center justify-center bg-(--primary)/5">
              <Image
                src="/logo_izi.png"
                alt="Izicasa"
                width={260}
                height={260}
                priority
              />
            </div>

            {/* FLOATING CARD */}
            <div className="absolute -bottom-10 -left-10 rounded-4xl border border-white/10 bg-white/70 dark:bg-black/50 backdrop-blur-2xl p-8 shadow-2xl">
              <p className="text-5xl font-black text-(--primary)">
                +150
              </p>

              <p className="mt-2 text-(--foreground)/70">
                projets accompagnés
              </p>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* STORY */}
      <Reveal>
        {/* STORY */}
      <section className="section-padding">
        <div className="container-custom max-w-5xl">
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-black leading-tight">
              L&rsquo;image est un
              <span className="gradient-text block">
                Capital
              </span>
            </h2>

            <p className="mt-10 text-xl leading-relaxed text-(--foreground)/70">
              Notre mission est d&rsquo;aider les entreprises à communiquer efficacement avec leur public cible en ligne, en utilisant des stratégies de communication digitale innovantes et adaptées. Nous proposons des solutions créatives, impactantes et adaptées au contexte de chaque client, afin de renforcer leur visibilité et leur influence.
            </p>

            <p className="mt-8 text-xl leading-relaxed text-(--foreground)/70">
              L&rsquo;approche pédagogique de nos formations est majoritairement pratique et limitée à <strong>2 mois</strong>, afin de favoriser une insertion rapide sur le marché du travail ou le lancement d&rsquo;activités entrepreneuriales.
            </p>
          </div>
        </div>
      </section>
      </Reveal>

      {/* STATS */}
      <Reveal>
        <section className="pb-32">
        <div className="container-custom">
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-8">
            {statistics.map(
              (stat: Statistic) => (
                <div
                  key={stat.id}
                  className="rounded-4xl border border-(--border) bg-(--card)/70 backdrop-blur-xl p-10 text-center"
                >
                  <p className="text-5xl md:text-6xl font-black gradient-text">
                    {stat.value}
                  </p>

                  <p className="mt-4 text-(--foreground)/70">
                    {stat.label}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
      </Reveal>
      

      {/* VALUES */}
      <Reveal>
        <section className="pb-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {values.map(
              (value: Value) => (
                <div
                  key={value.id}
                  className="rounded-4xl border border-(--border) bg-(--card) p-8 backdrop-blur-xl"
                >
                  <div className="w-14 h-14 rounded-2xl bg-(--primary)/10 flex items-center justify-center text-(--primary)">
                    <Check />
                  </div>

                  <h3 className="mt-8 text-2xl font-bold">
                    {value.title}
                  </h3>

                  <p className="mt-5 text-(--foreground)/70 leading-relaxed">
                    {
                      value.description
                    }
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
      </Reveal>

      {/* TIMELINE */}
      <Reveal>
        <section className="pb-32">
        <div className="container-custom max-w-5xl">
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-black">
              Notre évolution
            </h2>
          </div>

          <div className="mt-24 space-y-12">
            {timeline.map(
              (item: TimelineEvent) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[120px_1fr] gap-10 items-start"
                >
                  <div className="text-3xl font-black text-(--primary)">
                    {item.year}
                  </div>

                  <div className="rounded-4xl border border-(--border) bg-(--card) p-8">
                    <h3 className="text-2xl font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-5 text-(--foreground)/70 leading-relaxed">
                      {
                        item.description
                      }
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>
      </Reveal>
      

      {/* TEAM */}
      <Reveal>
        <section className="pb-32">
        <div className="container-custom">
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-black">
              Une équipe passionnée
            </h2>

            <p className="mt-6 max-w-3xl mx-auto text-xl text-(--foreground)/70">
              Des créatifs, développeurs et stratèges
              réunis autour d&rsquo;une même vision :
              créer des expériences digitales premium.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {team.map(
              (member: MappedTeamMember) => (
                <div
                  key={member.id}
                  className="group rounded-[2.5rem] overflow-hidden border border-(--border) bg-(--card)"
                >
                  {/* IMAGE */}
                  <div className="relative h-110 overflow-hidden">
                    <Image
                      src={
                        member.photo ||
                        "/images/team/team-1.jpg"
                      }
                      alt={
                        member.name
                      }
                      fill
                      sizes="33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold">
                      {
                        member.name
                      }
                    </h3>

                    <p className="mt-3 text-(--foreground)/60">
                      {
                        member.role
                      }
                    </p>

                    <p className="mt-5 text-(--foreground)/70 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>
      </Reveal>
      
      {/* PARTNERS */}
      <Reveal>
        <section className="pb-32">
        <div className="container-custom">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-(--foreground)/40">
              Ils nous font confiance
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-10 items-center opacity-70">
            {partners.map(
              (partner: Partner) => (
                <a
                  key={partner.id}
                  href={
                    partner.website ||
                    "#"
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-center rounded-3xl border border-(--border) bg-(--card)/50 backdrop-blur-xl p-6 hover:border-(--primary)/30 transition-all"
                >
                  {partner.logo ? (
                    <div className="relative w-full h-16">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        fill
                        sizes="150px"
                        className="object-contain grayscale group-hover:grayscale-0 transition-all"
                      />
                    </div>
                  ) : (
                    <div className="text-xl font-black text-center">
                      {partner.name}
                    </div>
                  )}
                  
                </a>
              )
            )}
          </div>
        </div>
      </section>
      </Reveal>
      

      {/* CTA */}
      <Reveal>
        <section className="pb-32">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-[3rem] bg-linear-to-br from-(--primary) to-(--primary-dark) dark:from-[#0a1e1c] dark:to-[#051411] p-16 md:p-24 text-center">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-125 h-125 rounded-full bg-white/20 blur-3xl" />

              <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--secondary)/30 blur-3xl" />
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black leading-tight text-white">
                Proposons des solutions
                <span className="block text-(--secondary)">
                  innovantes et adaptées
                </span>
              </h2>

              <p className="mt-8 max-w-3xl mx-auto text-xl text-white/70 leading-relaxed">
                Notre vision est d&rsquo;aider les entreprises à se connecter avec leur public cible et à atteindre leurs objectifs de présence en ligne, grâce à des stratégies digitales innovantes pensées pour l&rsquo;ère du numérique.
              </p>

              <Link
                href="/devis"
                className="inline-flex items-center gap-3 mt-12 rounded-full bg-white text-(--primary-dark) px-10 py-5 font-semibold text-lg hover:scale-105 transition-transform"
              >
                Démarrer un projet

                <ArrowUpRight size={22} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      </Reveal>
      
    </main>
  );
}