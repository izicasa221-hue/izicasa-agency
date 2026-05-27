export interface Training {
  id: number;

  documentId: string;

  title: string;

  slug: string;

  shortDescription: string;

  description: string;

  coverImage: string | null;

  duration: string;

  level: string;

  featured: boolean;

  technologies: string[];

  order: number;

  seoTitle?: string;

  seoDescription?: string;
}