import { hotel } from "@/lib/hotel";
import type { LandingContent } from "./types";

export const jpNagarPage: LandingContent = {
  key: "jpNagar",
  title: "Hotel in JP Nagar 7th Phase, Arekere | Jiana Suites",
  description:
    "Stay in JP Nagar 7th Phase, opposite Arekere Lake. Area guide, how to reach the hotel, parking, cafes and drive times. Book your room direct.",
  h1: "Hotel in JP Nagar 7th Phase, Arekere",
  eyebrow: "Location and area guide",
  heroImage: { src: "/images/jiana-suites-building-exterior.webp", width: 1280, height: 720, alt: "Jiana Suites building seen from the street in JP Nagar 7th Phase, Bangalore" },
  answer:
    "Jiana Suites is a hotel in JP Nagar 7th Phase, in Lakshmi Layout, opposite Arekere Lake. It is a 3-star hotel with 20 rooms, a lift and its own parking. Bannerghatta Road is about 3 minutes away by car and Brigade Millennium about 6, so the hospitals, offices and malls are close.",
  drives: ["bannerghattaRoad", "brigadeMillennium", "meenakshiMall", "apollo", "fortis", "iimb"],
  rooms: {
    heading: "Rooms in JP Nagar 7th Phase",
    picks: [
      { slug: "premium-king-lake-view-room", text: "For a few days in the area with the lake outside your window." },
      { slug: "deluxe-queen-room", text: "For a one-night stop when you only need a good bed near family or work." },
      { slug: "premium-twin-lake-view-room", text: "For two guests who want separate beds." },
    ],
  },
  sections: [
    {
      heading: "What JP Nagar 7th Phase is like",
      paragraphs: [
        "JP Nagar is a large residential part of South Bangalore, laid out in numbered phases. The 7th Phase is at its southern end, where apartment communities, independent houses and small shops sit side by side. Lakshmi Layout, where the hotel stands, is one of the smaller layouts inside it, and Arekere Lake is across the road.",
        "People who come to stay here usually have a reason to be in the south of the city: a relative in one of the apartment blocks, a wedding, a hospital appointment or a client on Bannerghatta Road. Choosing hotels in JP Nagar 7th Phase over a room in the city centre saves them two cross-town drives a day.",
      ],
    },
    {
      heading: "How to reach the hotel",
      paragraphs: [
        `The full address is ${hotel.streetAddress}, ${hotel.city} ${hotel.postalCode}. Cross-road numbers repeat across Bangalore, so there are many streets called 8th Cross. Always give the driver Lakshmi Layout and Arekere Lake as well, or share our Google Maps pin.`,
        hotel.airportDistance ?? "From Kempegowda International Airport you cross the whole city from north to south. Check the live time in your map app before you leave, because the evening rush can add a lot.",
        hotel.railwayDistance ?? "From KSR Bangalore station or the Majestic bus stand, an app cab or auto brings you to the door.",
        hotel.nearestMetro,
      ],
    },
    {
      heading: "Parking your car or bike",
      paragraphs: [
        "The hotel has its own parking, which is useful in a layout where the streets are narrow. Tell us when you book if you are driving, and mention the vehicle if it is larger than a normal car.",
        hotel.parkingCost,
      ],
    },
    {
      heading: "Cafes, food and daily needs",
      paragraphs: [
        "Third Wave Coffee is a short drive away, about 8 to 10 minutes, and so is Royal Meenakshi Mall if you want shops and a meal in one place. On evenings when you would rather stay in, you can order from room service.",
        hotel.walkableFood,
        "For a walk, you only need to cross the road. The lake is the one bit of open space in the area that does not require a cab.",
      ],
    },
  ],
  map: true,
  faqHeading: "Questions about staying in JP Nagar 7th Phase",
  faqs: [
    { question: "Is Jiana Suites a lodge near JP Nagar 7th Phase or a hotel?", answer: "It is a 3-star hotel, and it is inside JP Nagar 7th Phase. Rooms have a smart TV, free Wi-Fi, a work desk and a kettle, and the front desk is open 24 hours." },
    { question: "Is the area JP Nagar or Arekere?", answer: "Both names are used. The postal address is JP Nagar 7th Phase, Arekere, because Lakshmi Layout sits where the two meet." },
    { question: "Which 3 star hotels in JP Nagar, Bangalore, face a lake?", answer: "Jiana Suites does. It is directly opposite Arekere Lake, and five of its six room types have a full or partial view of it." },
    { question: "How long does it take to reach Brigade Millennium?", answer: "About 6 minutes by car. An auto works just as well for a trip that short." },
    { question: "Can I find rooms in JP Nagar 7th Phase for a single night?", answer: "Yes. Choose your dates with Book Now to see what is available, or send us a WhatsApp message." },
  ],
  related: [
    { key: "arekere", text: "Coming from the Bannerghatta Road side? See Hulimavu, Gottigere and the way in." },
    { key: "mlr", text: "In JP Nagar for a wedding? Read about rooms for guests at MLR Convention Centre." },
  ],
};
