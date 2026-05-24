"use client";

import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({
  error,
  reset,
}: ErrorProps) {
  console.error(error);

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-175 h-175 rounded-full bg-(--secondary)/10 blur-3xl" />
      </div>

      <div className="container-custom text-center max-w-3xl">
        <h1 className="text-9xl font-black text-(--primary) leading-none">
          500
        </h1>

        <h2 className="mt-8 text-4xl md:text-5xl font-black leading-tight text-(--foreground)">
          Erreur serveur
        </h2>

        <p className="mt-6 text-xl text-(--foreground)/70 leading-relaxed">
          {"Une erreur inattendue s'est produite. Veuillez réessayer ou revenir plus tard."}
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-12">
          <button
            onClick={reset}
            className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
          >
            Réessayer
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-full border border-(--border) px-8 py-4 font-semibold"
          >
            {"Retour à l'accueil"}
          </Link>
        </div>
      </div>
    </main>
  );
}