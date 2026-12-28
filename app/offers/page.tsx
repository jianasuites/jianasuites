import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { bodyClass, h2Class } from "@/components/landing/LandingPage";
import { BookNowLink } from "@/components/ui/ActionLinks";
import { ContactCta } from "@/components/ui/ContactCta";
import { heroTextClass, PageHero } from "@/components/ui/PageHero";
import { hotel, rupees } from "@/lib/hotel";
import { pageMetadata } from "@/lib/metadata";
import { currentOffers } from "@/lib/offers";
import { pages } from "@/lib/pages";

// Rebuilt at least once an hour, so an offer goes away soon after its end date.
export const revalidate = 3600;

export const metadata = pageMetadata({
  page: pages.offers,
  title: "Book Direct at Jiana Suites, JP Nagar | Current Offers",
  description: "Book your stay at Jiana Suites direct: no booking fee, live prices, and the hotel team on phone and WhatsApp. See current offers and how to book.",
});

const endDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function OffersPage() {
  const offers = currentOffers();

  return (
    <PageShell>
      <PageHero trail={[pages.offers]} eyebrow="Offers" h1="Book Direct at Jiana Suites">
        <p className={heroTextClass}>
          Booking direct means you deal with the hotel itself. There is no booking fee, and the people who answer your message
          are the people who will meet you at the front desk.
        </p>
        {hotel.priceFrom ? (
          <p className="mt-5 font-display text-[1.5rem] text-offwhite">Direct price from {rupees(hotel.priceFrom)} per night</p>
        ) : null}
        <BookNowLink className="btn-lakeside-white min-h-[44px] mt-8" />
      </PageHero>

      <div className="bg-offwhite py-16 md:py-24">
        <div className="section-shell max-w-3xl space-y-14">
          <section>
            <h2 className={h2Class}>Current offers</h2>
            {offers.length > 0 ? (
              <ul className="mt-6 space-y-5">
                {offers.map((offer) => (
                  <li key={offer.title} className="border border-charcoal/10 bg-white p-6 shadow-sm">
                    <h3 className="font-display text-[1.4rem] text-sage">{offer.title}</h3>
                    <p className={`mt-2 ${bodyClass}`}>{offer.text}</p>
                    <p className="mt-3 font-nav text-[0.85rem] font-semibold text-sage">Ends {endDate(offer.endDate)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={`mt-5 ${bodyClass}`}>There is no special offer running today. Book Now shows the live price for your dates.</p>
            )}
          </section>
          <section>
            <h2 className={h2Class}>What you get when you book direct</h2>
            <ul className={`mt-5 list-disc space-y-3 pl-6 marker:text-sage ${bodyClass}`}>
              <li>No booking fee, online, by phone or on WhatsApp.</li>
              <li>You can ask for a named room type and check its view before you pay. See <Link href={pages.rooms.href} className="text-sage underline underline-offset-4">all six rooms</Link>.</li>
              <li>If your plans change, you speak to the hotel and not to a call centre.</li>
              <li>Weekly and monthly rates are quoted directly. See <Link href={pages.monthly.href} className="text-sage underline underline-offset-4">monthly stays</Link>.</li>
              {hotel.directBookingBenefit ? <li>{hotel.directBookingBenefit}</li> : null}
            </ul>
          </section>
          <section>
            <h2 className={h2Class}>How to book</h2>
            <ol className={`mt-5 list-decimal space-y-3 pl-6 marker:text-sage ${bodyClass}`}>
              <li>Press Book Now and choose your dates.</li>
              <li>Pick a room. Lake View in the name means it looks over Arekere Lake.</li>
              <li>Check the price and the cancellation terms shown for your dates, then confirm.</li>
            </ol>
          </section>
        </div>
      </div>
      <ContactCta heading="Prefer to ask first?" text="Send your dates on WhatsApp and we will tell you what is free." message="Hi, I'd like to book direct at Jiana Suites. My dates are:" />
    </PageShell>
  );
}
