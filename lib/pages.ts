import dates from "@/lib/page-dates.json";

// Every page on the site with its link label. `draft` pages wait for the hotel's approval: they show
// a draft note, carry noindex and stay out of the sitemap. Remove `draft` once a page is approved.
// Update the page's date in lib/page-dates.json whenever its content changes: the sitemap, the
// "Last updated" lines and the IndexNow job all read it.
export const pages = {
  home: { href: "/", label: "Home" },
  rooms: { href: "/rooms", label: "Rooms" },
  gallery: { href: "/gallery", label: "Gallery" },
  faq: { href: "/faq", label: "FAQ" },
  contact: { href: "/contact", label: "Contact" },
  offers: { href: "/offers", label: "Book Direct" },
  lake: { href: "/lake-view-hotel-bangalore", label: "Lake View Rooms" },
  hospitals: { href: "/hotel-near-apollo-fortis-hospital-bannerghatta-road", label: "Apollo & Fortis Hospital" },
  jpNagar: { href: "/hotel-in-jp-nagar-7th-phase", label: "JP Nagar 7th Phase" },
  arekere: { href: "/hotel-in-arekere-bannerghatta-road", label: "Arekere & Bannerghatta Road" },
  iimb: { href: "/hotel-near-iim-bangalore", label: "IIM Bangalore" },
  mlr: { href: "/hotel-near-mlr-convention-centre-jp-nagar", label: "MLR Convention Centre" },
  christ: { href: "/hotel-near-christ-university-bannerghatta-campus", label: "Christ University" },
  meenakshiMall: { href: "/hotel-near-royal-meenakshi-mall", label: "Royal Meenakshi Mall" },
  nationalPark: { href: "/hotel-near-bannerghatta-national-park", label: "Bannerghatta National Park" },
  brigade: { href: "/hotel-near-brigade-millennium-jp-nagar", label: "Brigade Millennium" },
  metro: { href: "/hotel-near-hulimavu-iimb-metro", label: "Hulimavu & IIMB Metro", draft: true },
  monthly: { href: "/monthly-stay-bangalore", label: "Monthly Stays" },
  corporate: { href: "/corporate-stay-south-bangalore", label: "Corporate Stays" },
  guide: { href: "/guide", label: "Local Guide", draft: true },
  privacy: { href: "/privacy-policy", label: "Privacy Policy", draft: true },
  cookies: { href: "/cookie-policy", label: "Cookie Policy", draft: true },
  terms: { href: "/terms", label: "Terms", draft: true },
} satisfies Record<string, Page>;

export type Page = { href: string; label: string; draft?: boolean };
export type PageKey = keyof typeof pages;

export const stayMenuLinks: Page[] = [pages.corporate, { ...pages.hospitals, label: "Medical Stays" }, pages.monthly];

export const nearbyLinks: Page[] = [
  pages.lake, pages.jpNagar, pages.arekere, pages.hospitals, pages.iimb, pages.christ,
  pages.mlr, pages.brigade, pages.meenakshiMall, pages.nationalPark,
];

/** Date the page's content last changed, as YYYY-MM-DD. */
export function lastModified(path: string): string {
  const date = (dates as Record<string, string>)[path];
  if (!date) throw new Error(`Add ${path} to lib/page-dates.json`);
  return date;
}

export function lastUpdatedText(path: string): string {
  return new Date(`${lastModified(path)}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}
