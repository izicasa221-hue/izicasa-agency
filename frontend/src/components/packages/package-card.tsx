"use client";

import Link from "next/link";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Star,
  Check,
} from "lucide-react";

import type { Package } from "@/types/package";

interface Props {
  pkg: Package;
  index: number;
}

export default function PackageCard({ pkg, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{
        y: -12,
        scale: 1.02,
        rotateY: 3,
        transition: { duration: 0.4 },
      }}
      className="group relative bg-(--card)/50 backdrop-blur-2xl border border-(--border)/40 rounded-4xl overflow-hidden shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-(--primary)/10 transition-all duration-500"
    >
      {/* HOVER GLOW BACKGROUND */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br from-(--primary)/5 to-(--secondary)/10 pointer-events-none" />

      {/* POPULAIRE BADGE */}
      {pkg.featured && (
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-(--secondary)/20 backdrop-blur-md border border-(--secondary)/40 text-(--secondary)">
            <Star size={14} className="fill-(--secondary)" />
            Populaire
          </span>
        </div>
      )}

      {/* PERIOD BADGE — top left */}
      <div className="absolute top-4 left-4 z-10">
        {pkg.period && (
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/20 text-(--foreground)/70">
            {pkg.period}
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="relative z-10 p-8 md:p-10 flex flex-col h-full">
        {/* SHORT DESCRIPTION */}
        {pkg.shortDescription && (
          <p className="text-(--foreground)/60 text-sm font-medium mb-2">
            {pkg.shortDescription}
          </p>
        )}

        {/* TITLE */}
        <h3 className="text-2xl md:text-3xl font-bold text-(--foreground) leading-tight group-hover:gradient-text transition-all duration-300">
          {pkg.title}
        </h3>

        {/* PRICE — huge */}
        <div className="mt-6 flex items-baseline gap-2">
          <span className="text-5xl md:text-6xl font-black text-(--foreground) tracking-tight">
            {pkg.price}
          </span>
          {pkg.period && (
            <span className="text-lg text-(--foreground)/50 font-medium">
              / {pkg.period}
            </span>
          )}
        </div>

        {/* FEATURES */}
        {pkg.features && pkg.features.length > 0 && (
          <div className="mt-8 space-y-3 flex-1">
            {pkg.features.slice(0, 5).map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-(--primary)/10 text-(--primary) flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={14} />
                </div>
                <span className="text-(--foreground)/70 text-sm leading-relaxed">
                  {feature}
                </span>
              </div>
            ))}
            {pkg.features.length > 5 && (
              <p className="text-xs text-(--foreground)/40 pl-9">
                +{pkg.features.length - 5} fonctionnalités
              </p>
            )}
          </div>
        )}

        {/* CTAs */}
        <div className="mt-10 space-y-3">
          <Link
            href={`/packages/${pkg.slug}`}
            className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-6 py-3.5 font-semibold text-sm hover:scale-105 transition-transform duration-300"
          >
            Voir le pack
            <ArrowUpRight size={18} />
          </Link>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/devis"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-(--border) px-4 py-3 font-semibold text-xs text-(--foreground)/70 hover:bg-(--card)/30 hover:text-(--foreground) transition-all"
            >
              Demander un devis
            </Link>

            <a
              href="https://wa.me/221770000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-(--secondary)/30 bg-(--secondary)/10 px-4 py-3 font-semibold text-xs text-(--secondary) hover:bg-(--secondary)/20 transition-all"
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM LINE */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-(--primary) to-(--secondary) group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
}