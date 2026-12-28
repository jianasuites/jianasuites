import { faqGroups } from "@/lib/faq";
import { fullAddress, hotel, minutes, type DriveKey } from "@/lib/hotel";
import { pages, type Page } from "@/lib/pages";
import { rooms } from "@/lib/rooms";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// Plain-text summary for AI tools, built from the same facts as the pages.
export function GET() {
  const drives = (Object.keys(hotel.drives) as DriveKey[]).filter((key) => minutes(key));
  const lines = [
    `# ${hotel.name}`,
    "",
    `> ${hotel.category} with ${hotel.roomCount} rooms opposite Arekere Lake, JP Nagar 7th Phase, Bangalore, India.`,
    "",
    "## Contact",
    `- Address: ${fullAddress}`,
    `- Phone and WhatsApp: ${hotel.phone}`,
    `- Email: ${hotel.email}`,
    `- Map: ${hotel.googleMapsUrl}`,
    `- Google rating: ${hotel.googleRating.value} from ${hotel.googleRating.reviews} reviews, checked ${hotel.googleRating.checked}`,
    "",
    "## Drive times from the hotel",
    ...drives.map((key) => `- ${hotel.drives[key].place}: about ${minutes(key)} minutes by car`),
    "",
    "## Rooms",
    ...rooms.map((room) => `- [${room.name}](${siteUrl}${room.href}): ${room.bed.label}, ${(room.view ?? "No lake view").toLowerCase()}`),
    "",
    "## Pages",
    ...(Object.values(pages) as Page[]).filter((page) => !page.draft).map((page) => `- [${page.label}](${siteUrl}${page.href})`),
    "",
    "## Questions and answers",
    ...faqGroups.flatMap((group) => group.faqs.map((faq) => `- ${faq.question} ${faq.answer}`)),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
