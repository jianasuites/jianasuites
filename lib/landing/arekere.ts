import { hotel } from "@/lib/hotel";
import type { LandingContent } from "./types";

export const arekerePage: LandingContent = {
  key: "arekere",
  title: "Hotel in Arekere, Bannerghatta Road | Jiana Suites",
  description:
    "Hotel rooms in Arekere, 3 min by car from Bannerghatta Road. Close to Hulimavu, Gottigere, Apollo and Fortis. Free Wi-Fi and a 24-hour front desk.",
  h1: "Hotel in Arekere, Near Bannerghatta Road",
  eyebrow: "Arekere · Hulimavu · Gottigere",
  heroImage: { src: "/images/jiana-suites-entrance-sign-jp-nagar.webp", width: 1280, height: 720, alt: "Entrance and name board of Jiana Suites near Bannerghatta Road, Arekere" },
  answer:
    "If you are comparing hotels in Bannerghatta Road, Arekere, Jiana Suites is about a 3 minute drive from the main road, on the lake side. You get the road's hospitals, colleges and malls within reach, without a window over its traffic. It has 20 rooms, a lift, parking and a 24-hour desk.",
  drives: ["bannerghattaRoad", "apollo", "fortis", "meenakshiMall", "iimb", "christ"],
  rooms: {
    heading: "Rooms for a Bannerghatta Road trip",
    picks: [
      { slug: "premium-king-partial-lake-view-room", text: "A king bed and a desk for a few days of meetings along the road." },
      { slug: "premium-twin-lake-view-room", text: "Separate beds for two colleagues, or for a parent and child on a campus visit." },
      { slug: "deluxe-queen-lake-view-room", text: "A queen bed and the lake, for a visit to family in Arekere." },
    ],
  },
  sections: [
    {
      heading: "Why stay just off Bannerghatta Road",
      paragraphs: [
        "Bannerghatta Road carries a great deal of South Bangalore's traffic, from early buses to late trucks. A room that looks onto it is convenient until about eleven at night, when you would like it to be quiet.",
        "Turning into Arekere changes that. In about 3 minutes you are on a residential street with a lake opposite. You still join the main road quickly in the morning, and at the end of the day you leave the noise behind.",
      ],
    },
    {
      heading: "Hulimavu and Gottigere, a little further south",
      paragraphs: [
        "South of Arekere, Bannerghatta Road reaches Hulimavu, where you will find Royal Meenakshi Mall. It is a useful stop for shopping or a family dinner. Travellers who search for hotels in Hulimavu, Bangalore, are often headed to the mall or to a college nearby, and both are a short ride from us.",
        "Keep going and you come to Gottigere, close to the edge of the city, before the road carries on to Bannerghatta National Park. If you have been looking at hotels near Gottigere, Bangalore, for a site visit or a family function, staying in Arekere puts you nearer to the hospitals, shops and cabs while keeping Gottigere on the same straight road.",
      ],
    },
    {
      heading: "Food on this side of the lake",
      paragraphs: [
        "For food outside the hotel, start with Bannerghatta Road. Third Wave Coffee is about 8 to 10 minutes away by car. If it is raining or you are tired, call room service.",
        hotel.breakfast?.text ?? null,
      ],
    },
    {
      heading: "Finding us from the main road",
      bullets: [
        "Turn off Bannerghatta Road towards Arekere and follow the map to Arekere Lake.",
        "Look for the white patterned front of the building and the Jiana Suites board in English and Kannada.",
        "Ask your cab to drop you on 8th Cross Road, Lakshmi Layout. If the driver is lost, call the front desk and hand over the phone.",
        "Coming by car? Stop at the entrance first and ask the front desk where to park.",
      ],
    },
  ],
  faqHeading: "Questions about Arekere and Bannerghatta Road",
  faqs: [
    { question: "What are the best hotels in Bannerghatta Road, Bangalore, for family stays?", answer: "It depends on what your family needs. Look for separate beds, a lift, parking and a street that is quiet at night. Jiana Suites has all four, with a lake opposite. Compare it with others on price for your dates." },
    { question: "Is Jiana Suites among the 3 star hotels in Bannerghatta Road, Bangalore?", answer: "It is a 3-star hotel about 3 minutes by car from Bannerghatta Road, in Lakshmi Layout, Arekere. It is not on the main road itself." },
    { question: "Is it easy to get an auto or cab from Arekere?", answer: "App cabs and autos both serve the area. At peak hours, book a few minutes before you want to leave." },
    { question: "Are there hotels in Arekere, Bangalore, with a lift and parking?", answer: "Jiana Suites has both, along with power backup and CCTV." },
    { question: "How far is the hotel from Royal Meenakshi Mall in Hulimavu?", answer: "About 8 to 10 minutes by car, depending on traffic on Bannerghatta Road." },
  ],
  related: [
    { key: "meenakshiMall", text: "Planning an evening at the mall? See how it fits with a stay here." },
    { key: "hospitals", text: "Visiting a patient? Read the page written for families at Apollo and Fortis." },
  ],
};
