import { hotel, minutes } from "@/lib/hotel";
import type { LandingContent } from "./types";

const drive = minutes("mlr");

export const mlrPage: LandingContent = {
  key: "mlr",
  title: "Hotel Near MLR Convention Centre, JP Nagar",
  description:
    "Rooms for wedding and event guests at MLR Convention Centre, JP Nagar 7th Phase. Twin, queen and king rooms, parking and a 24-hour front desk.",
  h1: "Hotel Near MLR Convention Centre, JP Nagar",
  eyebrow: "Weddings and events",
  heroImage: { src: "/images/room-bed-towel-swans-jiana-suites.webp", width: 1280, height: 720, alt: "Bed with white linen and towel swans in a room at Jiana Suites" },
  answer:
    "For guests comparing hotels near MLR Convention Centre, JP Nagar, Bangalore, Jiana Suites is in the same locality, JP Nagar 7th Phase, opposite Arekere Lake. It has twin, queen and king rooms, its own parking, a lift for older relatives and a front desk that is open all night for late returns.",
  drives: ["mlr", "brigadeMillennium", "bannerghattaRoad"],
  rooms: {
    heading: "Rooms for the wedding party",
    picks: [
      { slug: "premium-king-lake-view-room", text: "For parents or the couple's closest family, with a king bed and the lake outside." },
      { slug: "premium-twin-lake-view-room", text: "For cousins and friends who will share, but not a bed." },
      { slug: "deluxe-queen-room", text: "For guests who fly in for the ceremony and leave the next day." },
    ],
  },
  sections: [
    {
      heading: "Getting to MLR Convention Centre from the hotel",
      paragraphs: [
        "The convention centre is part of the Brigade Millennium campus in JP Nagar 7th Phase, and Brigade Millennium is about a 6 minute drive from us. Bangalore has another MLR venue in Whitefield, on the other side of the city, so check the address on the invitation before anyone books a room or a cab.",
        drive && `The drive to the venue itself takes about ${drive} minutes.`,
        "On a big wedding day the last few hundred metres are the slow part, because everyone arrives at once. Send elders and children ahead in the first car and let the rest follow.",
      ],
    },
    {
      heading: "Why wedding guests stay at a hotel near MLR Convention Centre",
      paragraphs: [
        "A South Indian wedding can start before sunrise and finish the reception close to midnight, with a change of clothes in between. A room nearby gives your guests somewhere to rest in the afternoon, iron a saree or a shirt, and leave the jewellery box while they eat lunch.",
        "It also ends the evening well. Nobody has to drive across the city at midnight, and because the front desk never closes, guests can come back in twos and threes without anyone waiting up with a key.",
      ],
    },
    {
      heading: "Booking rooms for a group",
      paragraphs: [
        hotel.groupBooking ?? "We have 20 rooms in all, so a large party should speak to us early. Send one message on WhatsApp with the wedding date, the number of guests and who needs separate beds, and we will reply with the rooms we can hold and the terms.",
      ],
      bullets: [
        "Give one contact person for the group, so changes do not get lost between relatives.",
        "List the arrival time for each family, especially for overnight trains.",
        "Tell us which guests need the lift or a room near it.",
        "Say how many cars are coming, so we can plan the parking.",
      ],
    },
    {
      heading: "Other marriage halls in JP Nagar 7th Phase",
      paragraphs: [
        "The same advice holds if your function is at one of the other marriage halls in JP Nagar 7th Phase or along Bannerghatta Road. Share the hall's map pin with us and we will tell you roughly how long the drive takes at that hour.",
      ],
    },
  ],
  faqHeading: "Questions from wedding guests",
  faqs: [
    { question: "We will be back after midnight from the reception. Is that a problem?", answer: "No. The front desk is open 24 hours, so come back whenever the reception ends." },
    { question: "Is there somewhere to park if we drive to the wedding?", answer: "Yes, the hotel has its own parking. Tell us how many vehicles you have when you book." },
    { question: "Can we get dressed at the hotel?", answer: "Yes. Every room has a hair dryer, an iron and an ironing board, and there is hot water at any hour for an early start." },
    { question: "Can relatives have separate beds?", answer: "Yes. Two of our room types have two single beds, one with a full lake view and one with a partial view." },
    { question: "How soon should we book for a muhurtham date?", answer: "As soon as the date is fixed. On popular wedding dates every hotel in the area fills up, and we have only 20 rooms." },
  ],
  related: [
    { key: "brigade", text: "Staying with family at Brigade Millennium? See options for the guests who do not fit." },
    { key: "lake", text: "Want to make a weekend of it? See which rooms look over Arekere Lake." },
  ],
};
