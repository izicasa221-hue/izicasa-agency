import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getTimelineEvents() {
  const path =
    `${STRAPI.TIMELINE_EVENTS}?sort=order:asc`;

  const response = await fetchAPI({
    path,
  });

  return response.data;
}