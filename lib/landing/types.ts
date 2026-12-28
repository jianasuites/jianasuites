import type { DriveKey, RoomSlug } from "@/lib/hotel";
import type { PageKey } from "@/lib/pages";

// Content for one landing page. Every string is shown on the page, and the FAQPage schema is built
// from the same `faqs`. Facts must come from lib/hotel.ts: a null paragraph or answer (an unconfirmed
// fact) is left out of both the page and the schema.
export type LandingContent = {
  key: PageKey;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  heroImage: { src: string; width: number; height: number; alt: string };
  /** Direct answer under the H1, 40 to 60 words. */
  answer: string;
  /** Places listed first in the distance table. */
  drives: DriveKey[];
  rooms: { heading: string; picks: { slug: RoomSlug; text: string }[] };
  sections: { heading: string; paragraphs?: (string | null)[]; bullets?: (string | null)[] }[];
  /** Show the hotel's YouTube room tour. */
  tour?: boolean;
  /** Show the Google map. */
  map?: boolean;
  faqHeading: string;
  faqs: { question: string; answer: string | null }[];
  related: [{ key: PageKey; text: string }, { key: PageKey; text: string }];
};
