import type { MetadataRoute } from "next";
import { PLACEHOLDERS } from "@/lib/placeholders";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: PLACEHOLDERS.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
