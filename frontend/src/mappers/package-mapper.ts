// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractFeatures(obj: any): string[] {
  const result: string[] = [];
  if (!obj || typeof obj !== "object") return result;

  for (const value of Object.values(obj)) {
    if (typeof value === "string") {
      result.push(value);
    } else if (Array.isArray(value)) {
      for (const item of value) {
        if (typeof item === "string") {
          result.push(item);
        }
      }
    } else if (typeof value === "object" && value !== null) {
      result.push(...extractFeatures(value));
    }
  }
  return result;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapPackage(pkg: any) {
  return {
    id: pkg.id,

    documentId: pkg.documentId,

    title: pkg.title,

    slug: pkg.slug || pkg.slu,

    price: pkg.price,

    period: pkg.period,

    shortDescription: pkg.shortDescription,

    features: Array.isArray(pkg.features)
      ? pkg.features
      : extractFeatures(pkg.features),

    featured: pkg.featured,

    order: pkg.order || 0,
  };
}
