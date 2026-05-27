import { fetchAPI } from "@/lib/fetch-api";
import { STRAPI } from "@/lib/strapi";

export async function getPackages() {
  const data = await fetchAPI({
    path: STRAPI.PACKAGES,
    urlParamsObject: {
      populate: "*",
      sort: ["order:asc"],
    },
  });

  return data.data;
}