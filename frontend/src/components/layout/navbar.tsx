"use client";

import Image from "next/image";
import Link from "next/link";

import {
  useEffect,
  useState,
  useRef,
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
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const mainNavLinks = [
  {
    label: "Accueil",
    href: "/",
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

const offersSubLinks = [
  { label: "Services", href: "/services" },
  { label: "Formations", href: "/formations" },
  // horizontal separator
  null,
  { label: "Voir nos packs", href: "/packages" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [offersOpen, setOffersOpen] = useState(false);
  const [mobileOffersOpen, setMobileOffersOpen] = useState(false);

  const offersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (offersRef.current && !offersRef.current.contains(e.target as Node)) {
        setOffersOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOffersOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const isOffersActive =
    pathname === "/services" ||
    pathname === "/formations" ||
    pathname === "/packages";

  return (
    <>
      {/* HEADER */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/70 dark:bg-black/40 backdrop-blur-2xl border-b border-white/10 shadow-xl shadow-black/5"
            : "bg-transparent"
        }`}
      >
        {/* SCROLL PROGRESS */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-linear-to-r from-(--primary) to-(--secondary)"
          animate={{ width: isScrolled ? "100%" : "0%" }}
          transition={{ duration: 0.4 }}
        />

        <Container className="flex items-center justify-between h-22">
          {/* LOGO */}
          <Link
            href="/"
            className="relative z-50 flex items-center"
          >
            <Image
              src="/logo_izi.png"
              alt="Izicasa"
              width={80}
              height={30}
              priority
            />

            <div className="flex flex-col leading-none">
              <span className="text-2xl font-black tracking-tight text-(--primary)">
                SN
              </span>

             {/*  <span className="text-2xl font-black tracking-tight text-(--secondary)">
                GAL
              </span> */}
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-1">

            {/* MAIN NAV LINKS */}
            {mainNavLinks.map((link) => {
              const isActive = pathname === link.href;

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

                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}

            {/* NOS OFFRES DROPDOWN */}
            <div
              ref={offersRef}
              className="relative"
              onMouseEnter={() => setOffersOpen(true)}
              onMouseLeave={() => setOffersOpen(false)}
            >
              <button
                onClick={() => setOffersOpen(!offersOpen)}
                className={`relative flex items-center gap-1.5 px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  isOffersActive
                    ? "text-(--primary)"
                    : "text-(--foreground)/70 hover:text-(--primary)"
                }`}
              >
                {/* ACTIVE BG */}
                {isOffersActive && (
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

                <span className="relative z-10">Nos offres</span>
                <ChevronDown
                  size={14}
                  className={`relative z-10 transition-transform duration-300 ${
                    offersOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* DROPDOWN MENU */}
              <AnimatePresence>
                {offersOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full mt-2 w-56 rounded-2xl border border-(--border) bg-white dark:bg-black/90 backdrop-blur-3xl shadow-2xl shadow-black/10 overflow-hidden"
                  >
                    {offersSubLinks.map((item, idx) => {
                      // Render separator
                      if (item === null) {
                        return (
                          <div
                            key={`sep-${idx}`}
                            className="mx-3 my-1 border-t border-(--border)/50"
                          />
                        );
                      }

                      const isActive = pathname === item.href;

                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOffersOpen(false)}
                          className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                            isActive
                              ? "text-(--primary) bg-(--primary)/5"
                              : "text-(--foreground)/70 hover:text-(--primary) hover:bg-(--primary)/5"
                          }`}
                        >
                          <span>{item.label}</span>

                          {item.label === "Voir nos packs" && (
                            <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-(--secondary)/20 text-(--secondary) font-semibold">
                              Nouveau
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
              <ArrowUpRight size={18} />
            </Link>

            {/* MOBILE BUTTON */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden relative z-50 w-12 h-12 rounded-full bg-white dark:bg-black border border-(--border) shadow-lg flex items-center justify-center"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </Container>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-3xl"
          >
            <div className="flex flex-col items-center justify-center h-full gap-6">
              {/* NOS OFFRES MOBILE ACCORDION */}
              <div className="text-center">
                <button
                  onClick={() => setMobileOffersOpen(!mobileOffersOpen)}
                  className="flex items-center gap-2 text-4xl font-black text-white hover:text-(--secondary) transition-colors"
                >
                  Nos offres
                  <ChevronDown
                    size={28}
                    className={`transition-transform duration-300 ${
                      mobileOffersOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileOffersOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 flex flex-col items-center gap-4">
                        {offersSubLinks.map((item, idx) => {
                          if (item === null) {
                            return (
                              <div
                                key={`msep-${idx}`}
                                className="w-24 h-px bg-white/20"
                              />
                            );
                          }

                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setMobileOffersOpen(false);
                              }}
                              className="text-xl font-medium text-white/70 hover:text-(--secondary) transition-colors"
                            >
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* MAIN LINKS */}
              {mainNavLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-4xl font-black text-white hover:text-(--secondary) transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* MOBILE CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-3 mt-6 rounded-full bg-(--secondary) text-(--primary-dark) px-8 py-4 font-semibold text-lg"
                >
                  Demander un devis
                  <ArrowUpRight size={20} />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}