import type { MetadataRoute } from "next";
import { getSiteUrl, SEO_IMAGE_PATHS } from "@/lib/venue-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: SEO_IMAGE_PATHS.map((img) => `${baseUrl}${img}`),
    },
  ];
}
