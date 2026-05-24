import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-175 h-175 rounded-full bg-(--primary)/5 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-175 h-175 rounded-full bg-(--secondary)/10 blur-3xl" />
      </div>

      <div className="container-custom text-center max-w-3xl">
        <h1 className="text-9xl font-black text-(--primary) leading-none">
          404
        </h1>

        <h2 className="mt-8 text-4xl md:text-5xl font-black leading-tight text-(--foreground)">
          Page introuvable
        </h2>

        <p className="mt-6 text-xl text-(--foreground)/70 leading-relaxed">
          {"Cette page n'existe pas ou a été déplacée. Vérifiez l'URL ou retournez à l'accueil."}
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-3 mt-12 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white px-8 py-4 font-semibold hover:scale-105 transition-transform"
        >
          {"Retour à l'accueil"}
        </Link>
      </div>
    </main>
  );
}