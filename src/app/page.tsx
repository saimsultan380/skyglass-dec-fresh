import type { Metadata } from "next";
import { SkyGlassPage } from "@/components/SkyGlassPage";
import { PLACEHOLDERS } from "@/lib/placeholders";

const canonicalUrl = `${PLACEHOLDERS.siteUrl}/`;

export const metadata: Metadata = {
  title: "Sky Glass IPTV: #1 IPTV UK - Buy Sky Glass IPTV at 81% Off",
  description:
    "Get premium Sky Glass IPTV in the UK. We provide best IPTV UK plans. Enjoy a free trial & choose Sky Glass IPTV subscription. Become Skyglass IPTV Reseller",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Sky Glass IPTV",
    title: "Sky Glass IPTV: #1 IPTV UK - Buy Sky Glass IPTV at 81% Off",
    description:
      "Get premium Sky Glass IPTV in the UK. We provide best IPTV UK plans. Enjoy a free trial & choose Sky Glass IPTV subscription. Become Skyglass IPTV Reseller",
    url: canonicalUrl,
    images: [
      {
        url: "/particles.webp",
        width: 1536,
        height: 864,
        alt: "Sky Glass IPTV above a colourful wave of particles",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${canonicalUrl}#organization`,
      name: "Sky Glass IPTV",
      url: canonicalUrl,
      logo: {
        "@type": "ImageObject",
        url: `${PLACEHOLDERS.siteUrl}/sky-glass.png`,
        width: 1536,
        height: 513,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+447782265496",
        contactType: "customer support",
        areaServed: "GB",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${canonicalUrl}#website`,
      name: "Sky Glass IPTV",
      url: canonicalUrl,
      publisher: {
        "@id": `${canonicalUrl}#organization`,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SkyGlassPage />
    </>
  );
}
