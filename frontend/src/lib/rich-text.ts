/* eslint-disable @typescript-eslint/no-explicit-any */
export function extractText(
  content: unknown
): string {
  if (!content) {
    return "";
  }

  if (
    typeof content ===
    "string"
  ) {
    return content;
  }

  if (
    !Array.isArray(content)
  ) {
    return "";
  }

  return content
    .map((block: any) => {
      if (
        !block ||
        !block.children ||
        !Array.isArray(
          block.children
        )
      ) {
        return "";
      }

      return block.children
        .map(
          (
            child: any
          ) =>
            typeof child.text ===
            "string"
              ? child.text
              : ""
        )
        .join("");
    })
    .filter(Boolean)
    .join("\n");
}