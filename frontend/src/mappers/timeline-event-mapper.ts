import { extractText } from "@/lib/rich-text";

export function mapTimelineEvent(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  event: any
) {
  return {
    id: event.id,

    year: event.year,

    title: event.title,

    description:
      extractText(
        event.description
      ),

    order: event.order,
  };
}