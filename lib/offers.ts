// Current direct-booking offers. An offer disappears from /offers after its end date (India time).
// Example: { title: "Stay 3 nights", text: "...", endDate: "2027-01-31" }
export type Offer = { title: string; text: string; endDate: string };

export const offers: Offer[] = [];

export function currentOffers(now = new Date()): Offer[] {
  const today = now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  return offers.filter((offer) => offer.endDate >= today);
}
