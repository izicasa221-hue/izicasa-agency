import {
  mapBlogPost,
} from "@/mappers/blog-post-mapper";

import {
  getBlogPosts,
} from "@/services/get-blog-posts";

import BlogClient from "./blog-client";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  let posts: ReturnType<typeof mapBlogPost>[] = [];

  try {
    const postsData =
      await getBlogPosts();

    posts =
      postsData.map(mapBlogPost);
  } catch (error) {
    console.error(
      "Failed to fetch blog posts:",
      error
    );
  }

  return (
    <BlogClient posts={posts} />
  );
}