import { confirmed, hotel } from "@/lib/hotel";
import type { Faq } from "@/lib/faq";
import { rooms, type Room } from "@/lib/rooms";
import { roomTour } from "@/lib/room-tour";
import { siteUrl } from "@/lib/site";

const context = "https://schema.org";
const hotelId = `${siteUrl}/#hotel`;
const roomId = (room: Room) => `${siteUrl}${room.href}#room`;
const amenity = (name: string) => ({ "@type": "LocationFeatureSpecification", name, value: true });

// Fields whose fact is still a TODO are left out.
export function hotelSchema() {
  return {
    "@context": context,
    "@type": "Hotel",
    "@id": hotelId,
    name: hotel.name,
    alternateName: hotel.brandName,
    description: `${hotel.category} opposite Arekere Lake in JP Nagar 7th Phase, Bangalore, with ${hotel.roomCount} rooms.`,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/jiana-suites-logo.webp`,
    image: [
      "/images/jiana-suites-entrance-sign-jp-nagar.webp",
      "/images/jiana-suites-building-exterior.webp",
      "/images/arekere-lake-view-jiana-suites.webp",
      "/images/premium-king-lake-view-room-jp-nagar.webp",
    ].map((src) => `${siteUrl}${src}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: hotel.streetAddress,
      addressLocality: hotel.city,
      addressRegion: hotel.region,
      postalCode: hotel.postalCode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", ...hotel.geo },
    hasMap: hotel.googleMapsUrl,
    telephone: hotel.phone,
    email: hotel.email,
    starRating: { "@type": "Rating", ratingValue: hotel.starRating },
    numberOfRooms: hotel.roomCount,
    ...(hotel.checkIn && { checkinTime: hotel.checkIn }),
    ...(hotel.checkOut && { checkoutTime: hotel.checkOut }),
    ...(hotel.priceFrom && hotel.priceTo && { priceRange: `₹${hotel.priceFrom} - ₹${hotel.priceTo}` }),
    ...(hotel.petPolicy && { petsAllowed: hotel.petPolicy.allowed }),
    sameAs: [...confirmed([hotel.instagram, hotel.youtube, hotel.facebookPage]), ...hotel.listingUrls],
    amenityFeature: [
      "Free high-speed Wi-Fi", "Parking", "24-hour front desk", "Room service", "Daily housekeeping", "Lift",
      "Power backup", "24-hour hot water", "CCTV", "Fire safety system",
      ...(hotel.breakfast?.included ? ["Breakfast included"] : []),
      ...(hotel.airConditioning?.allRooms ? ["Air conditioning"] : []),
    ].map(amenity),
    containsPlace: rooms.map((room) => ({
      "@type": "HotelRoom", "@id": roomId(room), name: room.name, url: `${siteUrl}${room.href}`,
    })),
  };
}

export function webSiteSchema() {
  return {
    "@context": context,
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: hotel.name,
    url: `${siteUrl}/`,
    inLanguage: "en-IN",
    publisher: { "@id": hotelId },
  };
}

export const roomAmenities = [
  "Smart TV", "Free Wi-Fi", "Work desk", "Hair dryer", "Iron and ironing board", "Tea and coffee kettle",
  "Drinking water", "Towels", "Toiletries",
];

export function roomSchema(room: Room) {
  return {
    "@context": context,
    "@type": "HotelRoom",
    "@id": roomId(room),
    name: room.name,
    description: room.description,
    url: `${siteUrl}${room.href}`,
    image: `${siteUrl}${room.photo.src}`,
    containedInPlace: { "@type": "Hotel", "@id": hotelId, name: hotel.name },
    bed: { "@type": "BedDetails", typeOfBed: room.bed.type, numberOfBeds: room.bed.count },
    ...(room.maxGuests && { occupancy: { "@type": "QuantitativeValue", maxValue: room.maxGuests, unitCode: "C62" } }),
    ...(room.sizeSqFt && { floorSize: { "@type": "QuantitativeValue", value: room.sizeSqFt, unitCode: "FTK" } }),
    amenityFeature: [...(room.view ? [room.view] : []), ...roomAmenities].map(amenity),
    ...(room.priceFrom && {
      offers: {
        "@type": "Offer",
        url: `${siteUrl}${room.href}`,
        priceSpecification: {
          "@type": "UnitPriceSpecification", minPrice: room.priceFrom, priceCurrency: "INR", unitText: "per night",
        },
      },
    }),
  };
}

export function breadcrumbSchema(trail: { href: string; label: string }[]) {
  return {
    "@context": context,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem", position: i + 1, name: item.label, item: `${siteUrl}${item.href}`,
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": context,
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function roomTourSchema() {
  return {
    "@context": context,
    "@type": "VideoObject",
    name: roomTour.title,
    description: roomTour.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${roomTour.id}/maxresdefault.jpg`,
    uploadDate: "2026-09-20T07:35:17Z",
    duration: "PT2M34S",
    embedUrl: `https://www.youtube-nocookie.com/embed/${roomTour.id}`,
    publisher: { "@id": hotelId },
  };
}
