/* export function getStrapiURL(
  path = ""
) {
  return `${
    process.env
      .NEXT_PUBLIC_STRAPI_URL
  }${path}`;
} */

export function getStrapiURL(
  path?: string | null
) {
  if (!path) {
    return "";
  }

  if (
    path.startsWith("http://") ||
    path.startsWith("https://")
  ) {
    return path;
  }

  return `${process.env.NEXT_PUBLIC_STRAPI_URL}${path}`;
}