import { hotel } from "@/lib/hotel";
import type { LandingContent } from "./types";

export const iimbPage: LandingContent = {
  key: "iimb",
  title: "Hotel Near IIM Bangalore | Jiana Suites",
  description:
    "Stay 10 to 12 min by car from IIM Bangalore. Work desk, free Wi-Fi, power backup and a 24-hour front desk for exams, interviews and courses.",
  h1: "Hotel Near IIM Bangalore",
  eyebrow: "Exams · Interviews · Courses",
  heroImage: { src: "/images/executive-room-work-desk-jiana-suites.webp", width: 1280, height: 720, alt: "Room with a work desk, mirror and table by the window at Jiana Suites" },
  answer:
    "Jiana Suites is a hotel near IIM Bangalore, about a 10 to 12 minute drive from the campus on Bannerghatta Road. Rooms have a work desk and free high-speed Wi-Fi, and the hotel has power backup. The 24-hour front desk means you can leave before sunrise for an early exam or interview.",
  drives: ["iimb", "bannerghattaRoad", "apollo", "fortis"],
  rooms: {
    heading: "Rooms for candidates and course participants",
    picks: [
      { slug: "deluxe-queen-room", text: "One or two nights before an interview: a queen bed, a TV you will not switch on, and nothing to distract you." },
      { slug: "premium-king-partial-lake-view-room", text: "A week of classes needs a proper desk and a bed with room to spread out." },
      { slug: "premium-twin-lake-view-room", text: "Two participants, or a candidate and a parent, with separate beds." },
    ],
  },
  sections: [
    {
      heading: "The night before an exam or interview",
      paragraphs: [
        "Most candidates arrive the evening before, sleep badly in a strange bed and worry about traffic. You cannot remove the nerves, but you can remove the travel risk. From here the campus is on the same side of the city, one short stretch along Bannerghatta Road.",
        "Do a test run in your map app the evening you arrive, at the same hour if possible. Then add twenty minutes. Book the cab the night before and set a second alarm on another phone.",
        hotel.earlyCheckIn ?? "If your flight or train gets in at dawn on the day of the interview, message us beforehand to ask whether a room can be ready. We cannot promise it, but we will tell you plainly.",
      ],
      bullets: [
        "Print the call letter and ID copies before you travel.",
        "Lay out your clothes: every room has an iron and ironing board.",
        "Fill a bottle from the drinking water in your room and carry a snack.",
      ],
    },
    {
      heading: "Executive courses and visiting faculty",
      paragraphs: [
        "A management development programme usually means full days in class and reading at night. When campus housing is full, or you would like some distance from the classroom, you need a stay near IIM Bangalore that lets you work after dinner.",
        "The desk and Wi-Fi cover the reading and the group calls. The hotel has power backup too, and that matters more than people expect, because a cut at nine in the evening is a poor time to lose a shared document. Daily housekeeping keeps the room usable over a week or two, and longer programmes can ask for a long-stay rate.",
      ],
    },
    {
      heading: "Why choose this accommodation near IIM Bangalore",
      paragraphs: [
        "There are closer rooms, and if you want to walk to the gate you should book one. What you get here is a 3-star hotel on a residential street opposite Arekere Lake, away from the main road, for the price of a short cab ride each way.",
        "Parents who come along are looked after too. While the candidate is inside, they can wait at the hotel, walk by the lake or visit Royal Meenakshi Mall further down the same road.",
      ],
    },
  ],
  faqHeading: "Questions from IIM Bangalore visitors",
  faqs: [
    { question: "How early should I leave for a 9 am slot at IIM Bangalore?", answer: "The drive is about 10 to 12 minutes in normal traffic. On a weekday morning, leave at least 45 minutes before your reporting time." },
    { question: "Can I study or take a video call from the room?", answer: "Yes. Rooms have a work desk and high-speed Wi-Fi at no charge, and the building has power backup." },
    { question: "Which 3 star hotels near IIM Bangalore have twin rooms?", answer: "Jiana Suites has two twin room types, Premium Twin Lake View and Deluxe Twin Partial Lake View, each with two single beds." },
    { question: "Is someone at the desk if I check out at 5 am?", answer: "Yes, the front desk is open 24 hours. Settle the bill the night before to save time." },
    { question: "Can a batch of participants book several rooms?", answer: "Send the names, dates and number of rooms on WhatsApp and we will tell you what is available. The hotel has 20 rooms in total." },
  ],
  related: [
    { key: "christ", text: "Visiting Christ University on the same road? See the page for parents and students." },
    { key: "corporate", text: "Company sending you on a course? Read about corporate stays." },
  ],
};
