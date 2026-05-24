"use client";

import Image from "next/image";

import Link from "next/link";

import { motion } from "framer-motion";

interface Post {
  id: number;

  title: string;

  slug: string;

  excerpt: string;

  coverImage: string | null;

  createdAt: string;
}

interface Props {
  posts: Post[];
}

export default function BlogClient({
  posts,
}: Props) {
  return (
    <main className="section-padding">
      <div className="container-custom">
        {/* HEADER */}
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] text-(--foreground)">
            Blog &
            <span className="gradient-text block">
              Insights
            </span>
          </h1>

          <p className="mt-8 text-xl text-(--foreground)/70 leading-relaxed">
            Conseils, stratégies digitales,
            branding et tendances du web.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {posts.map((post) => (
            <motion.article
              key={post.id}
              whileHover={{
                y: -8,
              }}
              className="group rounded-4xl overflow-hidden border border-(--border) bg-(--card) shadow-lg shadow-black/5"
            >
              {/* IMAGE */}
              <div className="relative h-72 overflow-hidden">
                {post.coverImage && (
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width:768px)100vw,
                           (max-width:1280px)50vw,
                           33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>

              {/* CONTENT */}
              <div className="p-8">
                <p className="text-sm text-(--foreground)/40 mb-4">
                  {new Date(
                    post.createdAt
                  ).toLocaleDateString(
                    "fr-FR"
                  )}
                </p>

                <h2 className="text-3xl font-black leading-tight text-(--foreground)">
                  {post.title}
                </h2>

                <p className="mt-5 text-(--foreground)/70 leading-relaxed">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 mt-8 text-(--primary) font-semibold"
                >
                  Lire l’article →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}