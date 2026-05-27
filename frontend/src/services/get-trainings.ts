import { fetchAPI } from "@/lib/fetch-api";
import { STRAPI } from "@/lib/strapi";

// Remove cache option — "force-dynamic" at page level handles freshness
export async function getTrainings() {
  const data = await fetchAPI({
    path: STRAPI.TRAININGS,
    urlParamsObject: {
      populate: "*",
      sort: ["order:asc"],
    },
  });

  return data.data;
}
