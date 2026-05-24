import { getStrapiURL } from "@/lib/get-strapi-url";
import { extractText } from "@/lib/rich-text";

export function mapAbout(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  about: any
) {
  return {
    heroTitle:
      about.heroTitle,

    heroDescription:
        extractText(
            about.heroDescription
        ),

    heroImage:
      about.heroImage?.url
        ? getStrapiURL(
            about.heroImage.url
          )
        : null,

    storyTitle:
      about.storyTitle,

    storyContent:
      extractText(
        about.storyContent
      ),

    ctaTitle:
      about.ctaTitle,

    ctaDescription:
      extractText(
        about.ctaDescription
      ),
  };
}