import { getStrapiURL } from "@/lib/get-strapi-url";
import { extractText } from "@/lib/rich-text";

export function mapProject(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  project: any
) {
  return {
    id: project.id,

    documentId:
      project.documentId,

    title: project.title,

    slug: project.slug,

    excerpt:
      project.excerpt ||
      project.description?.[0]
        ?.children?.[0]?.text ||
      "",

    description:
      extractText(project.description),

    category:
      project.category,

    featured:
      project.featured,

    client:
      project.client,

    websiteUrl:
      project.websiteUrl,

    cover:
      project.coverImage?.url
        ? getStrapiURL(
            project.coverImage.url
          )
        : null,

    gallery:
      project.gallery?.map(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (image: any) =>
          getStrapiURL(
            image.url
          )
      ) || [],
  };
}