import { fetchAPI } from "@/lib/fetch-api";
import { STRAPI } from "@/lib/strapi";

export async function getPackageBySlug(slug: string) {
  const data = await fetchAPI({
    path: STRAPI.PACKAGES,
    urlParamsObject: {
      filters: {
        slu: {
          $eq: slug,
        },
      },
      populate: "*",
    },
  });

  return data.data[0];
}