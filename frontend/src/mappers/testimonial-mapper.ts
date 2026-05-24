import { getStrapiURL } from "@/lib/get-strapi-url";
import { extractText } from "@/lib/rich-text";

export function mapTestimonial(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  testimonial: any
) {
  return {
    id: testimonial.id,

    name: testimonial.name,

    role: testimonial.role,

    company:
      testimonial.company,

    content:
      extractText(
        testimonial.content
      ),

    rating:
      testimonial.rating || 5,

    photo:
      testimonial.photo?.url
        ? getStrapiURL(
            testimonial.photo.url
          )
        : null,
  };
}