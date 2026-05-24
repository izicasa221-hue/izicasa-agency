/* eslint-disable @typescript-eslint/no-explicit-any */
import { getStrapiURL } from "@/lib/get-strapi-url";
import { extractText } from "@/lib/rich-text";

/* function extractRichText(
  content: any[]
): string {
  if (!content) {
    return "";
  }

  return content
    .map((block) => {
      if (
        block.children
      ) {
        return block.children
          .map(
            (
              child: any
            ) => child.text
          )
          .join("");
      }

      return "";
    })
    .join("\n\n");
} */

export function mapBlogPost(
  post: any
) {
  return {
    id: post.id,

    documentId:
      post.documentId,

    title: post.title,

    slug: post.slug,

    excerpt:
      post.excerpt || "",

    content:
      extractText(
        post.content
      ),

    seoTitle:
      post.seoTitle ||
      post.title,

    seoDescription:
      post.seoDescription ||
      post.excerpt,

    coverImage:
      post.coverImage?.url
        ? getStrapiURL(
            post.coverImage.url
          )
        : null,

    createdAt:
      post.createdAt,
  };
}