"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Package } from "lucide-react";
import Link from "next/link";

import Container from "@/components/layout/container";
import PackageCard from "@/components/packages/package-card";

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  packages: any[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function PackagesClient({ packages }: Props) {
  // Separate featured packages from the rest
  const featured = packages.filter((p) => p.featured);
  const nonFeatured = packages.filter((p) => !p.featured);
  const ordered = [...featured, ...nonFeatured];

  return (
    <main className="relative overflow-hidden">
      {/* ===================== HERO ===================== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-175 h-175 rounded-full bg-(--secondary)/10 blur-3xl" />
        </div>

        <Container>
          <div className="max-w-4xl mx-auto text-center">
            {/* BADGE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-8"
            >
              <Package size={16} className="text-(--secondary)" />
              <span className="text-sm font-medium text-(--primary)">
                Nos Packs Digitaux
              </span>
            </motion.div>

            {/* TITLE */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-5xl md:text-7xl font-black leading-[0.95] text-(--foreground)"
            >
              Des solutions clés en main
              <span className="gradient-text block">
                pour votre présence digitale
              </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-10 text-xl leading-relaxed text-(--foreground)/70 max-w-3xl mx-auto"
            >
              Izicasa vous propose des packs digitaux, soigneusement
              con&ccedil;us pour vous offrir tout ce dont vous avez besoin pour
              r&eacute;ussir en ligne. Du branding &agrave; la cr&eacute;ation web, chaque pack
              est une solution compl&egrave;te et pr&ecirc;te &agrave; l{'\''}emploi.
            </motion.p>

            {/* HERO CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-5 mt-12"
            >
              <Link
                href="#packs"
                className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
              >
                D&eacute;couvrir nos packs
                <ArrowUpRight size={20} />
              </Link>

              <Link
                href="/devis"
                className="inline-flex items-center gap-3 rounded-full border border-(--border) px-8 py-4 font-semibold"
              >
                Demander un devis
              </Link>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ===================== PACKS GRID ===================== */}
      <section id="packs" className="section-padding relative overflow-hidden">
        {/* BACKGROUND */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--secondary)/10 blur-3xl" />
        </div>

        <Container>
          {/* SECTION HEADER */}
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-(--secondary)" />
              <span className="text-sm font-medium text-(--primary)">
                Packs Entreprise, Premium, Standard, A bon Plan et Basique
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)"
            >
              Choisissez le pack qui
              <span className="gradient-text block">
                correspond &agrave; vos besoins
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 text-lg text-(--foreground)/70 leading-relaxed"
            >
              Des solutions compl&egrave;tes et pr&ecirc;tes &agrave; l{'\''}emploi pour lancer
              votre projet digital en toute s&eacute;r&eacute;nit&eacute;.
            </motion.p>
          </div>

          {/* GRID */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {ordered.length > 0 ? (
              ordered.map((pkg, index) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  index={index}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <p className="text-xl text-(--foreground)/50">
                  Aucun pack disponible pour le moment.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-(--primary) font-semibold underline hover:no-underline"
                >
                  Contactez-nous pour une solution sur mesure
                </Link>
              </div>
            )}
          </motion.div>

          {/* BOTTOM CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-24 text-center"
          >
            <div className="relative inline-block rounded-[3rem] border border-(--border)/10 bg-(--card)/10 backdrop-blur-2xl p-12 md:p-16 shadow-2xl shadow-black/10 max-w-3xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-black text-(--foreground)">
                Vous ne trouvez pas le pack
                <span className="gradient-text block">
                  qu{'\''}il vous faut ?
                </span>
              </h3>

              <p className="mt-6 text-lg text-(--foreground)/70 leading-relaxed max-w-xl mx-auto">
                Nous concevons des solutions sur mesure adapt&eacute;es &agrave; vos
                objectifs et &agrave; votre budget. Contactez-nous pour un devis
                personnalis&eacute;.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link
                  href="/devis"
                  className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
                >
                  Demander un devis
                  <ArrowUpRight size={20} />
                </Link>

                <a
                  href="https://wa.me/221773679985"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-(--border) px-8 py-4 font-semibold hover:bg-(--card)/30 transition-colors"
                >
                  <Package size={18} className="text-(--secondary)" />
                  Discuter sur WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}