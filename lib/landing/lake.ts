import { hotel } from "@/lib/hotel";
import type { LandingContent } from "./types";

export const lakePage: LandingContent = {
  key: "lake",
  title: "Lake View Hotel in Bangalore, Opposite Arekere Lake | Jiana Suites",
  description:
    "Hotel rooms facing Arekere Lake in JP Nagar 7th Phase, Bangalore. See which rooms have a full or partial lake view and how to request one. Book direct.",
  h1: "Lake View Hotel in Bangalore, Opposite Arekere Lake",
  eyebrow: "Arekere Lake · JP Nagar 7th Phase",
  heroImage: { src: "/images/arekere-lake-view-jiana-suites.webp", width: 1100, height: 495, alt: "Arekere Lake with its tree-lined edge, opposite Jiana Suites in JP Nagar 7th Phase" },
  answer:
    "Jiana Suites is a lake view hotel in Bangalore, directly opposite Arekere Lake in JP Nagar 7th Phase. Three of its six room types have a full lake view and two have a partial view. The sixth, the Deluxe Queen Room, has none. Pick a room with Lake View in its name to be sure.",
  drives: ["bannerghattaRoad", "meenakshiMall", "apollo", "fortis"],
  rooms: {
    heading: "Rooms that face the lake",
    picks: [
      { slug: "premium-king-lake-view-room", text: "Full lake view with a king bed. Book this one if the view is the reason for the trip." },
      { slug: "premium-twin-lake-view-room", text: "Full lake view with two single beds, so two friends both wake up to the water." },
      { slug: "deluxe-queen-lake-view-room", text: "Full lake view with a queen bed, in the Deluxe category." },
    ],
  },
  sections: [
    {
      heading: "Full lake view or partial lake view?",
      paragraphs: [
        "Few lake view hotels in Bangalore explain what the words mean before you pay, so here is how we use them. A full lake view room has a window that looks out over Arekere Lake. You see the water when you open the curtains, without leaning to one side.",
        "A partial lake view room shows some of the water and some of the neighbourhood: trees, rooftops and the road along the lake. The Premium King Partial Lake View Room and the Deluxe Twin Partial Lake View Room are in this group. They suit guests who are out for most of the day and would still like some green outside.",
        "All the windows have safety grilles, as you can see in our room photos. They are part of the view, and we would rather you knew that in advance.",
      ],
    },
    {
      heading: "When the lake looks its nicest",
      paragraphs: [
        "Go for early morning if you can. The light is soft, the air is cooler and the road outside has not filled up yet. Make a cup of tea with the kettle in your room and sit by the window for ten minutes before the day begins.",
        "Late afternoon is the other good time, when the sun drops and the trees on the far bank catch the last of it. After dark the lake itself is hard to see from any room, so if you arrive at night, save the curtains for the morning.",
        "The seasons matter too. The banks are greenest during and after the monsoon, and a cloudy day gives a quieter, greyer view.",
      ],
    },
    {
      heading: "How to request a lake view room",
      bullets: [
        "Look for Lake View in the room name when you book. The room name decides the view, so a Deluxe Queen Room cannot be counted on for one.",
        `Send your dates on WhatsApp to ${hotel.phone} and say whether you want a full or a partial view.`,
        "Book early for weekends and long holidays, because lake-facing rooms are only part of a 20-room hotel.",
        "Travelling with children or parents? Tell us how many rooms you need, and we will say which lake-facing rooms are free on those dates.",
      ],
    },
    {
      heading: "A staycation in Bangalore for the family",
      paragraphs: [
        "You do not have to leave the city for a change of scene. A family can spend a weekend by the lake, go for a meal and some shopping at Royal Meenakshi Mall, and drive down Bannerghatta Road to the national park the next morning. Because the hotel is off the main road, the evenings are calm enough for children to sleep on time.",
      ],
    },
  ],
  tour: true,
  faqHeading: "Lake view questions",
  faqs: [
    { question: "Is Jiana Suites really on the lake side?", answer: "Yes. The hotel stands directly opposite Arekere Lake, on 8th Cross Road in Lakshmi Layout. There is a road between the building and the lake." },
    { question: "Which room should I avoid if I want to see the water?", answer: "The Deluxe Queen Room. It is comfortable, but it has no lake view. Every other room type has a full or partial view." },
    { question: "Is this one of the luxury lake view hotels in Bangalore?", answer: "It is a 3-star hotel with 20 rooms, not a resort. You get a clean, modern room with a view, free Wi-Fi and a 24-hour front desk. There is no pool or spa listed among our facilities." },
    { question: "Will I hear traffic from the lake view rooms?", answer: "The hotel is about 3 minutes by car from Bannerghatta Road, not on it, so you are away from the main-road traffic. Some city sound is normal in any Bangalore neighbourhood." },
    { question: "Can two people have separate beds and a full lake view?", answer: "Yes, in the Premium Twin Lake View Room, which has two single beds." },
  ],
  related: [
    { key: "jpNagar", text: "Read about the neighbourhood around the lake and how to get here." },
    { key: "nationalPark", text: "Plan a morning at the national park from your lake view room." },
  ],
};
