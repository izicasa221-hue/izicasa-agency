import { getStrapiURL } from "@/lib/get-strapi-url";
import { extractText } from "@/lib/rich-text";

export function mapTeamMember(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  member: any
) {
  return {
    id: member.id,

    name: member.name,

    role: member.role,

    bio:
      extractText(
        member.bio
      ),

    linkedin:
      member.linkedin,

    facebook:
      member.facebook,

    photo:
      member.photo?.url
        ? getStrapiURL(
            member.photo.url
          )
        : null,
  };
}