import { hotel, minutes } from "@/lib/hotel";
import type { LandingContent } from "./types";

const drive = minutes("nationalPark");

export const nationalParkPage: LandingContent = {
  key: "nationalPark",
  title: "Hotel Near Bannerghatta National Park | Jiana Suites",
  description:
    "Hotel rooms off Bannerghatta Road, on the way to Bannerghatta National Park. A day plan, tips for families and lake view rooms to come back to.",
  h1: "Hotel Near Bannerghatta National Park",
  eyebrow: "Family day out",
  heroImage: { src: "/images/king-room-with-window-jiana-suites.webp", width: 1280, height: 720, alt: "King bed with towel art beside a bright window in a room at Jiana Suites" },
  answer:
    "Jiana Suites is off Bannerghatta Road, the road that leads south to the park. If you are comparing hotels near Bannerghatta National Park, it lets you sleep in the city, close to food and hospitals, and still set off early. It has king, queen and twin rooms, parking and a 24-hour front desk.",
  drives: ["nationalPark", "bannerghattaRoad", "meenakshiMall"],
  rooms: {
    heading: "Rooms for families on a park trip",
    picks: [
      { slug: "premium-king-lake-view-room", text: "A king bed for the parents, with the lake outside after a day of dust and sun." },
      { slug: "premium-twin-lake-view-room", text: "Two single beds for older children or grandparents in the next room." },
      { slug: "deluxe-queen-lake-view-room", text: "A queen bed for parents or friends who want an early night and an early start." },
    ],
  },
  sections: [
    {
      heading: "City hotel or a stay beside the park?",
      paragraphs: [
        "Accommodation near Bannerghatta National Park falls into two groups. Places at the park end are surrounded by green, but you depend on their kitchen, and it is a long way to anything else. A city hotel on the same road keeps shops, hospitals and cabs close, and costs you some driving in the morning.",
        "If the park is your whole holiday, stay beside it. If it is one day in a longer Bangalore visit, with family to see or work to do, staying in Arekere saves you packing and moving.",
        drive && `From the hotel, the drive to the park takes about ${drive} minutes.`,
      ],
    },
    {
      heading: "A day plan from the hotel",
      bullets: [
        "The evening before: check the park's official website for opening days, safari timings and ticket prices, and book online if you can. The park has a weekly closing day.",
        "Early morning: leave before the office traffic. You drive away from the city, so the first part of the road is the busiest.",
        "On arrival: do the safari first. Animals are more active while it is cool, and the queue grows through the morning.",
        "Midday: see the zoo and butterfly enclosure at the children's pace, and take a long break in the shade.",
        "Afternoon: start back before the evening rush, with a stop at Royal Meenakshi Mall if anyone is still hungry.",
        "Evening: hot showers, room service and the lake outside the window.",
      ],
    },
    {
      heading: "What to carry with children and older relatives",
      paragraphs: [
        "Bring water, caps, sunscreen and closed shoes. The park involves a good deal of walking, so a light stroller earns its place, and grandparents may prefer to do the safari and skip the rest. Keep food sealed and out of sight, because monkeys are quick.",
        "Binoculars are worth the space in your bag. So is a change of clothes in the car during the monsoon.",
      ],
    },
    {
      heading: "Why our hotel rooms work for a Bannerghatta National Park trip",
      paragraphs: [
        "You can park at the hotel, so the car is ready at the door when you want to leave. Someone is at the front desk at any hour, however early you go. When you return, there is a lift for tired legs and hot water for everyone, not only for whoever showers first.",
        hotel.breakfast?.text ?? "Ask the front desk the evening before what can be arranged for an early breakfast, or carry something for the car.",
        hotel.childPolicy,
      ],
    },
  ],
  faqHeading: "Questions about a park trip",
  faqs: [
    { question: "How long does the drive to the park take?", answer: drive && `About ${drive} minutes by car from the hotel, depending on traffic.` },
    { question: "Is the hotel on the way to Bannerghatta National Park?", answer: "Yes. It is about 3 minutes from Bannerghatta Road, and the park is further south along that road." },
    { question: "Can we do the park and the mall in one day?", answer: "Yes. Do the park in the morning and stop at Royal Meenakshi Mall on the way back. Both are along Bannerghatta Road." },
    { question: "Do we need our own car?", answer: "No, an app cab can take you there. Finding a cab for the return trip can take time, so ask the driver to wait or book a round trip." },
    { question: "Which rooms should a family of four book?", answer: "Two rooms are the simple answer, for example a king room and a twin room. Tell us the ages of the children on WhatsApp and we will suggest what fits." },
    { question: "Can we leave the hotel at 6 in the morning?", answer: "Yes. The front desk is open 24 hours, so an early start is no problem." },
  ],
  related: [
    { key: "meenakshiMall", text: "Break the drive back with lunch and some shopping." },
    { key: "lake", text: "See the lake view rooms you could come back to." },
  ],
};
