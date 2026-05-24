import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getBlogPostBySlug(
  slug: string
) {
  const response =
    await fetchAPI({
      path: STRAPI.BLOG_POSTS,

      urlParamsObject: {
        filters: {
          slug: {
            $eq: slug,
          },
        },

        populate: {
          coverImage: true,
        },
      },
    });

  return response.data[0];
}