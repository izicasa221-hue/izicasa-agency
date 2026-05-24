import qs from "qs";

import { getStrapiURL } from "./get-strapi-url";

interface FetchAPIOptions {
  path: string;

  urlParamsObject?: Record<
    string,
    unknown
  >;

  options?: RequestInit;
}

export async function fetchAPI({
  path,
  urlParamsObject = {},
  options = {},
}: FetchAPIOptions) {
  const queryString = qs.stringify(
    urlParamsObject,
    {
      encodeValuesOnly: true,
    }
  );

  const requestUrl = `${getStrapiURL(
    `/api${path}`
  )}${
    queryString
      ? `?${queryString}`
      : ""
  }`;

  const headers: Record<string, string> = {
    "Content-Type":
      "application/json",
  };

  if (process.env.STRAPI_API_TOKEN) {
    headers.Authorization = `Bearer ${process.env.STRAPI_API_TOKEN}`;
  }

  const mergedOptions: RequestInit = {
    headers,

    next: {
      revalidate: 60,
    },

    ...options,
  };

  const response = await fetch(
    requestUrl,
    mergedOptions
  );

  if (!response.ok) {
    console.error(
      "Strapi Error:",
      response.status
    );

    throw new Error(
      "Failed to fetch API"
    );
  }

  return response.json();
}