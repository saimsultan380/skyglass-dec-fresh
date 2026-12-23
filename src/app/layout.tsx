import type { Metadata, Viewport } from "next";
import { PLACEHOLDERS } from "@/lib/placeholders";
import "./globals.css";

const isPreviewOrStaging =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_NOINDEX === "true" ||
  (Boolean(process.env.CF_PAGES_BRANCH) &&
    process.env.CF_PAGES_BRANCH !== "main");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${PLACEHOLDERS.siteUrl}/`),
  title: "Sky Glass IPTV: #1 IPTV UK - Buy Sky Glass IPTV at 81% Off",
  description:
    "Get premium Sky Glass IPTV in the UK. We provide best IPTV UK plans. Enjoy a free trial & choose Sky Glass IPTV subscription. Become Skyglass IPTV Reseller",
  ...(isPreviewOrStaging
    ? { robots: { index: false, follow: false } }
    : { robots: { index: true, follow: true } }),
  verification: {
    google: "5hNZHrGlDmFTHCsLjDPepFZHiC0xvxXkULeX4eb8m0Y",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Sky Glass IPTV",
    title: "Sky Glass IPTV: #1 IPTV UK - Buy Sky Glass IPTV at 81% Off",
    description:
      "Get premium Sky Glass IPTV in the UK. We provide best IPTV UK plans. Enjoy a free trial & choose Sky Glass IPTV subscription. Become Skyglass IPTV Reseller",
    url: "/",
    images: [
      {
        url: "/particles.webp",
        width: 1536,
        height: 864,
        alt: "Sky Glass IPTV above a colourful wave of particles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sky Glass IPTV: #1 IPTV UK - Buy Sky Glass IPTV at 81% Off",
    description:
      "Get premium Sky Glass IPTV in the UK. We provide best IPTV UK plans. Enjoy a free trial & choose Sky Glass IPTV subscription. Become Skyglass IPTV Reseller",
    images: ["/particles.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <head>
        <link
          rel="preload"
          href="/DMSans_700Bold.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/DMSans_400Regular.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link rel="preload" href="/particles.webp" as="image" />
      </head>
      <body id="home">{children}</body>
    </html>
  );
}
