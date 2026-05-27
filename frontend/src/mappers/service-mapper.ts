import { getStrapiURL } from "@/lib/get-strapi-url";
import { extractText } from "@/lib/rich-text";

export interface MappedService {
  id: number;

  documentId: string;

  title: string;

  shortDescription:string;
  
  slug: string;

  description: string;

  icon: string | null;

  image: string | null;
}

export function mapService(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  service: any
): MappedService {
  return {
    id: service.id,

    documentId:
      service.documentId,

    title: service.title,

    shortDescription:service.shortDescription,

    slug: service.slug,

    description:
      extractText(service.description),

    icon:
      service.icon?.url
        ? getStrapiURL(
            service.icon.url
          )
        : null,

    image:
      service.image?.url
        ? getStrapiURL(
            service.image.url
          )
        : null,
  };
}
