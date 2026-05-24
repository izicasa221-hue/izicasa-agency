import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getPartners() {
  const path =
    `${STRAPI.PARTNERS}?populate=*`;

  const response =
    await fetchAPI({path});

  return response.data;
}