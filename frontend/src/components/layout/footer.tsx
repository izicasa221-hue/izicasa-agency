"use client";

import Link from "next/link";

import { motion } from "framer-motion";

import { useState } from "react";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "sonner";

import {
  subscribeNewsletter,
} from "@/services/subscribe-newsletter";

import {
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import Container from "./container";

const quickLinks = [
  {
    label: "Accueil",
    href: "/",
  },

  {
    label: "Services",
    href: "/services",
  },

  {
    label: "Réalisations",
    href: "/portfolio",
  },

  {
    label: "Blog",
    href: "/blog",
  },

  {
    label: "À propos",
    href: "/about",
  },

  {
    label: "Devis",
    href: "/devis",
  },

  {
    label: "Contact",
    href: "/contact",
  },
];

const newsletterSchema =
  z.object({
    email: z
      .email(
        "Email invalide"
      ),
  });

type NewsletterValues =
  z.infer<
    typeof newsletterSchema
  >;

const services = [
  "Branding",
  "Marketing Digital",
  "Création Web",
  "Community Management",
  "Production Multimédia",
];

const socials = [
  {
    icon: FaFacebookF,
    href: "#",
  },

  {
    icon: FaInstagram,
    href: "#",
  },

  {
    icon: FaLinkedinIn,
    href: "#",
  },
];

export default function Footer() {
  const [
      isLoading,
      setIsLoading,
    ] = useState(false);

    const {
      register,
      handleSubmit,
      reset,

      formState: { errors },
    } = useForm<NewsletterValues>({
      resolver:
        zodResolver(
          newsletterSchema
        ),
    });
    async function onSubmit(
  values: NewsletterValues
) {
  try {
    setIsLoading(true);

    await subscribeNewsletter(
      values
    );

    toast.success(
      "Inscription réussie 🎉"
    );

    reset();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
  toast.error(
    error.message
  );
} finally {
    setIsLoading(false);
  }
}
  return (
    <footer className="relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        {/* MAIN BG */}
        <div className="absolute inset-0 bg-linear-to-br from-(--primary) via-[#0b5a53] to-(--primary-dark) dark:from-[#0a1e1c] dark:via-[#0b2b26] dark:to-[#051411]" />

        {/* BLOBS */}
        <div className="absolute top-0 left-0 w-125 h-125 rounded-full bg-(--secondary)/10 blur-3xl dark:bg-(--secondary)/5" />

        <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-white/5 blur-3xl dark:bg-white/2" />

        {/* GRID */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[70px_70px] dark:bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)]" />
      </div>

      <Container>
        <div className="py-24">
          {/* TOP GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12">
            {/* BRAND */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
              }}
            >
              {/* LOGO */}
              <div className="leading-none">
                <h2 className="text-4xl font-black text-white">
                  IZI
                </h2>

                <h2 className="text-4xl font-black text-(--secondary)">
                  CASA
                </h2>
              </div>

              {/* DESCRIPTION */}
              <p className="mt-8 text-white/70 leading-relaxed">
                Agence de communication digitale
                et multimédia spécialisée dans
                les expériences digitales modernes
                et la croissance des marques.
              </p>

              {/* SOCIALS */}
              <div className="flex items-center gap-4 mt-8">
                {socials.map((social, index) => {
                  const Icon = social.icon;

                  return (
                    <Link
                      key={index}
                      href={social.href}
                      className="group w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition-all duration-300 hover:bg-(--secondary) hover:text-(--primary)"
                    >
                      <Icon size={20} />
                    </Link>
                  );
                })}
              </div>
            </motion.div>

            {/* QUICK LINKS */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
            >
              <h3 className="text-2xl font-bold text-white">
                Navigation
              </h3>

              <ul className="mt-8 space-y-5">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/70 transition-colors duration-300 hover:text-(--secondary)"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* SERVICES */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
            >
              <h3 className="text-2xl font-bold text-white">
                Services
              </h3>

              <ul className="mt-8 space-y-5">
                {services.map((service) => (
                  <li
                    key={service}
                    className="text-white/70"
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CONTACT */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.3,
              }}
            >
              <h3 className="text-2xl font-bold text-white">
                Newsletter
              </h3>

              {/* TEXT */}
              <p className="mt-8 text-white/70 leading-relaxed">
                Recevez nos conseils, tendances
                digitales et nouveautés.
              </p>

              {/* NEWSLETTER */}
              <form
                onSubmit={handleSubmit(
                  onSubmit
                )}
                className="mt-8"
              >
                <div className="flex items-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 overflow-hidden">
                  <input
                    type="email"
                    placeholder="Votre email"
                    {...register("email")}
                    className="flex-1 bg-transparent px-5 py-4 text-white placeholder:text-white/40 outline-none"
                  />

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-16 h-16 flex items-center justify-center bg-(--secondary) text-(--primary-dark)"
                  >
                    <Send size={20} />
                  </button>
                </div>

                {errors.email && (
                  <p className="mt-3 text-sm text-red-300">
                    {
                      errors.email
                        .message
                    }
                  </p>
                )}
              </form>

              {/* CONTACT INFOS */}
              <div className="mt-8 space-y-5">
                <div className="flex items-center gap-4 text-white/70">
                  <Phone
                    size={18}
                    className="text-(--secondary)"
                  />

                  <span>+221 (33 990 27 66 / 77 367 99 85)</span>
                </div>

                <div className="flex items-center gap-4 text-white/70">
                  <Mail
                    size={18}
                    className="text-(--secondary)"
                  />

                  <span>izicasa221@gmail.com</span>
                </div>

                <div className="flex items-center gap-4 text-white/70">
                  <MapPin
                    size={18}
                    className="text-(--secondary)"
                  />

                  <span>Ziguinchor, Sénégal</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* BOTTOM */}
          <motion.div
            initial={{
              opacity: 0,
            }}
            whileInView={{
              opacity: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            {/* COPYRIGHT */}
            <p className="text-white/50 text-sm text-center md:text-left">
              © 2026 Izicasa Sénégal — Tous droits réservés.
            </p>

            {/* LINKS */}
            <div className="flex items-center gap-6 text-sm text-white/50">
              <Link
                href="#"
                className="hover:text-(--secondary) transition-colors duration-300"
              >
                Politique de confidentialité
              </Link>

              <Link
                href="#"
                className="hover:text-(--secondary) transition-colors duration-300"
              >
                Mentions légales
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </footer>
  );
}