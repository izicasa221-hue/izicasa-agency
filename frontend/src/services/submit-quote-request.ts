import { STRAPI } from "@/lib/strapi";

import { getStrapiURL } from "@/lib/get-strapi-url";

interface QuotePayload {
  fullName: string;

  email: string;

  phone?: string;

  company?: string;

  projectType: string;

  services: string[];

  budget: string;

  timeline: string;

  description: string;

  attachments?: number[];

  source?: string;
}

export async function submitQuoteRequest(
  payload: QuotePayload
) {
  const response = await fetch(
    getStrapiURL(
      `/api${STRAPI.QUOTE_REQUESTS}`
    ),
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        data: payload,
      }),
    }
  );

  if (!response.ok) {
    const errorData =
        await response.json();

        console.error(
        "STRAPI ERROR:",
        errorData
        );

        throw new Error(
        JSON.stringify(
            errorData,
            null,
            2
        )
        );
  }

  return response.json();
}