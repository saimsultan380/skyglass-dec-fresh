import type { MetadataRoute } from "next";
import { PLACEHOLDERS } from "@/lib/placeholders";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${PLACEHOLDERS.siteUrl}/sitemap.xml`,
  };
}
