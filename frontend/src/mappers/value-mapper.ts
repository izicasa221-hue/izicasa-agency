import { getStrapiURL } from "@/lib/get-strapi-url";
import { extractText } from "@/lib/rich-text";

export function mapValue(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any
) {
  return {
    id: value.id,

    title: value.title,

    description:
      extractText(value.description),

    order: value.order,

    icon:
      value.icon?.url
        ? getStrapiURL(
            value.icon.url
          )
        : null,
  };
}