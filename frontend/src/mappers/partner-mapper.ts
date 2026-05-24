import { getStrapiURL } from "@/lib/get-strapi-url";

export function mapPartner(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  partner: any
) {
  return {
    id: partner.id,

    name: partner.name,

    website:
      partner.website,

    featured:
      partner.featured,

    logo:
      partner.logo?.url
        ? getStrapiURL(
            partner.logo.url
          )
        : null,
  };
}