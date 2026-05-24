import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getValues() {
  const path = `${STRAPI.VALUES}?populate=*&sort=order:asc`;

  const response = await fetchAPI({
    path,
  });

  return response.data;
}