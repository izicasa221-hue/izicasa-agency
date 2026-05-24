import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getBlogPosts() {
  const response =
    await fetchAPI({
      path: STRAPI.BLOG_POSTS,

      urlParamsObject: {
        populate: {
          coverImage: true,
        },

        sort: ["createdAt:desc"],
      },
    });

  return response.data;
}