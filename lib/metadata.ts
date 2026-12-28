import type { Metadata } from "next";
import type { Page } from "@/lib/pages";
import { siteUrl } from "@/lib/site";

const ogImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Entrance and name board of Jiana Suites, JP Nagar 7th Phase, Bangalore",
};

/** Title, description, canonical, Open Graph and robots tags for one page. */
export function pageMetadata({ page, title, description }: { page: Omit<Page, "label">; title: string; description: string }): Metadata {
  const url = `${siteUrl}${page.href}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: page.draft
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: { title, description, url, siteName: "Jiana Suites", images: [ogImage], locale: "en_IN", type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [{ url: ogImage.url, alt: ogImage.alt }] },
  };
}
