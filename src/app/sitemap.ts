import type { MetadataRoute } from "next";
import { PLACEHOLDERS } from "@/lib/placeholders";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${PLACEHOLDERS.siteUrl}/`,
      lastModified: new Date("2026-12-21T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
