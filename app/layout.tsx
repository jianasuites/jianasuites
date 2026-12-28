import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Analytics } from "@/components/layout/Analytics";
import { hotel } from "@/lib/hotel";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Font files are stored in app/fonts (latin subset, from the Fontsource packages), so builds never contact Google Fonts.
const serif = localFont({
  src: "./fonts/dm-serif-display-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  variable: "--font-dm-serif",
});
const body = localFont({
  src: [
    { path: "./fonts/eb-garamond-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/eb-garamond-latin-600-normal.woff2", weight: "600" },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
  variable: "--font-garamond",
});
const sans = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/plus-jakarta-sans-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-jakarta",
});
// Playfair Display cut down to the letters of the "JIANA SUITES" watermark, its only use.
const watermark = localFont({ src: "./fonts/playfair-display-600-wordmark.woff2", weight: "600", display: "swap", preload: false, variable: "--font-playfair" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3d483a",
};

// Tags shared by every page. Titles, descriptions, canonicals and robots come from lib/metadata.ts.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jiana Suites, JP Nagar 7th Phase, Bangalore",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": hotel.city,
    "geo.position": `${hotel.geo.latitude};${hotel.geo.longitude}`,
    ICBM: `${hotel.geo.latitude}, ${hotel.geo.longitude}`,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${body.variable} ${sans.variable} ${watermark.variable}`}>
      <body className="font-body antialiased bg-offwhite text-charcoal">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
