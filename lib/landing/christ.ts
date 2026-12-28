import type { LandingContent } from "./types";

export const christPage: LandingContent = {
  key: "christ",
  title: "Hotel Near Christ University Bannerghatta Campus",
  description:
    "Rooms 10 to 12 min by car from Christ University's Bannerghatta Road campus. Twin rooms for a parent and student, free Wi-Fi and a 24-hour front desk.",
  h1: "Hotel Near Christ University, Bannerghatta Road Campus",
  eyebrow: "Admissions and campus visits",
  heroImage: { src: "/images/premium-twin-lake-view-room.webp", width: 1280, height: 720, alt: "Two single beds beside a lake-facing window in a twin room at Jiana Suites" },
  answer:
    "Among hotels near Christ University's Bannerghatta campus, Jiana Suites is about a 10 to 12 minute drive away, in JP Nagar 7th Phase opposite Arekere Lake. Twin rooms give a parent and student a bed each. Rooms have a desk and free Wi-Fi for last-minute forms, and the front desk is open 24 hours.",
  drives: ["christ", "bannerghattaRoad", "meenakshiMall", "iimb"],
  rooms: {
    heading: "Rooms for a parent and student",
    picks: [
      { slug: "premium-twin-lake-view-room", text: "One bed each and a lake view, for a parent and student on an admission visit." },
      { slug: "deluxe-twin-partial-lake-view-room", text: "Another twin choice, handy when the move into a hostel takes a few days." },
      { slug: "premium-king-lake-view-room", text: "For parents visiting on a weekend during term, with a view to enjoy between plans." },
    ],
  },
  sections: [
    {
      heading: "Check which campus you are going to",
      paragraphs: [
        "Christ University has more than one campus in Bangalore, and they are far apart in city traffic. This page is about the Bannerghatta Road campus. Look at the address on your admission letter before you book a hotel or a cab, because arriving at the wrong gate on the morning of a selection process is hard to recover from.",
      ],
    },
    {
      heading: "Admission and selection days",
      paragraphs: [
        "Families often fly or take a night train in, spend a day on campus and leave the next evening. One night before the appointment is the sensible minimum. It gives the student a night's sleep and leaves room for a late train.",
        "On the morning itself, leave earlier than the map suggests. The route follows Bannerghatta Road, which is slow when offices and schools open. If only one of you is needed on campus, the other can stay back in the room, since the hotel is a simple cab ride away.",
      ],
      bullets: [
        "Carry originals and two sets of photocopies of mark sheets, ID and photographs.",
        "Use the desk and Wi-Fi in your room to check the application portal the night before.",
        "Keep the university's helpline number on both phones.",
      ],
    },
    {
      heading: "Moving in, and coming back to visit",
      paragraphs: [
        "Settling a student into a hostel or a shared flat takes longer than one afternoon. There are buckets, bedsheets and a SIM card to buy, and forms that need one more signature. Staying two or three nights nearby lets you do this without rushing, and Royal Meenakshi Mall on Bannerghatta Road covers most of the shopping.",
        "Later in the year, parents come for a weekend, a performance or a graduation. A room by the lake gives the family a place to sit and talk, which a hostel lobby does not. The student can come over for a meal from room service and a break from the mess.",
      ],
    },
    {
      heading: "Why parents pick a hotel near Christ University on Bannerghatta Road",
      paragraphs: [
        "Safety usually comes first when you travel with a student. The hotel has CCTV, a fire safety system and staff at the front desk through the night. It is in a residential layout and not on the highway, so you can take a short walk by the lake in the morning. There is a lift too, which helps when grandparents join the trip.",
      ],
    },
  ],
  faqHeading: "Questions from parents and students",
  faqs: [
    { question: "Can a student stay alone the night before a selection test?", answer: "Please message us before booking if the student is under 18, so we can tell you what is required. Adults can check in with valid ID." },
    { question: "How do we reach the Bannerghatta Road campus from the hotel?", answer: "Take an app cab or auto along Bannerghatta Road. It is about 10 to 12 minutes in normal traffic, so allow extra on a weekday morning." },
    { question: "Is there a room with two beds?", answer: "Yes, two room types have two single beds: Premium Twin Lake View and Deluxe Twin Partial Lake View." },
    { question: "Can we leave the car at the hotel and take a cab to campus?", answer: "Yes. The hotel has its own parking, and many visitors find a cab easier than looking for a space near the campus." },
    { question: "Is there a mall nearby for hostel shopping?", answer: "Royal Meenakshi Mall is about 8 to 10 minutes by car from the hotel, on Bannerghatta Road." },
  ],
  related: [
    { key: "iimb", text: "Also visiting IIM Bangalore? Read the tips for exams and interviews." },
    { key: "meenakshiMall", text: "Hostel shopping to do? See what a trip to the mall looks like from here." },
  ],
};
