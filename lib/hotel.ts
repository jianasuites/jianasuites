// Single source of truth for every hotel fact on the site: pages, FAQs, schema and llms.txt.
//
// TODO means the hotel has not confirmed the fact yet. Anything that depends on a TODO is hidden
// everywhere until it is filled in here. Never replace a TODO with a guess.
// Facts typed Fact<string> are shown as written, so write a complete sentence ending in a full stop,
// unless the comment beside the fact gives a different format.
const TODO = null;
type Fact<T> = T | null;

/** Drive time in minutes by car, as [shortest, longest]. */
type Drive = Fact<[number, number]>;

type RoomFacts = {
  view: "Lake view" | "Partial lake view" | null;
  sizeSqFt: Fact<number>;
  maxGuests: Fact<number>;
  priceFrom: Fact<number>; // rupees per night
};

export const hotel = {
  name: "Jiana Suites",
  brandName: "Jiana Suites — Luxury Living",
  category: "3-star hotel",
  starRating: 3,
  roomCount: 20, // confirm with the hotel
  streetAddress: "435, 8th Cross Road, Lakshmi Layout, JP Nagar 7th Phase, Arekere",
  city: "Bangalore",
  region: "Karnataka",
  postalCode: "560076",
  geo: { latitude: 12.891588, longitude: 77.58837 }, // matches the Google Business Profile
  phone: "+91 99000 75360",
  email: "jianasuites@gmail.com",
  whatsapp: "https://wa.me/919900075360",
  googleMapsUrl: "https://share.google/aIw6XpRSXR6PKLpzZ",
  bookingUrl:
    "https://www.secure-booking-engine.com/accounts/OKq8Oq_4LFOPkcNeHW0iVw/properties/e_bSVNwWhJanEzdleGo_xw/booking-engine/web/source/4wsctBw6Oq6j-g9XuxeRzQ/",
  instagram: "https://www.instagram.com/jianasuites",
  youtube: "https://www.youtube.com/@jianasuites",
  facebook: "https://www.facebook.com/share/1By2WPAfo5/",
  // Fill in the real page URL (facebook.com/<page name>) and it is added to the Hotel schema.
  facebookPage: TODO as Fact<string>,
  // Booking.com, Agoda and Tripadvisor listing URLs, for the Hotel schema.
  listingUrls: [] as string[],
  googleRating: { value: "4.9", reviews: 39, checked: "28 December 2026" },

  checkIn: TODO as Fact<string>, // 24-hour time, for example "14:00"
  checkOut: TODO as Fact<string>, // 24-hour time, for example "11:00"
  breakfast: TODO as Fact<{ included: boolean; text: string }>,
  airConditioning: TODO as Fact<{ allRooms: boolean; text: string }>,
  priceFrom: TODO as Fact<number>, // lowest direct price per night, rupees
  priceTo: TODO as Fact<number>, // highest usual price per night, for the schema price range
  cancellation: TODO as Fact<string>,
  idPolicy: TODO as Fact<string>,
  localIdPolicy: TODO as Fact<string>,
  childPolicy: TODO as Fact<string>,
  petPolicy: TODO as Fact<{ allowed: boolean; text: string }>,
  couplePolicy: TODO as Fact<string>,
  visitorPolicy: TODO as Fact<string>,
  wheelchairAccess: TODO as Fact<string>,
  airportPickup: TODO as Fact<string>,

  // Further facts the FAQ page needs.
  earlyCheckIn: TODO as Fact<string>,
  lateCheckIn: TODO as Fact<string>,
  weeklyRate: TODO as Fact<string>,
  monthlyRate: TODO as Fact<string>,
  cabHelp: TODO as Fact<string>,
  gstAndCompanyRates: TODO as Fact<string>,
  groupBooking: TODO as Fact<string>,
  walkableFood: TODO as Fact<string>,
  nearestMetro: TODO as Fact<string>,
  airportDistance: TODO as Fact<string>,
  railwayDistance: TODO as Fact<string>,
  extraBed: TODO as Fact<string>,
  roomServiceHours: TODO as Fact<string>,
  parkingCost: TODO as Fact<string>,
  laundry: TODO as Fact<string>,
  paymentMethods: TODO as Fact<string>,
  directBookingBenefit: TODO as Fact<string>,

  rooms: {
    "premium-king-lake-view-room": { view: "Lake view", sizeSqFt: TODO, maxGuests: TODO, priceFrom: TODO },
    "premium-king-partial-lake-view-room": { view: "Partial lake view", sizeSqFt: TODO, maxGuests: TODO, priceFrom: TODO },
    "premium-twin-lake-view-room": { view: "Lake view", sizeSqFt: TODO, maxGuests: TODO, priceFrom: TODO },
    "deluxe-twin-partial-lake-view-room": { view: "Partial lake view", sizeSqFt: TODO, maxGuests: TODO, priceFrom: TODO },
    "deluxe-queen-room": { view: null, sizeSqFt: TODO, maxGuests: TODO, priceFrom: TODO },
    "deluxe-queen-lake-view-room": { view: "Lake view", sizeSqFt: TODO, maxGuests: TODO, priceFrom: TODO },
  } satisfies Record<string, RoomFacts> as Record<RoomSlug, RoomFacts>,

  // Confirm all of these in real traffic.
  drives: {
    bannerghattaRoad: { place: "Bannerghatta Road", minutes: [3, 3] },
    brigadeMillennium: { place: "Brigade Millennium", minutes: [6, 6] },
    apollo: { place: "Apollo Hospital, Bannerghatta Road", minutes: [8, 8] },
    fortis: { place: "Fortis Hospital, Bannerghatta Road", minutes: [8, 8] },
    meenakshiMall: { place: "Royal Meenakshi Mall", minutes: [8, 10] },
    iimb: { place: "IIM Bangalore", minutes: [10, 12] },
    christ: { place: "Christ University, Bannerghatta Road campus", minutes: [10, 12] },
    mlr: { place: "MLR Convention Centre, JP Nagar", minutes: TODO },
    nationalPark: { place: "Bannerghatta National Park", minutes: TODO },
    jayadeva: { place: "Jayadeva Hospital", minutes: TODO },
    nimhans: { place: "NIMHANS", minutes: TODO },
    gopalanMall: { place: "Gopalan Innovation Mall", minutes: TODO },
    vegaCity: { place: "Vega City Mall", minutes: TODO },
    hulimavuMetro: { place: "Hulimavu metro station, Pink Line", minutes: TODO },
    iimbMetro: { place: "IIMB metro station, Pink Line", minutes: TODO },
  } satisfies Record<string, { place: string; minutes: Drive }> as Record<DriveKey, { place: string; minutes: Drive }>,
};

export type RoomSlug =
  | "premium-king-lake-view-room"
  | "premium-king-partial-lake-view-room"
  | "premium-twin-lake-view-room"
  | "deluxe-twin-partial-lake-view-room"
  | "deluxe-queen-room"
  | "deluxe-queen-lake-view-room";

export type DriveKey =
  | "bannerghattaRoad" | "brigadeMillennium" | "apollo" | "fortis" | "meenakshiMall" | "iimb" | "christ"
  | "mlr" | "nationalPark" | "jayadeva" | "nimhans" | "gopalanMall" | "vegaCity"
  | "hulimavuMetro" | "iimbMetro";

export const fullAddress = `${hotel.streetAddress}, ${hotel.city} ${hotel.postalCode}, ${hotel.region}`;
export const telHref = `tel:${hotel.phone.replace(/\s+/g, "")}`;

/** "8" or "10 to 12", or null while the drive time is a TODO. */
export function minutes(key: DriveKey): string | null {
  const range = hotel.drives[key].minutes;
  if (!range) return null;
  return range[0] === range[1] ? `${range[0]}` : `${range[0]} to ${range[1]}`;
}

/** "an 8 minute drive" or "a 10 to 12 minute drive", or null while the drive time is a TODO. */
export function aDrive(key: DriveKey): string | null {
  const text = minutes(key);
  return text && `${/^(8|11|18)\b/.test(text) ? "an" : "a"} ${text} minute drive`;
}

/** Template tag that gives null when any inserted fact is still a TODO, so the sentence is hidden. */
export function say(strings: TemplateStringsArray, ...facts: (string | number | null)[]): string | null {
  if (facts.some((fact) => fact === null)) return null;
  return strings.reduce((text, part, i) => text + facts[i - 1] + part);
}

export function rupees(amount: number | null): string | null {
  return amount === null ? null : `₹${amount.toLocaleString("en-IN")}`;
}

/** "2 pm" from "14:00". */
export function clock(time: string | null): string | null {
  if (!time) return null;
  const [hours, mins] = time.split(":").map(Number);
  return `${hours % 12 || 12}${mins ? `:${String(mins).padStart(2, "0")}` : ""} ${hours < 12 ? "am" : "pm"}`;
}

export const confirmed = (items: (string | null)[]): string[] => items.filter((item): item is string => item !== null);
