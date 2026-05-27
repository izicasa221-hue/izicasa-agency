import { getStrapiURL } from "@/lib/get-strapi-url";
import { extractText } from "@/lib/rich-text";

export function mapTraining(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  training: any
) {
  return {
    id: training.id,

    documentId:
      training.documentId,

    title:
      training.title,

    slug:
      training.slu,

    shortDescription:
      training.shortDescription,

    description:
      extractText(training.description),

    coverImage:
      training.coverImage?.url
        ? getStrapiURL(training.coverImage.url)
        : null,

    duration:
      training.duration,

    level:
      training.level,

    featured:
      training.featured,

    technologies:
      training.technologies || [],

    order:
      training.order || 0,

    seoTitle:
      training.seoTitle,

    seoDescription:
      training.seoDescription,
  };
}
