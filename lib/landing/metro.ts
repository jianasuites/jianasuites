import { hotel, minutes, say } from "@/lib/hotel";
import type { LandingContent } from "./types";

// Only the southern section of the Pink Line is open: Kalena Agrahara to Tavarekere, six stations,
// since 14 November 2026. Never write as if the whole line runs. Line facts come from news reports of
// 13 and 14 November 2026; check them with BMRCL (bmrc.co.in) before this draft is published.
// Drive times to both stations are TODO in lib/hotel.ts and stay hidden until they are filled in.
export const metroPage: LandingContent = {
  key: "metro",
  title: "Hotel Near Hulimavu and IIMB Metro | Jiana Suites",
  description:
    "Stay on the Bannerghatta Road side of the Pink Line. Which stations are open, how to use Hulimavu and IIMB, and hotel rooms opposite Arekere Lake.",
  h1: "Hotel Near Hulimavu and IIMB Metro Stations",
  eyebrow: "Namma Metro · Pink Line",
  heroImage: { src: "/images/deluxe-queen-room-jp-nagar.webp", width: 1280, height: 720, alt: "Deluxe Queen Room at Jiana Suites, with a queen bed and warm wall lighting" },
  answer:
    "Jiana Suites is a hotel near Hulimavu and IIMB metro stations, off Bannerghatta Road in JP Nagar 7th Phase. Both stations are on the first section of the Pink Line, open since 14 November 2026 between Kalena Agrahara and Tavarekere. You need an auto or a cab between the station and the hotel.",
  drives: ["hulimavuMetro", "iimbMetro", "bannerghattaRoad", "iimb", "apollo", "fortis"],
  rooms: {
    heading: "Rooms for guests who travel by metro",
    picks: [
      { slug: "deluxe-queen-room", text: "Out by train all day and back after dark? You will not miss the view, so take the simple queen room." },
      { slug: "premium-twin-lake-view-room", text: "Two colleagues going to the same office can share, each with a bed of their own." },
      { slug: "deluxe-queen-lake-view-room", text: "One person on a longer visit, who would like to see water after a day of platforms." },
    ],
  },
  sections: [
    {
      heading: "Which part of the Pink Line is open",
      paragraphs: [
        "The open section is 7.5 km long and runs above the ground. It has six stations. From south to north they are:",
      ],
      bullets: ["Kalena Agrahara", "Hulimavu", "IIMB", "JP Nagar 4th Phase", "Jayadeva Hospital", "Tavarekere, also called SG Palya or Suddagunte Palya"],
    },
    {
      heading: "What is not open yet",
      paragraphs: [
        "The rest of the line is still being built. It goes underground after Tavarekere, through Dairy Circle and MG Road, and on to Nagawara in the north. Until that part opens, you cannot ride the Pink Line from here to MG Road, Shivajinagar or Cantonment.",
        "Older maps and blog posts often show the whole route as one pink line. If your journey ends beyond Tavarekere, plan a change to another line or finish the trip by road.",
      ],
    },
    {
      heading: "Hulimavu or IIMB: which station to use",
      paragraphs: [
        "Both serve the Bannerghatta Road side of the area, one stop apart. Hulimavu is the more southerly one. If you come from the north, IIMB is the first of the two you reach, and staying on to Hulimavu adds one stop.",
        "The shorter road trip to the hotel can change with one-way streets and evening traffic. Open your map app as the train leaves Jayadeva Hospital, compare both stations and get off at the better one.",
        say`By road, the hotel is about ${minutes("hulimavuMetro")} minutes from Hulimavu station and about ${minutes("iimbMetro")} minutes from IIMB station.`,
        hotel.nearestMetro,
      ],
    },
    {
      heading: "Changing for Electronic City at Jayadeva Hospital",
      paragraphs: [
        "Jayadeva Hospital is where the Pink Line meets the Yellow Line. The Yellow Line goes to Electronic City, so guests with work there can stay by the lake and keep off Hosur Road at rush hour.",
        "Follow the signs for the Yellow Line and leave a few spare minutes on your first trip. It is a tall station with several levels, and you will want to find the right platform without running.",
      ],
    },
    {
      heading: "From the station to your room",
      bullets: [
        "Ask for Lakshmi Layout, opposite Arekere Lake, and then 8th Cross Road. The lake is the landmark drivers know.",
        "Agree the auto fare first, or book through an app.",
        "With big suitcases, take a cab for the whole journey. Escalators and a rush-hour coach are hard work with luggage.",
        "Coming back late? Check the last train on the official Namma Metro app before dinner. Our front desk is open 24 hours, whatever time you arrive.",
      ],
    },
    {
      heading: "Why stay at a hotel near Hulimavu and IIMB metro",
      paragraphs: [
        "The trains run above Bannerghatta Road, the busiest road on this side of the city. The hotel is on a residential street by Arekere Lake instead. You give up walking straight off the platform, and in return you sleep away from the main road.",
        "It suits visitors who want to manage without a hired car: a parent visiting a student, a consultant with meetings in two parts of the city, or a family with one person in hospital and others coming and going.",
      ],
    },
  ],
  faqHeading: "Questions about the metro",
  faqs: [
    { question: "Is the Pink Line open?", answer: "One section is. Trains have run between Kalena Agrahara and Tavarekere since 14 November 2026, with stops that include Hulimavu and IIMB. The underground part towards MG Road and Nagawara is not open yet." },
    { question: "Can I go from Hulimavu to MG Road by metro?", answer: "Not directly on the Pink Line, because its trains stop at Tavarekere for now. Use the official Namma Metro app to find a route with a change, or take a cab for the last part." },
    { question: "Can I walk from the metro to Jiana Suites?", answer: "Plan on an auto or a cab, especially with bags or after dark. Share our location pin with the driver so you are brought to the right 8th Cross Road." },
    { question: "How do I get to Electronic City by metro?", answer: "Take the Pink Line north to Jayadeva Hospital and change there to the Yellow Line, which runs to Electronic City." },
    { question: "How often do the trains run?", answer: "News reports at the opening said about every eight minutes. Times can change on a new line, so check the official Namma Metro app on the day." },
  ],
  related: [
    { key: "iimb", text: "Getting off at IIMB for an exam or a course? Read about staying near IIM Bangalore." },
    { key: "arekere", text: "See what else is on the Arekere side of Bannerghatta Road." },
  ],
};
