import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getAbout() {
 const response = await fetchAPI({
    path: `${STRAPI.ABOUT}?populate=*`,
  });

  return response.data;
}