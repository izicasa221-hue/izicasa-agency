import { getStrapiURL } from "@/lib/get-strapi-url";

export function mapGlobal(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  global: any
) {
  return {
    siteName:
      global.siteName,

    email:
      global.email,

    phone:
      global.phone,

    whatsapp:
      global.whatsapp,

    address:
      global.address,

    facebook:
      global.facebook,

    instagram:
      global.instagram,

    linkedin:
      global.linkedin,

    logo:
      global.logo?.url
        ? getStrapiURL(
            global.logo.url
          )
        : null,
  };
}