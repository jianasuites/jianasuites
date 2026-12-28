import type { PageKey } from "@/lib/pages";

// Real Google reviews supplied by the hotel, copied word for word. The review sections stay hidden
// while this list is empty. `page` shows a review on that landing page as well as the homepage.
export type Review = { name: string; text: string; month: string; page?: PageKey };

export const reviews: Review[] = [];
