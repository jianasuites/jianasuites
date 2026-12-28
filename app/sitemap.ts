import type { MetadataRoute } from "next";
import { guidePage, guides } from "@/lib/guides";
import { lastModified, pages, type Page } from "@/lib/pages";
import { rooms } from "@/lib/rooms";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const all: Pick<Page, "href" | "draft">[] = [...Object.values(pages), ...rooms, ...guides.map(guidePage)];
  return all
    .filter((page) => !page.draft)
    .map((page) => ({ url: `${siteUrl}${page.href}`, lastModified: lastModified(page.href) }));
}
