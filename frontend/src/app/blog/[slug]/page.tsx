import Image from "next/image";

import {
  notFound,
} from "next/navigation";

import {
  mapBlogPost,
} from "@/mappers/blog-post-mapper";

import {
  getBlogPostBySlug,
} from "@/services/get-blog-post-by-slug";

import {
  getBlogPosts,
} from "@/services/get-blog-posts";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: Props) {
  const { slug } =
    await params;

  let post;

  try {
    const postData =
      await getBlogPostBySlug(slug);

    if (!postData) {
      return {};
    }

    post =
      mapBlogPost(postData);
  } catch (error) {
    console.error(
      "Failed to fetch blog post for metadata:",
      error
    );

    return {};
  }

  return {
    title: post.seoTitle,

    description:
      post.seoDescription,

    openGraph: {
      title: post.seoTitle,

      description:
        post.seoDescription,

      images: post.coverImage
        ? [post.coverImage]
        : [],
    },
  };
}

export default async function BlogPostPage({
  params,
}: Props) {
  const { slug } =
    await params;

  let post;

  try {
    const postData =
      await getBlogPostBySlug(slug);

    if (!postData) {
      notFound();
    }

    post =
      mapBlogPost(postData);
  } catch (error) {
    console.error(
      "Failed to fetch blog post:",
      error
    );

    notFound();
  }

  return (
    <main>
      {/* HERO */}
      <section className="relative h-[80vh] min-h-175 flex items-end">
        {post.coverImage && (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-black/20" />

        <div className="relative z-10 container-custom pb-24">
          <h1 className="max-w-5xl text-5xl md:text-7xl font-black leading-[0.95] text-white">
            {post.title}
          </h1>

          <p className="mt-8 text-xl text-white/70">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <article className="prose prose-lg max-w-none">
            <div className="text-xl leading-relaxed text-(--foreground)/80 whitespace-pre-line">
                {post.content}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}