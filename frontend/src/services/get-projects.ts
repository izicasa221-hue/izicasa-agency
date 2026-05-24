import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getProjects() {
  const response =
    await fetchAPI({
      path: STRAPI.PROJECTS,

      urlParamsObject: {
        populate: {
          coverImage: true,
          gallery: true,
        },

        sort: ["createdAt:desc"],
      },
    });

  return response.data;
}