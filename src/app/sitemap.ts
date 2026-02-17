import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

  return [
    { url: `${baseUrl}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/products`, changeFrequency: 'hourly', priority: 0.8 },
    { url: `${baseUrl}/recommend/developer/150`, changeFrequency: 'hourly', priority: 0.8 },
    { url: `${baseUrl}/recommend/gaming/200`, changeFrequency: 'hourly', priority: 0.8 },
  ];
}
