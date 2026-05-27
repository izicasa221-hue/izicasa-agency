import { fetchAPI } from "@/lib/fetch-api";
import { STRAPI } from "@/lib/strapi";

export async function getTrainingBySlug(
  slug: string
) {
  const data = await fetchAPI({
    path: STRAPI.TRAININGS,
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
