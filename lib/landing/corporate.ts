import { hotel } from "@/lib/hotel";
import type { LandingContent } from "./types";

export const corporatePage: LandingContent = {
  key: "corporate",
  title: "Corporate Stay in South Bangalore | Jiana Suites",
  description:
    "Corporate stays in JP Nagar 7th Phase, South Bangalore: work desk, parking, power backup and free Wi-Fi, 6 min by car from Brigade Millennium.",
  h1: "Corporate Stay in South Bangalore",
  eyebrow: "Business travel",
  heroImage: { src: "/images/room-seating-corner-jiana-suites.webp", width: 1280, height: 720, alt: "Seating corner with two blue chairs, a table and a desk in a room at Jiana Suites" },
  answer:
    "For a corporate stay in Bangalore's south, Jiana Suites has rooms with a work desk and free high-speed Wi-Fi in JP Nagar 7th Phase. Brigade Millennium is about 6 minutes away by car and Bannerghatta Road about 3. The hotel has power backup, parking and a front desk open 24 hours.",
  drives: ["bannerghattaRoad", "brigadeMillennium", "iimb"],
  rooms: {
    heading: "Rooms for business travellers",
    picks: [
      { slug: "premium-king-partial-lake-view-room", text: "A good fit for one person on a work trip: king bed, desk, partial view." },
      { slug: "deluxe-queen-room", text: "For a one-night visit when you leave early and return late." },
      { slug: "deluxe-twin-partial-lake-view-room", text: "For two team members on the same project who are happy to share." },
    ],
  },
  sections: [
    {
      heading: "Offices near the hotel",
      paragraphs: [
        "South Bangalore's offices are spread along Bannerghatta Road and through JP Nagar. Accenture and WeWork JP Nagar are among the workplaces close to us, and Brigade Millennium is about a 6 minute drive. If your client is anywhere on this side of the city, you start the day a few minutes away and not on the wrong side of a flyover.",
        "If your meetings are in Whitefield or near the airport, be realistic. Those are long drives from here, and a hotel on that side will serve you better.",
      ],
    },
    {
      heading: "Set up for a working evening",
      paragraphs: [
        "A business hotel in South Bangalore has to get a few plain things right. The Wi-Fi is high-speed and free, and you can take a call at the desk without sitting on the bed. There is power backup too, so a cut need not end your presentation.",
        "After that, it is about small comforts. There is an iron in the room for tomorrow's shirt, a kettle for the late shift, and room service when you have no wish to go out again. The road outside is residential and faces a lake, so it is quiet when you finally shut the laptop.",
      ],
    },
    {
      heading: "Company rates and invoices",
      paragraphs: [
        hotel.gstAndCompanyRates ?? "If your company needs a tax invoice or a contracted rate, raise it before the first booking. Send us the company name, billing address, the number of room nights you expect in a year and any format your finance team insists on. We will confirm in writing what we can provide.",
        "Travel desks can deal with one contact on WhatsApp or email for every booking, which saves repeating the same details for each traveller.",
      ],
    },
    {
      heading: "Planning a corporate stay in Bangalore for a team",
      bullets: [
        "Tell us the names, dates and arrival times in one message. We have 20 rooms, so early notice helps.",
        "Say who can share a twin room and who needs a room alone.",
        "Send flight numbers for late arrivals, so the front desk knows whom to expect.",
        "Let us know how many cars need parking.",
        "For stays over a week, ask for the long-stay rate and not the nightly one.",
      ],
    },
    {
      heading: "Getting to meetings on time",
      paragraphs: [
        "Bannerghatta Road is slow from about eight to eleven in the morning and again from five to nine in the evening. For a 10 am meeting, double the time your map shows at midnight. A cab booked the night before is safer than hoping for one at half past nine.",
      ],
    },
  ],
  faqHeading: "Questions from business travellers",
  faqs: [
    { question: "Is there a proper desk in the room, or only a side table?", answer: "Rooms have a work desk with a mirror and a power point above it, as well as a small round table with chairs. You can see both in our gallery." },
    { question: "Will the Wi-Fi hold up for video meetings?", answer: "Guests get high-speed Wi-Fi at no charge. If you depend on it for a long session, test it when you arrive and tell the front desk at once if anything is wrong." },
    { question: "Can my company book and pay for me?", answer: "Ask your travel desk to contact us by email or WhatsApp before you arrive, so payment is settled in advance and not at the desk." },
    { question: "What happens if my flight lands after midnight?", answer: "The front desk is open 24 hours. Send us your flight number and we will expect you." },
    { question: "Do you host long projects?", answer: "Yes. Guests on projects can ask for weekly or monthly rates, with daily housekeeping included." },
  ],
  related: [
    { key: "monthly", text: "Posted here for weeks? Compare a long stay with renting a flat." },
    { key: "iimb", text: "Attending a course? See the page for IIM Bangalore visitors." },
  ],
};
