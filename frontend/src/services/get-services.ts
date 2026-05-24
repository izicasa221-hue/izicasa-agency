import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getServices() {
  const response =
    await fetchAPI({
      path: STRAPI.SERVICES,

      urlParamsObject: {
        populate: {
          icon: true,
          image: true,
        },
      },
    });

  return response.data;
}