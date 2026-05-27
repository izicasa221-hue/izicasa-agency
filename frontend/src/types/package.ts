export interface Package {
  id: number;

  documentId: string;

  title: string;

  slug: string;

  price: string;

  period: string;

  shortDescription: string;

  features: string[];

  featured: boolean;

  order: number;
}