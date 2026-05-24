import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getProjectBySlug(
  slug: string
) {
  const response =
    await fetchAPI({
      path: STRAPI.PROJECTS,

      urlParamsObject: {
        filters: {
          slug: {
            $eq: slug,
          },
        },

        populate: {
          coverImage: true,
          gallery: true,
        },
      },
    });

  return response.data[0];
}