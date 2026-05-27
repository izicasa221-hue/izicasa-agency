import Link from "next/link";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import {
  ArrowUpRight,
  MessageCircle,
  Check,
  Package,
} from "lucide-react";

import { getPackageBySlug } from "@/services/get-package-by-slug";
import { getPackages } from "@/services/get-packages";
import { mapPackage } from "@/mappers/package-mapper";

import Container from "@/components/layout/container";
import PackageCard from "@/components/packages/package-card";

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
    const rawPkg = await getPackageBySlug(slug);

    if (!rawPkg) return {};

    const pkg = mapPackage(rawPkg);

    return {
      title: `${pkg.title} | Pack Izicasa`,
      description:
        pkg.shortDescription ||
        `D&eacute;couvrez le pack ${pkg.title} — ${pkg.price} — ${pkg.period}. Solutions digitales premium par Izicasa S&eacute;n&eacute;gal.`,
      openGraph: {
        title: `${pkg.title} | Pack Izicasa`,
        description:
          pkg.shortDescription ||
          `D&eacute;couvrez le pack ${pkg.title}. Solutions digitales premium par Izicasa S&eacute;n&eacute;gal.`,
      },
    };
  } catch (error) {
    console.error("Failed to fetch package for metadata:", error);
    return {};
  }
}

export default async function PackageDetailPage({
  params,
}: Props) {
  const { slug } = await params;

  let pkg: ReturnType<typeof mapPackage> | null = null;
  let allPackages: ReturnType<typeof mapPackage>[] = [];

  try {
    const rawPkg = await getPackageBySlug(slug);

    if (!rawPkg) {
      notFound();
    }

    pkg = mapPackage(rawPkg);
  } catch (error) {
    console.error("Failed to fetch package:", error);
    notFound();
  }

  // Fetch all packages for the "similar" section
  try {
    const rawAll = await getPackages();
    allPackages = rawAll.map(mapPackage);
  } catch (error) {
    console.error("Failed to fetch all packages:", error);
  }

  const similarPackages = allPackages
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <main className="relative overflow-hidden">
      {/* ===================== HERO ===================== */}
      <section className="relative min-h-144 flex items-end section-padding">
        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--secondary)/10 blur-3xl" />
        </div>

        <Container>
          <div className="max-w-4xl">
            {/* BADGE */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-8">
              <Package size={16} className="text-(--secondary)" />
              <span className="text-sm font-medium text-(--primary)">
                Pack Digital
              </span>
            </div>

            {/* TITLE */}
            <h1 className="text-5xl md:text-7xl font-black leading-[0.95] text-(--foreground)">
              {pkg.title}
            </h1>

            {/* PRICE — huge */}
            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-6xl md:text-7xl font-black text-(--foreground) tracking-tight">
                {pkg.price}
              </span>
              {pkg.period && (
                <span className="text-2xl text-(--foreground)/50 font-medium">
                  / {pkg.period}
                </span>
              )}
            </div>

            {/* SHORT DESCRIPTION */}
            {pkg.shortDescription && (
              <p className="max-w-3xl mt-8 text-xl text-(--foreground)/70 leading-relaxed">
                {pkg.shortDescription}
              </p>
            )}

            {/* HERO CTAs */}
            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                href="/devis"
                className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
              >
                Demander un devis
                <ArrowUpRight size={20} />
              </Link>

              <a
                href="https://wa.me/221770000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-(--border) px-8 py-4 font-semibold hover:bg-(--card)/30 transition-colors"
              >
                <MessageCircle size={20} className="text-(--secondary)" />
                Discuter sur WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ===================== DETAILS ===================== */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-24">
            {/* ——— LEFT: Description ——— */}
            <div>
              <h2 className="text-4xl font-black text-(--foreground)">
                Description du pack
              </h2>

              {pkg.shortDescription ? (
                <p className="mt-8 text-lg leading-relaxed text-(--foreground)/70">
                  {pkg.shortDescription}
                </p>
              ) : (
                <p className="mt-8 text-lg text-(--foreground)/50">
                  Aucune description disponible.
                </p>
              )}

              {/* FEATURES */}
              {pkg.features && pkg.features.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-(--foreground) mb-6">
                    Fonctionnalit&eacute;s incluses
                  </h3>

                  <div className="space-y-4">
                    {pkg.features.map((feature: string) => (
                      <div
                        key={feature}
                        className="flex items-start gap-4"
                      >
                        <div className="w-10 h-10 rounded-full bg-(--primary)/10 text-(--primary) flex items-center justify-center shrink-0">
                          <Check size={18} />
                        </div>
                        <p className="text-lg text-(--foreground)/70 leading-relaxed">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ——— RIGHT: Meta sidebar ——— */}
            <div className="space-y-10">
              {/* PERIOD */}
              {pkg.period && (
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-(--foreground)/40 mb-3">
                    P&eacute;riode
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-(--primary)/10 border border-(--primary)/20 text-(--foreground) font-semibold">
                    <Package size={18} className="text-(--primary)" />
                    {pkg.period}
                  </div>
                </div>
              )}

              {/* PRICE */}
              {pkg.price && (
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-(--foreground)/40 mb-3">
                    Prix
                  </p>
                  <div className="text-4xl font-black text-(--foreground)">
                    {pkg.price}
                    {pkg.period && (
                      <span className="text-lg text-(--foreground)/50 font-medium">
                        /{pkg.period}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* SIDEBAR CTA */}
              <div className="pt-6 border-t border-(--border)/30 space-y-4">
                <p className="text-sm text-(--foreground)/50 leading-relaxed">
                  Int&eacute;ress&eacute; par ce pack ? Contactez-nous pour
                  plus d{'\''}informations ou pour le personnaliser selon
                  vos besoins.
                </p>

                <Link
                  href="/devis"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-[1.02] transition-transform"
                >
                  Demander un devis
                  <ArrowUpRight size={20} />
                </Link>

                <a
                  href="https://wa.me/221770000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-(--border) px-8 py-4 font-semibold hover:bg-(--card)/30 transition-colors"
                >
                  <MessageCircle size={20} className="text-(--secondary)" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===================== SIMILAR PACKAGES ===================== */}
      {similarPackages.length > 0 && (
        <section className="section-padding relative overflow-hidden">
          {/* BACKGROUND */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--secondary)/10 blur-3xl" />
          </div>

          <Container>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)">
                Autres packs
                <span className="gradient-text block">
                  qui pourraient vous int&eacute;resser
                </span>
              </h2>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {similarPackages.map((similarPkg, index) => (
                <PackageCard
                  key={similarPkg.id}
                  pkg={similarPkg}
                  index={index}
                />
              ))}
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}