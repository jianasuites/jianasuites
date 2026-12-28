import { hotel } from "@/lib/hotel";
import type { LandingContent } from "./types";

export const meenakshiMallPage: LandingContent = {
  key: "meenakshiMall",
  title: "Hotel Near Royal Meenakshi Mall, Bangalore | Jiana Suites",
  description:
    "Stay 8 to 10 min by car from Royal Meenakshi Mall, Bannerghatta Road. Rooms opposite Arekere Lake with parking, free Wi-Fi and a 24-hour front desk.",
  h1: "Hotel Near Royal Meenakshi Mall, Bannerghatta Road",
  eyebrow: "Shopping and family weekends",
  heroImage: { src: "/images/king-room-lake-window-jiana-suites.webp", width: 1280, height: 720, alt: "King room at Jiana Suites with a table, two chairs and a window over the lake" },
  answer:
    "Jiana Suites is about an 8 to 10 minute drive from Royal Meenakshi Mall. If you are looking at hotels near Royal Meenakshi Mall, Bangalore, it gives you a room opposite Arekere Lake with parking, free Wi-Fi and a lift, close enough for dinner and a film but away from the mall traffic.",
  drives: ["meenakshiMall", "bannerghattaRoad", "christ", "fortis"],
  rooms: {
    heading: "Rooms for a weekend near the mall",
    picks: [
      { slug: "deluxe-queen-lake-view-room", text: "A queen bed and the lake, for a relaxed Saturday night." },
      { slug: "premium-king-lake-view-room", text: "The full view and the king bed, if the hotel is half the outing." },
      { slug: "deluxe-twin-partial-lake-view-room", text: "Two single beds for friends in town to shop." },
    ],
  },
  sections: [
    {
      heading: "What the mall is useful for",
      paragraphs: [
        "Royal Meenakshi Mall is on Bannerghatta Road in Hulimavu, south of Arekere. For anyone staying in this part of Bangalore it is the easy answer to several small problems: a forgotten charger, a birthday present, a wet afternoon with children, or a group that cannot agree on what to eat.",
        "Shops, food and entertainment under one roof also help when you have an older relative with you, since you park or get dropped once and do everything indoors. Check the mall's own website for current shop, food court and film timings, as they change.",
      ],
    },
    {
      heading: "Going there and coming back",
      paragraphs: [
        "By car or cab the trip is about 8 to 10 minutes. It goes down Bannerghatta Road, so the time depends on the hour. Weekday evenings between six and nine are the slowest, and weekend evenings bring a queue at the mall's own parking.",
        "Our suggestion is to leave your car at the hotel and take an auto. You skip the parking queue, and nobody has to drive home after a late film. The front desk is open around the clock, so there is no need to rush back.",
      ],
      bullets: [
        "Go before noon or after lunch on weekends for shorter queues.",
        "Agree on a pick-up point away from the main gate, where cabs bunch up.",
        "Carry a cloth bag for shopping.",
      ],
    },
    {
      heading: "Why stay by the lake instead of beside the mall",
      paragraphs: [
        "Hotels near Meenakshi Mall, Bannerghatta Road, share the road's noise. Ours is on 8th Cross Road in Lakshmi Layout, where the building opposite is a lake. You can have the busy part of the evening at the mall and the quiet part here.",
        "The other advantage is what else is close. Apollo and Fortis hospitals are about 8 minutes from the hotel in the other direction, and Christ University's Bannerghatta Road campus is about 10 to 12 minutes away. If one person in the family has an appointment or a campus visit, the rest can spend the day shopping and meet back at the hotel.",
      ],
    },
    {
      heading: "A simple weekend plan",
      paragraphs: [
        "Arrive on Saturday afternoon and rest. Go to the mall for an early dinner and a film. On Sunday, open the curtains to the lake, walk along it before the sun gets strong, and head home before the evening traffic builds up.",
        hotel.breakfast?.text ?? null,
      ],
    },
  ],
  faqHeading: "Questions about visiting the mall",
  faqs: [
    { question: "Can I walk to Royal Meenakshi Mall from the hotel?", answer: "It is better to go by auto or cab. The drive takes about 8 to 10 minutes." },
    { question: "Is it safe to return to the hotel after a late show?", answer: "The front desk is staffed 24 hours and the hotel has CCTV. Book an app cab from the mall so your trip is tracked." },
    { question: "Can I park at the hotel while I am at the mall?", answer: "Yes, guests can leave their car in the hotel's parking and take a cab." },
    { question: "Which room suits a couple of friends on a shopping trip?", answer: "A twin room, so each person has a bed. The Premium Twin has a full lake view and the Deluxe Twin a partial one." },
    { question: "Is there anything to do nearby besides the mall?", answer: "Arekere Lake is opposite the hotel, and Bannerghatta National Park is further south on the same road as the mall." },
  ],
  related: [
    { key: "nationalPark", text: "Carry on down the same road for a morning at the national park." },
    { key: "arekere", text: "Get to know Arekere, Hulimavu and this stretch of Bannerghatta Road." },
  ],
};
