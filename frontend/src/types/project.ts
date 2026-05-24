export interface Project {
  id: number;

  documentId: string;

  title: string;

  slug: string;

  excerpt: string;

  description: string;

  category: string;

  featured: boolean;

  client?: string;

  websiteUrl?: string;

  coverImage?: {
    url: string;
  };

  gallery?: {
    url: string;
  }[];
}