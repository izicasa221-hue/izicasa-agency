import { fetchAPI } from "@/lib/fetch-api";

import { STRAPI } from "@/lib/strapi";

export async function getTeamMembers() {
  const response = await fetchAPI({
    path: `${STRAPI.TEAM_MEMBERS}?populate=*`,
  });

  return response.data;
}