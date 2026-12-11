import type { Metadata } from "next";
import localFont from "next/font/local";
import { LenisProvider } from "@/components/LenisProvider";
import { SEO_CONTENT } from "@/lib/content";
import { PLACEHOLDERS } from "@/lib/placeholders";
import "./globals.css";

const outfit = localFont({
  src: "../fonts/outfit-variable.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/inter-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-variable.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PLACEHOLDERS.siteUrl),
  title: SEO_CONTENT.title,
  description: SEO_CONTENT.description,
  icons: {
    icon: [
      { url: "/skyglass-tv-favicon.ico", sizes: "any" },
      { url: "/skyglass-tv-favicon.png", type: "image/png" },
    ],
    apple: "/skyglass-tv-favicon.png",
  },
  openGraph: {
    title: SEO_CONTENT.title,
    description: SEO_CONTENT.description,
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "/skyglass-logo-front-tv-iptv-matched.png",
        alt: "Skyglass IPTV",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[10px] focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
