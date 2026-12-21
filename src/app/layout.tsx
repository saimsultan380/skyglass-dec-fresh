import type { Metadata, Viewport } from "next";
import { PLACEHOLDERS } from "@/lib/placeholders";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(PLACEHOLDERS.siteUrl),
  title: "Sky Glass IPTV: #1 IPTV UK - Buy Sky Glass IPTV at 81% Off",
  description:
    "Get premium Sky Glass IPTV in the UK. We provide best IPTV UK plans. Enjoy a free trial & choose Sky Glass IPTV subscription. Become Skyglass IPTV Reseller",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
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
