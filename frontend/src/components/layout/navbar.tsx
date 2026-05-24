"use client";


import Image from "next/image";
import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

import {
  usePathname,
} from "next/navigation";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import ThemeToggle from "../shared/theme-toggle";

import Container from "./container";

import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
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
    label: "À propos",
    href: "/about",
  },

  {
    label: "Blog",
    href: "/blog",
  },

  {
    label: "Contact",
    href: "/contact",
  },
];

/* const servicesMegaMenu = [
  {
    title:
      "Création Web",

    description:
      "Sites premium & expériences digitales",

    href: "/services",
  },

  {
    title:
      "Marketing Digital",

    description:
      "Stratégies de croissance modernes",

    href: "/services",
  },

  {
    title:
      "Branding",

    description:
      "Identités visuelles mémorables",

    href: "/services",
  },

  {
    title:
      "Production Multimédia",

    description:
      "Création de contenus premium",

    href: "/services",
  },
];
 */
export default function Navbar() {
  const pathname =
    usePathname();

  const [isScrolled, setIsScrolled] =
    useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(
        window.scrollY > 20
      );
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
    <>
      {/* HEADER */}
      <motion.header
        initial={{
          y: -80,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
        }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/70 dark:bg-black/40 backdrop-blur-2xl border-b border-white/10 shadow-xl shadow-black/5"
            : "bg-transparent"
        }`}
      >
        {/* SCROLL PROGRESS */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-linear-to-r from-(--primary) to-(--secondary)"
          animate={{
            width: isScrolled
              ? "100%"
              : "0%",
          }}
          transition={{
            duration: 0.4,
          }}
        />

        <Container className="flex items-center justify-between h-22">
          {/* LOGO */}
          <Link
            href="/"
            className="relative z-50 flex items-center"
          >
            {/* OPTION IMAGE LOGO */}
            <Image
              src="/logo.png"
              alt="Izicasa"
              width={80}
              height={30}
              priority
            />

            {/* TEXT LOGO */}
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-black tracking-tight text-(--primary)">
                IZI
              </span>

              <span className="text-2xl font-black tracking-tight text-(--secondary)">
                CASA
              </span>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map(
              (link) => {
                const isActive =
                  pathname ===
                  link.href;

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "text-(--primary)"
                        : "text-(--foreground)/70 hover:text-(--primary)"
                    }`}
                  >
                    {/* ACTIVE BG */}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active"
                        className="absolute inset-0 rounded-full bg-(--primary)/10 border border-(--primary)/10"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}

                    <span className="relative z-10">
                      {link.label}
                    </span>
                  </Link>
                );
              }
            )}

            
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">
            {/* THEME */}
            <ThemeToggle />

            {/* CTA */}
            <Link
              href="/devis"
              className="hidden md:flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-7 py-3.5 text-sm font-semibold hover:scale-105 transition-all duration-300 shadow-xl shadow-(--primary)/20"
            >
              Demander un devis

              <ArrowUpRight
                size={18}
              />
            </Link>

            {/* MOBILE BUTTON */}
            <button
              onClick={() =>
                setMobileMenuOpen(
                  !mobileMenuOpen
                )
              }
              className="lg:hidden relative z-50 w-12 h-12 rounded-full bg-white dark:bg-black border border-(--border) shadow-lg flex items-center justify-center"
            >
              {mobileMenuOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}
            </button>
          </div>
        </Container>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              x: "100%",
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: "100%",
            }}
            transition={{
              duration: 0.45,
            }}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-3xl"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map(
                (
                  link,
                  index
                ) => (
                  <motion.div
                    key={
                      link.label
                    }
                    initial={{
                      opacity: 0,
                      y: 30,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay:
                        index *
                        0.08,
                    }}
                  >
                    <Link
                      href={
                        link.href
                      }
                      onClick={() =>
                        setMobileMenuOpen(
                          false
                        )
                      }
                      className="text-4xl font-black text-white hover:text-(--secondary) transition-colors"
                    >
                      {
                        link.label
                      }
                    </Link>
                  </motion.div>
                )
              )}

              {/* MOBILE CTA */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.5,
                }}
              >
                <Link
                  href="/contact"
                  onClick={() =>
                    setMobileMenuOpen(
                      false
                    )
                  }
                  className="inline-flex items-center gap-3 mt-6 rounded-full bg-(--secondary) text-(--primary-dark) px-8 py-4 font-semibold text-lg"
                >
                  Demander un devis

                  <ArrowUpRight
                    size={20}
                  />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}