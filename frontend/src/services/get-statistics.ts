import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getStatistics() {
  const path =
    `${STRAPI.STATISTICS}?sort=order:asc`;

  const response =
    await fetchAPI({path});

  return response.data;
}