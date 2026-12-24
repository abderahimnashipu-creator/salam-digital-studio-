import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const host = ["salamdigitalstudio", "com"].join(".");
  const baseUrl = ["https:", "", host].join("/");
  const processUrl = `${baseUrl}/process`;
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          en: baseUrl,
          fr: baseUrl,
          ar: baseUrl,
          es: baseUrl,
        },
      },
    },
    {
      url: processUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: {
        languages: {
          en: processUrl,
          fr: processUrl,
          ar: processUrl,
          es: processUrl,
        },
      },
    },
  ];
}
