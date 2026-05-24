import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getTestimonials() {
  const response = await fetchAPI({
    path: `${STRAPI.TESTIMONIALS}?populate=*`,
  });

  return response.data;
}