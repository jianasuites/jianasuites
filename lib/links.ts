import { hotel } from "@/lib/hotel";

/** Booking engine link with UTM tags, so bookings can be traced to the page and room they came from. */
export function bookingHref(path: string, room?: string) {
  const params = new URLSearchParams({
    utm_source: "jianasuites.com",
    utm_medium: "website",
    utm_campaign: path === "/" ? "home" : path.slice(1).replace(/\//g, "-"),
  });
  if (room) params.set("utm_content", room);
  return `${hotel.bookingUrl}?${params}`;
}

export const whatsappHref = (message: string) => `${hotel.whatsapp}?text=${encodeURIComponent(message)}`;
