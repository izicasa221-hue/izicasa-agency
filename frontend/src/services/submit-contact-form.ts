import { STRAPI } from "@/lib/strapi";

import { getStrapiURL } from "@/lib/get-strapi-url";

interface ContactPayload {
  name: string;

  email: string;

  company?: string;

  subject: string;

  message: string;
}

export async function submitContactForm(
  payload: ContactPayload
) {
  const response = await fetch(
    getStrapiURL(
      `/api${STRAPI.CONTACT_SUBMISSIONS}`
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
    throw new Error(
      "Erreur lors de l’envoi"
    );
  }

  return response.json();
}