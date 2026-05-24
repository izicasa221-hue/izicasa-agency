export function getStrapiURL(
  path = ""
) {
  return `${
    process.env
      .NEXT_PUBLIC_STRAPI_URL
  }${path}`;
}