import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getGlobal() {
 const response = await fetchAPI({
    path: `${STRAPI.GLOBAL}?populate=*`,
  });

  return response.data;
}