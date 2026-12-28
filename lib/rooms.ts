import { hotel, type RoomSlug } from "@/lib/hotel";

// Descriptions and photos for each room. View, size, guests and price come from lib/hotel.ts.
type Photo = { src: string; width: number; height: number; alt: string };

type RoomText = {
  name: string;
  description: string;
  photo: Photo;
  bed: { label: string; type: string; count: number };
  suits: string;
  about: string[];
};

const text: Record<RoomSlug, RoomText> = {
  "premium-king-lake-view-room": {
    name: "Premium King Lake View Room",
    description: "A king bed with a window over Arekere Lake, a smart TV, free high-speed Wi-Fi and a work desk.",
    photo: { src: "/images/premium-king-lake-view-room-jp-nagar.webp", width: 1280, height: 708, alt: "Premium King Lake View Room at Jiana Suites, with a window over Arekere Lake" },
    bed: { label: "King bed", type: "King", count: 1 },
    suits: "One or two guests who want the lake view and the wider bed",
    about: [
      "This is the room to choose when the view is the reason you are booking. The window looks over Arekere Lake and the trees along its edge, and the king bed is the widest bed we have.",
      "It suits a short break by the lake, or a guest on a longer trip who wants something better than a wall to look at after work. If you only need a place to sleep between appointments, the Deluxe Queen Room does that job without the view.",
    ],
  },
  "premium-king-partial-lake-view-room": {
    name: "Premium King Partial Lake View Room",
    description: "A king bed with part of Arekere Lake in view, a smart TV, free high-speed Wi-Fi and a work desk.",
    photo: { src: "/images/premium-king-partial-lake-view-room.webp", width: 1280, height: 720, alt: "King bed with teal cushions in the Premium King Partial Lake View Room at Jiana Suites" },
    bed: { label: "King bed", type: "King", count: 1 },
    suits: "Business travellers and others who are out for most of the day",
    about: [
      "You get the same bed size as the full lake view king room, with an outlook that takes in part of the water and part of the neighbourhood.",
      "It works well for a business trip: a king bed, a desk and Wi-Fi, with some of the lake outside when you look up. If seeing the whole lake matters to you, pick the Premium King Lake View Room instead.",
    ],
  },
  "premium-twin-lake-view-room": {
    name: "Premium Twin Lake View Room",
    description: "Two single beds and a window over Arekere Lake, for two people who want separate beds.",
    photo: { src: "/images/premium-twin-lake-view-room.webp", width: 1280, height: 720, alt: "Two single beds beside a lake-facing window in the Premium Twin Lake View Room at Jiana Suites" },
    bed: { label: "2 single beds", type: "Single", count: 2 },
    suits: "Colleagues, friends, or a parent and student",
    about: [
      "Two people can share this room without sharing a bed, and both get the lake view. Colleagues on the same project, friends on a trip and a parent travelling with a student are the guests it fits.",
      "Families with someone in hospital often want a twin room too, so that one person can sleep while the other gets ready to go back to the ward.",
    ],
  },
  "deluxe-twin-partial-lake-view-room": {
    name: "Deluxe Twin Partial Lake View Room",
    description: "Two single beds with part of Arekere Lake in view, a work desk and free high-speed Wi-Fi.",
    photo: { src: "/images/deluxe-twin-partial-lake-view-room.webp", width: 1280, height: 720, alt: "Two single beds with teal runners in the Deluxe Twin Partial Lake View Room at Jiana Suites" },
    bed: { label: "2 single beds", type: "Single", count: 2 },
    suits: "Hospital attendants and pairs staying for a week or more",
    about: [
      "This is our second twin room, in the Deluxe category. The two single beds are the point of it, and the partial view of the lake is a bonus.",
      "Think of it for longer shared stays: two engineers on one site, or two relatives taking turns at a hospital bedside. For the full lake view with twin beds, choose the Premium Twin Lake View Room.",
    ],
  },
  "deluxe-queen-room": {
    name: "Deluxe Queen Room",
    description: "A queen bed, a smart TV and free high-speed Wi-Fi in a room without a lake view.",
    photo: { src: "/images/deluxe-queen-room-jp-nagar.webp", width: 1280, height: 720, alt: "Queen bed with a painting above it and a small table in the Deluxe Queen Room at Jiana Suites" },
    bed: { label: "Queen bed", type: "Queen", count: 1 },
    suits: "Short visits when you mainly need a good bed",
    about: [
      "The Deluxe Queen Room is the one room type here with no lake view, and we would rather say so before you book. It still has a queen bed, a smart TV, a tea and coffee kettle, hot water at any hour and free Wi-Fi.",
      "It makes sense for an exam, an interview or a wedding, when you leave early, come back late and barely open the curtains.",
    ],
  },
  "deluxe-queen-lake-view-room": {
    name: "Deluxe Queen Lake View Room",
    description: "A queen bed with a view of Arekere Lake, a smart TV and free high-speed Wi-Fi.",
    photo: { src: "/images/deluxe-queen-lake-view-room.webp", width: 1280, height: 720, alt: "Queen bed, wall-mounted TV and blue chair in the Deluxe Queen Lake View Room at Jiana Suites" },
    bed: { label: "Queen bed", type: "Queen", count: 1 },
    suits: "Weekends and visits to family nearby",
    about: [
      "A queen bed and a lake view, in the Deluxe category. It is the choice for guests who want to see the water but do not need a king bed.",
      "It fits a visit to family in JP Nagar or a quiet weekend. If you would rather have the wider bed, look at the Premium King Lake View Room.",
    ],
  },
};

export type Room = RoomText & (typeof hotel.rooms)[RoomSlug] & { slug: RoomSlug; href: string };

export const rooms: Room[] = (Object.keys(text) as RoomSlug[]).map((slug) => ({
  slug,
  href: `/rooms/${slug}`,
  ...text[slug],
  ...hotel.rooms[slug],
}));

export function getRoom(slug: string): Room {
  const room = rooms.find((r) => r.slug === slug);
  if (!room) throw new Error(`Unknown room "${slug}"`);
  return room;
}
