import { Navigation } from "lucide-react";
import { fullAddress, hotel, telHref } from "@/lib/hotel";

// The pin sits on the exact coordinates in lib/hotel.ts, with the hotel's name as its label.
const { latitude, longitude } = hotel.geo;
const mapEmbedUrl = `https://www.google.com/maps?q=${latitude},${longitude}(${encodeURIComponent(hotel.name)})&z=16&output=embed`;

export function HotelMap() {
  return (
    <div>
      <div className="overflow-hidden rounded-sm border border-charcoal/20 shadow-xl">
        <iframe
          title="Google Map to Jiana Suites"
          src={mapEmbedUrl}
          className="aspect-[5/4] w-full border-0 bg-offwhite"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="mt-6 border border-charcoal/15 bg-hotel-cream p-5 sm:p-7 text-sage shadow-xl">
        <address className="not-italic">
          <p className="eyebrow text-[0.7rem] text-sage/80">Address</p>
          <p className="mt-2.5 font-display text-[1.25rem] leading-snug text-sage">{fullAddress}</p>
          <p className="mt-3 font-nav text-[0.85rem] text-charcoal">
            <a href={telHref} data-event="call_click" className="inline-flex min-h-[44px] items-center hover:text-sage transition">
              {hotel.phone}
            </a>
          </p>
          <p className="font-nav text-[0.85rem] text-charcoal">
            <a href={`mailto:${hotel.email}`} className="inline-flex min-h-[44px] items-center hover:text-sage transition">
              {hotel.email}
            </a>
          </p>
        </address>
        <a
          href={hotel.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-event="directions_click"
          className="btn-lakeside min-h-[44px] mt-4 w-full"
        >
          <Navigation size={14} aria-hidden="true" />
          Get Directions
        </a>
      </div>
    </div>
  );
}
