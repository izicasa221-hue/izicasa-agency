import {
  mapBlogPost,
} from "@/mappers/blog-post-mapper";

import {
  getBlogPosts,
} from "@/services/get-blog-posts";

import BlogClient from "./blog-client";

export default async function BlogPage() {
  const postsData =
    await getBlogPosts();

  const posts =
    postsData.map(mapBlogPost);

  return (
    <BlogClient posts={posts} />
  );
}