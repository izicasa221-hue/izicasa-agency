import {
  MetadataRoute,
} from "next";

export default function sitemap():
  MetadataRoute.Sitemap {
  return [
    {
      url:
        "https://www.izicasa.sn",

      lastModified:
        new Date(),

      priority: 1,
    },

    {
      url:
        "https://www.izicasa.sn/services",

      lastModified:
        new Date(),

      priority: 0.9,
    },

    {
      url:
        "https://www.izicasa.sn/portfolio",

      lastModified:
        new Date(),

      priority: 0.9,
    },

    {
      url:
        "https://www.izicasa.sn/contact",

      lastModified:
        new Date(),

      priority: 0.8,
    },

    {
      url:
        "https://www.izicasa.sn/blog",

      lastModified:
        new Date(),

      priority: 0.8,
    },
  ];
}