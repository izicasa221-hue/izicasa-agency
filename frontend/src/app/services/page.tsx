import Image from "next/image";

import Link from "next/link";

import {
  ArrowUpRight,
  Check,
} from "lucide-react";

import Process from "@/components/sections/process";

import Stats from "@/components/sections/stats";

import CTA from "@/components/sections/cta";

import {
  getServices,
} from "@/services/get-services";

import {
  mapService,
  type MappedService,
} from "@/mappers/service-mapper";

import {
  getStatistics,
} from "@/services/get-statistics";

import {
  mapStatistic,
} from "@/mappers/statistic-mapper";

import type {
  Statistic,
} from "@/types/statistic";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  let services: MappedService[] = [];
  let statistics: Statistic[] = [];

  try {
    const servicesData =
      await getServices();

    services =
      servicesData.map(
        mapService
      );
  } catch (error) {
    console.error(
      "Failed to fetch services:",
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

  return (
    <main className="relative overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* BG */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />

          <div className="absolute bottom-0 right-0 w-175 h-175 rounded-full bg-(--secondary)/10 blur-3xl" />
        </div>

        <div className="container-custom text-center max-w-6xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-8">
            <div className="w-2 h-2 rounded-full bg-(--secondary)" />

            <span className="text-sm font-medium text-(--primary)">
              Nos services
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] text-(--foreground)">
            Des solutions digitales
            <span className="gradient-text block">
              pensées pour performer
            </span>
          </h1>

          <p className="mt-10 text-xl leading-relaxed text-(--foreground)/70 max-w-4xl mx-auto">
            Izicasa accompagne les marques,
            entreprises et entrepreneurs dans
            leur croissance digitale grâce à des
            expériences premium, modernes et performantes.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-12">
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
      </section>

      {/* SERVICES */}
      <section className="section-padding">
        <div className="container-custom space-y-40">
          {services.map(
            (
              service,
              index
            ) => (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${
                  index % 2 !== 0
                    ? "lg:[&>*:first-child]:order-2"
                    : ""
                }`}
              >
                {/* IMAGE */}
                <div className="relative">
                  <div className="relative aspect-4/3 overflow-hidden rounded-[3rem] border border-(--border)">
                    {service.image ? (
                      <Image
                        src={
                          service.image
                        }
                        alt={
                          service.title
                        }
                        fill
                        sizes="50vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-linear-to-br from-(--primary)/20 to-(--secondary)/20" />
                    )}
                  </div>
                </div>

                {/* CONTENT */}
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--primary)/10 border border-(--primary)/10 mb-6">
                    <span className="text-sm font-medium text-(--primary)">
                      Expertise
                    </span>
                  </div>

                  <h2 className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)">
                    {service.title}
                  </h2>

                  <p className="mt-8 text-xl leading-relaxed text-(--foreground)/70">
                    {
                      service.description
                    }
                  </p>

                  {/* BENEFITS */}
                  <div className="mt-10 space-y-5">
                    {[
                      "Approche stratégique premium",
                      "Solutions modernes & performantes",
                      "Optimisation conversion & SEO",
                    ].map(
                      (
                        item
                      ) => (
                        <div
                          key={item}
                          className="flex items-center gap-4"
                        >
                          <div className="w-10 h-10 rounded-full bg-(--primary)/10 text-(--primary) flex items-center justify-center">
                            <Check size={18} />
                          </div>

                          <p className="text-lg">
                            {item}
                          </p>
                        </div>
                      )
                    )}
                  </div>

                  {/* CTA */}
                  <div className="mt-12">
                    <Link
                      href="/devis"
                      className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-7 py-4 font-semibold hover:scale-105 transition-transform"
                    >
                      Démarrer un projet

                      <ArrowUpRight
                        size={20}
                      />
                    </Link>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* PROCESS */}
      <Process />

      {/* STATS */}
      <Stats statistics={statistics} />

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-custom max-w-5xl">
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-black">
              Questions fréquentes
            </h2>
          </div>

          <div className="mt-20 space-y-6">
            {[
              {
                q: "Combien coûte un projet digital ?",

                a: "Le coût dépend des besoins, fonctionnalités et objectifs du projet.",
              },

              {
                q: "Travaillez-vous à distance ?",

                a: "Oui, nous accompagnons des clients au Sénégal et à l’international.",
              },

              {
                q: "Quels délais pour un projet ?",

                a: "Les délais varient selon la complexité et les objectifs du projet.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-4xl border border-(--border) bg-(--card) p-8"
              >
                <h3 className="text-2xl font-bold">
                  {faq.q}
                </h3>

                <p className="mt-5 text-lg text-(--foreground)/70 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </main>
  );
}