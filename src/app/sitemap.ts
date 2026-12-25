import type { MetadataRoute } from 'next';
import { STUDIO_SOLUTIONS } from '@/lib/solutions';

export default function sitemap(): MetadataRoute.Sitemap {
  const host = ['salamdigitalstudio', 'com'].join('.');
  const baseUrl = ['https:', '', host].join('/');
  const processUrl = `${baseUrl}/process`;
  const lastModified = new Date();

  const solutionEntries: MetadataRoute.Sitemap = STUDIO_SOLUTIONS.map((s) => {
    const url = `${baseUrl}/solutions/${s.slug}`;
    return {
      url,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          en: url,
          fr: url,
          ar: url,
          es: url,
        },
      },
    };
  });

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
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
      changeFrequency: 'monthly',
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
    ...solutionEntries,
  ];
}
