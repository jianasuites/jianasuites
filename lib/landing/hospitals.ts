import { hotel } from "@/lib/hotel";
import type { LandingContent } from "./types";

export const hospitalsPage: LandingContent = {
  key: "hospitals",
  title: "Hotel Near Apollo & Fortis Hospital, Bannerghatta Road",
  description:
    "Hotel rooms 8 min by car from Apollo and Fortis, Bannerghatta Road. Lift, 24-hour front desk, power backup and twin rooms for attendants. Book direct.",
  h1: "Hotel Near Apollo and Fortis Hospital, Bannerghatta Road",
  eyebrow: "Medical stays",
  heroImage: { src: "/images/twin-room-desk-and-seating-jiana-suites.webp", width: 1280, height: 960, alt: "Twin room with two single beds, a desk and a seating corner at Jiana Suites" },
  answer:
    "Jiana Suites is a hotel near Apollo Hospital, Bannerghatta Road, and Fortis Hospital on the same road. Each is about an 8 minute drive away. It is a drive and not a walk, so plan on a cab or auto. The hotel has a lift, power backup, twin rooms and a 24-hour front desk.",
  drives: ["apollo", "fortis", "bannerghattaRoad", "jayadeva", "nimhans"],
  rooms: {
    heading: "Rooms for patients and attendants",
    picks: [
      { slug: "deluxe-twin-partial-lake-view-room", text: "Two single beds for relatives taking turns at the bedside, with separate beds for the long haul." },
      { slug: "premium-twin-lake-view-room", text: "Two single beds and a lake view, for a patient and one attendant before or after treatment." },
      { slug: "deluxe-queen-room", text: "A simple queen room for one attendant who is at the hospital most of the day." },
    ],
  },
  sections: [
    {
      heading: "Choosing between hotels near Apollo Hospital, Bannerghatta Road",
      paragraphs: [
        "There are rooms within walking distance of both hospitals, and for some families that matters more than anything else. If the patient needs someone at the bedside within minutes, look there first.",
        "We are the other kind of choice. You trade a short cab ride for a residential street opposite a lake, where an attendant coming off a night shift can sleep in the daytime. The lift means nobody has to climb stairs after a procedure, and the hotel has power backup for cuts.",
        hotel.wheelchairAccess ?? "If the patient uses a wheelchair or walks with difficulty, call before you book and tell us what they need, so we can answer honestly about the entrance and the bathroom.",
      ],
    },
    {
      heading: "Arriving early, late or straight from the ward",
      paragraphs: [
        "Admissions and discharges do not follow hotel timings. The front desk is staffed 24 hours, so there is someone to let you in at two in the morning.",
        hotel.earlyCheckIn ?? "For an early check-in, message us the evening before with your arrival time. It depends on whether a room is free, so wait for our reply before you count on it.",
        "If admission is on the day you travel, go to the hospital first with a small bag and come to the hotel once the patient is settled.",
      ],
    },
    {
      heading: "Meals between visiting hours",
      paragraphs: [
        "Room service is available, which helps on days when nobody has the energy to go out. Each room has a kettle with tea and coffee, and drinking water. If the patient is on a special diet, ask the hospital dietician what is allowed and tell us before you order.",
        hotel.breakfast?.text ?? null,
      ],
    },
    {
      heading: "When the stay gets longer",
      paragraphs: [
        "A two-day visit can become two weeks. You can extend if rooms are available, so tell the front desk as soon as the doctor mentions a new date. For anything beyond a week, ask for a long-stay rate before you pay night by night.",
      ],
      bullets: [
        "Keep reports, prescriptions, insurance papers and ID in one folder, and photograph each page.",
        "Agree on a rota so one person does not cover every night.",
        "Allow more than 8 minutes at peak hours, when Bannerghatta Road slows down.",
        "Save the hotel's map pin on every attendant's phone for late cab rides.",
      ],
    },
  ],
  faqHeading: "Questions from patients' families",
  faqs: [
    { question: "How do we get from the hotel to Apollo or Fortis?", answer: "By app cab or auto. Allow about 8 minutes in normal traffic, and longer in the morning and evening rush. Walking is not practical with a patient." },
    { question: "How many attendants can share a room?", answer: "A twin room has two single beds, so two attendants can share with a bed each. For a larger family, book two rooms and message us so we know you are together." },
    { question: "Is there a lift for someone who has just had surgery?", answer: "Yes, the building has a lift. Tell us when you book if the patient should not walk far." },
    { question: "Can someone open the door if we return from the hospital at night?", answer: "Yes. The front desk is open 24 hours, so you can come and go at any time." },
    { question: "What if the hospital changes the discharge date?", answer: "Tell the front desk the same day. We extend your stay if rooms are available, and the earlier we know, the better the chance of keeping the same room." },
    { question: "Can we get hot water at any time?", answer: "Yes. Hot water runs 24 hours, so an attendant can shower at any hour after a shift at the bedside." },
  ],
  related: [
    { key: "monthly", text: "Treatment running into weeks? See how weekly and monthly stays work." },
    { key: "arekere", text: "Find food, shops and transport on the Bannerghatta Road side of Arekere." },
  ],
};
