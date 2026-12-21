import type { MetadataRoute } from "next";
import { PLACEHOLDERS } from "@/lib/placeholders";

const isPreviewOrStaging =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_NOINDEX === "true" ||
  (Boolean(process.env.CF_PAGES_BRANCH) &&
    process.env.CF_PAGES_BRANCH !== "main");

export default function robots(): MetadataRoute.Robots {
  if (isPreviewOrStaging) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${PLACEHOLDERS.siteUrl}/sitemap.xml`,
  };
}
