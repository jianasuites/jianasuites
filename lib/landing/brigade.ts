import type { LandingContent } from "./types";

export const brigadePage: LandingContent = {
  key: "brigade",
  title: "Hotel Near Brigade Millennium, JP Nagar | Jiana Suites",
  description:
    "Rooms about 6 min by car from Brigade Millennium, JP Nagar 7th Phase. For visiting relatives, family functions and short work trips. Book direct.",
  h1: "Hotel Near Brigade Millennium, JP Nagar 7th Phase",
  eyebrow: "Visiting family",
  heroImage: { src: "/images/room-bed-and-seating-area-jiana-suites.webp", width: 1280, height: 720, alt: "Bed and seating area with two blue chairs in a room at Jiana Suites" },
  answer:
    "Jiana Suites is a hotel near Brigade Millennium, about a 6 minute drive away in the same locality, JP Nagar 7th Phase. It gives visiting relatives their own room and bathroom instead of a mattress in the hall. There are twin, queen and king rooms, a lift, parking and a 24-hour front desk.",
  drives: ["brigadeMillennium", "bannerghattaRoad", "mlr", "meenakshiMall"],
  rooms: {
    heading: "Rooms for visiting relatives",
    picks: [
      { slug: "premium-king-lake-view-room", text: "Give your parents the king bed and the lake." },
      { slug: "premium-twin-lake-view-room", text: "Separate beds for siblings, cousins or grandparents who sleep at different hours." },
      { slug: "deluxe-queen-room", text: "A practical room for a guest who will spend the whole day at your home." },
    ],
  },
  sections: [
    {
      heading: "When the apartment is already full",
      paragraphs: [
        "A new baby, a housewarming, a festival or a wedding brings everyone at once. Two bedrooms do not stretch to eight people, and the guests feel it as much as the hosts. With a room a few minutes away, your relatives spend the day with you and still get a full night's sleep and a bathroom without a queue.",
        "It gives you a break as well. You can clear up after dinner and go to bed without stepping over anyone.",
      ],
    },
    {
      heading: "Booking a room for someone else",
      paragraphs: [
        "You can make the booking on your guests' behalf. Send us their names, phone number and arrival time, and tell us whether you or they will pay.",
        "Your guests will need to show ID when they check in, as at any hotel in India. Ask us which documents are accepted if they are not sure what to bring.",
      ],
      bullets: [
        "Mention older relatives, so we know who will need the lift.",
        "Give each family's arrival day if they are not all coming together.",
        "Share the hotel's map pin and your apartment's block number with the cab driver.",
      ],
    },
    {
      heading: "Why a hotel near Brigade Millennium suits older guests",
      paragraphs: [
        "Grandparents often enjoy the visit and dread the noise. The hotel is on a residential road facing Arekere Lake, so there is somewhere level and green to look at in the morning. Hot water is available at any hour, which matters to people who bathe at five. The lift saves the stairs, and someone is at the front desk all night.",
        "Apollo and Fortis hospitals are both about 8 minutes away by car, which is reassuring to know even if you never need it.",
      ],
    },
    {
      heading: "Moving between the hotel and the apartment",
      paragraphs: [
        "Autos are plentiful for the short trip, and it is quick outside peak hours. If your guests have their own car, they can leave it in the hotel's parking overnight, which saves you asking the security desk for a visitor slot.",
        "MLR Convention Centre is on the Brigade Millennium campus. If the family function is there, the same rooms work for guests who are coming only for the event.",
      ],
    },
    {
      heading: "Short work visits",
      paragraphs: [
        "Not everyone here is visiting family. If you have a day of meetings around JP Nagar, a room with a desk and free Wi-Fi nearby saves a hotel transfer across the city.",
      ],
    },
  ],
  faqHeading: "Questions from hosts and their guests",
  faqs: [
    { question: "How far is Jiana Suites from Brigade Millennium?", answer: "About a 6 minute drive. Both are in JP Nagar 7th Phase." },
    { question: "Can I book rooms for my parents in my own name?", answer: "Yes, but give us the names of the people who will stay, because each adult guest must show ID at check-in." },
    { question: "Can we take two rooms close to each other?", answer: "Ask when you book. It depends on which rooms are free on your dates." },
    { question: "Is there parking for relatives who drive in?", answer: "Yes, the hotel has its own parking. Tell us how many cars to expect." },
    { question: "Can our guests check in while we are at work?", answer: "Yes. The front desk is open 24 hours, so you do not need to be there to receive them." },
  ],
  related: [
    { key: "mlr", text: "Function at the convention centre? Read the page for wedding guests." },
    { key: "jpNagar", text: "See what is around the hotel in JP Nagar 7th Phase." },
  ],
};
