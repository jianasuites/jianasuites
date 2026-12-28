import { aDrive, clock, confirmed, hotel, rupees, say } from "@/lib/hotel";
import { pages, type PageKey } from "@/lib/pages";

export type Faq = { question: string; answer: string };
type FaqGroup = { id: string; heading: string; faqs: Faq[]; links: PageKey[] };

// One entry per sentence. A sentence that needs an unconfirmed fact is null and is left out.
type Draft = { q: string; a: (string | null)[]; keepBareYes?: boolean };

// A question with no confirmed sentences, or with nothing left but "Yes.", is hidden.
function answered(drafts: Draft[]): Faq[] {
  return drafts
    .map(({ q, a, keepBareYes }) => ({ question: q, answer: confirmed(a).join(" "), keepBareYes }))
    .filter(({ answer, keepBareYes }) => answer !== "" && (answer !== "Yes." || keepBareYes))
    .map(({ question, answer }) => ({ question, answer }));
}

const sizes = Object.entries(hotel.rooms).map(([slug, room]) =>
  say`${slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}: ${room.sizeSqFt} sq ft.`,
);
const guests = Object.values(hotel.rooms).map((room) => room.maxGuests);
const maxGuests = guests.every((n) => n !== null) ? Math.max(...(guests as number[])) : null;

const drafts: { id: string; heading: string; links: PageKey[]; faqs: Draft[] }[] = [
  {
    id: "hospitals",
    heading: "Hotels near hospitals",
    links: ["hospitals"],
    faqs: [
      { q: "Is there a hotel near Apollo Hospital, Bannerghatta Road?", a: [say`Yes. Jiana Suites is about ${aDrive("apollo")} from Apollo Hospital on Bannerghatta Road.`, "It has a lift, power backup and a 24-hour front desk."] },
      { q: "Is there a hotel near Fortis Hospital, Bannerghatta Road?", a: [say`Yes. Jiana Suites is about ${aDrive("fortis")} from Fortis Hospital on Bannerghatta Road, on a quiet road opposite Arekere Lake.`] },
      { q: "Can I walk from Jiana Suites to Apollo or Fortis Hospital?", a: ["It is best to go by cab or auto.", say`The drive takes about ${hotel.drives.apollo.minutes?.[0] ?? null} minutes.`] },
      { q: "How far is Jiana Suites from Jayadeva Hospital?", a: [say`Jayadeva Hospital is about ${aDrive("jayadeva")} from the hotel.`] },
      { q: "How far is Jiana Suites from NIMHANS?", a: [say`NIMHANS is about ${aDrive("nimhans")} from the hotel.`] },
      { q: "Is Jiana Suites suitable for patients and their families?", a: ["Yes.", "There is lift access, 24-hour hot water, power backup and room service, and twin rooms for attendants.", hotel.wheelchairAccess] },
      { q: "Can I extend my stay if treatment takes longer?", a: ["Yes, if rooms are available.", "Tell the front desk as early as you can.", hotel.weeklyRate] },
      { q: "Does the hotel arrange a cab to the hospital?", a: [hotel.cabHelp] },
    ],
  },
  {
    id: "colleges-offices",
    heading: "Hotels near colleges and offices",
    links: ["iimb", "christ", "corporate"],
    faqs: [
      { q: "Is there a hotel near IIM Bangalore?", a: [say`Yes. Jiana Suites is about ${aDrive("iimb")} from IIM Bangalore on Bannerghatta Road.`] },
      { q: "Is there a hotel near Christ University, Bannerghatta Road campus?", a: [say`Yes. Jiana Suites is about ${aDrive("christ")} from the Bannerghatta Road campus.`, "Twin rooms suit a parent and student."] },
      { q: "Can I check in early for an exam or interview?", a: [hotel.earlyCheckIn] },
      { q: "Is Jiana Suites good for business travel?", a: ["Yes.", "Rooms have a work desk and high-speed Wi-Fi, and the hotel has power backup and parking."] },
      { q: "Which offices are near Jiana Suites?", a: ["Offices around Bannerghatta Road, Accenture, WeWork JP Nagar and Brigade Millennium are close.", say`Brigade Millennium is about ${aDrive("brigadeMillennium")}.`] },
      { q: "Do you give GST invoices and company rates?", a: [hotel.gstAndCompanyRates] },
    ],
  },
  {
    id: "lakes-malls-events",
    heading: "Hotels near lakes, malls and events",
    links: ["lake", "mlr", "meenakshiMall", "nationalPark"],
    faqs: [
      { q: "Is there a hotel near Arekere Lake?", a: ["Yes.", "Jiana Suites is directly opposite Arekere Lake in JP Nagar 7th Phase, and several rooms have a lake view."] },
      { q: "Is there a hotel near MLR Convention Centre, JP Nagar?", a: ["Yes.", say`Jiana Suites is about ${aDrive("mlr")} from MLR Convention Centre.`] },
      { q: "Can you host wedding guests as a group?", a: [hotel.groupBooking, "The hotel has twin, queen and king rooms."] },
      { q: "Is there a hotel near Royal Meenakshi Mall?", a: [say`Yes. Jiana Suites is about ${aDrive("meenakshiMall")} from Royal Meenakshi Mall.`] },
      { q: "Is there a hotel near Gopalan Innovation Mall?", a: [say`Yes. Jiana Suites is about ${aDrive("gopalanMall")} from Gopalan Innovation Mall.`] },
      { q: "Is there a hotel near Vega City Mall?", a: [say`Yes. Jiana Suites is about ${aDrive("vegaCity")} from Vega City Mall.`] },
      { q: "Is there a hotel near Bannerghatta National Park?", a: ["Yes.", "Jiana Suites is off Bannerghatta Road, on the way to the park.", say`The park is about ${aDrive("nationalPark")} away.`] },
      { q: "What restaurants and cafes are near Jiana Suites?", a: [say`Third Wave Coffee and Royal Meenakshi Mall are about ${hotel.drives.meenakshiMall.minutes?.join(" to ") ?? null} minutes away by car.`, hotel.walkableFood] },
    ],
  },
  {
    id: "location",
    heading: "Location and how to reach",
    links: ["jpNagar", "arekere"],
    faqs: [
      { q: "Where is Jiana Suites located?", a: [`${hotel.streetAddress}, ${hotel.city} ${hotel.postalCode}, opposite Arekere Lake.`] },
      { q: "How far is Jiana Suites from Bannerghatta Road?", a: [say`About ${aDrive("bannerghattaRoad")}.`] },
      { q: "Which metro station is nearest?", a: [hotel.nearestMetro] },
      { q: "How far is Jiana Suites from Bangalore airport?", a: [hotel.airportDistance] },
      { q: "How far is it from KSR Bangalore railway station?", a: [hotel.railwayDistance] },
      { q: "Do you offer airport pickup?", a: [hotel.airportPickup] },
    ],
  },
  {
    id: "rooms",
    heading: "Rooms and lake view",
    links: ["rooms", "lake"],
    faqs: [
      { q: "Which rooms have a full lake view?", a: ["The Premium King Lake View, Premium Twin Lake View and Deluxe Queen Lake View rooms."] },
      { q: "Which rooms have a partial lake view?", a: ["The Premium King Partial Lake View and Deluxe Twin Partial Lake View rooms.", "The Deluxe Queen Room has no lake view."] },
      { q: "How do I make sure I get a lake view room?", a: [`Choose a room with Lake View in its name when you book, or confirm on WhatsApp at ${hotel.phone}.`] },
      { q: "Do you have twin bed rooms?", a: ["Yes.", "There are two: Premium Twin Lake View and Deluxe Twin Partial Lake View."] },
      { q: "Are the rooms air-conditioned?", a: [hotel.airConditioning?.text ?? null] },
      { q: "How big are the rooms?", a: sizes.every((size) => size !== null) ? sizes : [] },
      { q: "How many people can stay in one room?", a: [say`Up to ${maxGuests} guests, depending on the room.`, hotel.extraBed] },
      { q: "What is included in every room?", a: ["Smart TV, Wi-Fi, hair dryer, iron and board, tea and coffee kettle, drinking water, towels and toiletries."] },
    ],
  },
  {
    id: "facilities",
    heading: "Food, parking and facilities",
    links: ["contact"],
    faqs: [
      { q: "Is breakfast included?", a: [hotel.breakfast?.text ?? null] },
      { q: "Is there room service?", a: ["Yes.", hotel.roomServiceHours] },
      { q: "Is parking available?", a: ["Yes, the hotel has its own parking.", hotel.parkingCost] },
      { q: "Is Wi-Fi free?", a: ["Yes, high-speed Wi-Fi is free for guests."] },
      { q: "Is there a lift?", a: ["Yes."], keepBareYes: true },
      { q: "Is there power backup and hot water all day?", a: ["Yes.", "Both power backup and 24-hour hot water are provided."] },
      { q: "Is the hotel safe for women and families?", a: ["The hotel has CCTV, a fire safety system and a front desk that is open 24 hours."] },
      { q: "Is laundry available?", a: [hotel.laundry] },
    ],
  },
  {
    id: "policies",
    heading: "Check-in and hotel rules",
    links: ["contact"],
    faqs: [
      { q: "What time is check-in and check-out?", a: [say`Check-in is from ${clock(hotel.checkIn)} and check-out is by ${clock(hotel.checkOut)}.`] },
      { q: "Can I check in late at night?", a: [hotel.lateCheckIn, "The front desk is open 24 hours."] },
      { q: "What ID do I need?", a: [hotel.idPolicy] },
      { q: "Do you accept guests with a Bangalore local ID?", a: [hotel.localIdPolicy] },
      { q: "Are unmarried couples allowed?", a: [hotel.couplePolicy] },
      { q: "Are children allowed, and do they stay free?", a: [hotel.childPolicy] },
      { q: "Are pets allowed?", a: [hotel.petPolicy?.text ?? null] },
      { q: "Are visitors allowed in the room?", a: [hotel.visitorPolicy] },
    ],
  },
  {
    id: "booking",
    heading: "Price, booking and long stays",
    links: ["offers", "monthly"],
    faqs: [
      { q: "What is the room price at Jiana Suites?", a: [say`Rooms start from ${rupees(hotel.priceFrom)} per night when you book direct.`, "The price changes with the date and room."] },
      { q: "How do I book directly?", a: [`Use Book Now on this site, call ${hotel.phone}, or message the same number on WhatsApp.`, "There is no booking fee."] },
      { q: "What is the cancellation policy?", a: [hotel.cancellation] },
      { q: "Which payment methods do you accept?", a: [hotel.paymentMethods] },
      { q: "Do you have weekly or monthly rates?", a: ["Yes.", "Long-stay and monthly rates are given on request, with daily housekeeping.", hotel.monthlyRate] },
      { q: "Is it cheaper to book direct?", a: [hotel.directBookingBenefit] },
    ],
  },
];

export const faqGroups: FaqGroup[] = drafts
  .map(({ faqs, ...group }) => ({ ...group, faqs: answered(faqs) }))
  .filter((group) => group.faqs.length > 0);

export const faqGroupLinks = (group: FaqGroup) => group.links.map((key) => pages[key]);
