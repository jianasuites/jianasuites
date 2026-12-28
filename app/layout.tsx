import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, EB_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Analytics } from "@/components/layout/Analytics";
import { hotel } from "@/lib/hotel";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const serif = DM_Serif_Display({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-dm-serif" });
const body = EB_Garamond({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--font-garamond" });
const sans = Plus_Jakarta_Sans({ weight: ["400", "500", "600", "700"], subsets: ["latin"], display: "swap", variable: "--font-jakarta" });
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
