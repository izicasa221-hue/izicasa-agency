import { getStrapiURL } from "@/lib/get-strapi-url";
import { extractText } from "@/lib/rich-text";

export function mapProjectDetail(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  project: any
) {
  return {
    id: project.id,

    title: project.title,

    slug: project.slug,

    excerpt:
      project.excerpt || "",

    description:
      extractText(project.description),

    category:
      project.category,

    client:
      project.client,

    websiteUrl:
      project.websiteUrl,

    technologies:
      project.technologies,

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