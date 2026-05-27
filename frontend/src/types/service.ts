export interface StrapiImage {
  id: number;

  url: string;

  alternativeText?: string;
}

export interface Service {
  id: number;

  documentId: string;

  title: string;

  shortDescription:string;

  slug: string;

  description: string;

  icon: string;

  image?: {
    data: {
      attributes: StrapiImage;
    };
  };
}