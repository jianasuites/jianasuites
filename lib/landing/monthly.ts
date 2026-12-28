import { hotel } from "@/lib/hotel";
import type { LandingContent } from "./types";

export const monthlyPage: LandingContent = {
  key: "monthly",
  title: "Monthly & Long Stay Hotel in JP Nagar, Bangalore",
  description:
    "Weekly and monthly stays in JP Nagar 7th Phase, Bangalore, with daily housekeeping, free Wi-Fi and power backup. Send your dates for a long-stay rate.",
  h1: "Monthly and Long Stay Hotel in JP Nagar",
  eyebrow: "One week to several months",
  heroImage: { src: "/images/coffee-lake-view-window-jiana-suites.webp", width: 1280, height: 720, alt: "Two Jiana Suites mugs on a table by a window overlooking Arekere Lake" },
  answer:
    "Jiana Suites takes weekly and monthly guests as well as single nights. If you are weighing up monthly rental hotels in Bangalore, a long stay here comes with daily housekeeping, free high-speed Wi-Fi, 24-hour hot water and power backup, opposite Arekere Lake. Rates are given on request, based on your dates and room.",
  drives: ["bannerghattaRoad", "brigadeMillennium", "apollo", "fortis", "iimb"],
  rooms: {
    heading: "Rooms that wear well over a long stay",
    picks: [
      { slug: "premium-king-lake-view-room", text: "Over a month, the view earns its price. King bed, desk and the lake every morning." },
      { slug: "premium-king-partial-lake-view-room", text: "The same bed size with a partial view, for guests who work out of the room." },
      { slug: "deluxe-twin-partial-lake-view-room", text: "Two single beds for colleagues sharing a posting." },
    ],
  },
  sections: [
    {
      heading: "What is included in a monthly stay",
      paragraphs: ["Long-stay guests get what every guest gets, with no connections to set up and no bills to split:"],
      bullets: [
        "Daily housekeeping, so the room is cleaned and tidied for you.",
        "High-speed Wi-Fi, a smart TV and a work desk.",
        "24-hour hot water and power backup.",
        "A tea and coffee kettle, drinking water, towels and toiletries.",
        "Room service, a lift and the hotel's own parking.",
        "A front desk that is open day and night.",
      ],
    },
    {
      heading: "Laundry and other things to ask about",
      paragraphs: [
        hotel.laundry ?? "Laundry matters far more in week three than on night one, so settle it before you arrive. Ask us what is available and what it costs when you request your rate. Each room has an iron and an ironing board for the days in between.",
        "Rooms do not have a kitchen. If you like to cook every day, a serviced flat will suit you better. If you mostly eat at work and want something simple at night, room service and delivery apps will do.",
      ],
    },
    {
      heading: "How monthly rental hotels compare with a flat",
      paragraphs: [
        "A rented flat usually costs less per month once you are settled. Getting settled is the catch. In Bangalore that commonly means a security deposit of several months' rent, a brokerage fee, an 11-month agreement, furniture and a fresh internet connection. None of it makes sense for six weeks.",
        "Extended stay hotels in Bangalore sit in the middle. You pay more per night than a tenant, but you bring a suitcase and leave when the work is done. A fair test is to add up the full cost of the flat for the weeks you need, including what you would lose by leaving early, and compare it with our quote.",
      ],
    },
    {
      heading: "How to get a rate, and how billing works",
      paragraphs: [
        `Message ${hotel.phone} on WhatsApp with your arrival date, how long you expect to stay, the room you prefer and how many people will use it. We reply with a rate for that length of stay. Whether you need a 1 week stay in Bangalore or a three-month posting, give us your honest estimate.`,
        "Before you confirm, ask for four things in writing: what the rate includes, how often you pay, what happens if you leave early and what happens if you need to extend. We would rather agree on this at the start than argue about it at the end.",
        hotel.monthlyRate,
        hotel.weeklyRate,
      ],
    },
  ],
  faqHeading: "Long-stay questions",
  faqs: [
    { question: "Can I book a weekly stay in Bangalore without committing to a month?", answer: "Yes. Tell us the number of nights you need and we will quote for that. You can extend later if rooms are available." },
    { question: "How often is the room cleaned on a long stay?", answer: "Every day, the same as for a short stay." },
    { question: "Do long stay hotels in Bangalore ask for a deposit?", answer: "Terms differ from hotel to hotel. Ask us for ours in writing when you request the rate, so there are no surprises." },
    { question: "Can two colleagues share a room for a month?", answer: "Yes, in a twin room with two single beds." },
    { question: "Can I see the room before I commit?", answer: "Look through the gallery first and ask us on WhatsApp about a visit. You can also book a night or two first and decide after that." },
  ],
  related: [
    { key: "corporate", text: "Is your company paying? Read how corporate stays work." },
    { key: "hospitals", text: "Here for a course of treatment? See the page for patients and attendants." },
  ],
};
