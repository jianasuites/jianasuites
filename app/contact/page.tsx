import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { bodyClass, h2Class } from "@/components/landing/LandingPage";
import { HotelPolicies } from "@/components/sections/HotelPolicies";
import { BookNowLink, WhatsAppLink } from "@/components/ui/ActionLinks";
import { DistanceTable } from "@/components/ui/DistanceTable";
import { HotelMap } from "@/components/ui/HotelMap";
import { heroTextClass, PageHero } from "@/components/ui/PageHero";
import { hotel, telHref } from "@/lib/hotel";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";

export const metadata = pageMetadata({
  page: pages.contact,
  title: "Contact Jiana Suites, JP Nagar 7th Phase, Bangalore",
  description: `Call or WhatsApp Jiana Suites on ${hotel.phone}. Address, map, directions and drive times for our hotel opposite Arekere Lake, JP Nagar 7th Phase.`,
});

const link = "text-sage underline underline-offset-4";

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero trail={[pages.contact]} eyebrow="Contact" h1="Contact Jiana Suites">
        <p className={heroTextClass}>The front desk is open 24 hours. WhatsApp is the easiest way to ask about a room, because you can send your dates in one message.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppLink message="Hi, I have a question about staying at Jiana Suites." className="btn-lakeside-white min-h-[44px]">WhatsApp</WhatsAppLink>
          <a href={telHref} data-event="call_click" className="btn-lakeside-white min-h-[44px]">Call {hotel.phone}</a>
          <BookNowLink className="btn-lakeside-white min-h-[44px]" />
        </div>
      </PageHero>
      <section className="bg-hotel-cream py-16 md:py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className={h2Class}>Finding the hotel</h2>
            <p className={`mt-5 ${bodyClass}`}>
              We are in Lakshmi Layout, across the road from Arekere Lake. Give drivers the layout name and the lake as well
              as the street, because Bangalore has many 8th Cross Roads. For more help, see{" "}
              <Link href={pages.jpNagar.href} className={link}>how to reach us in JP Nagar 7th Phase</Link>.
            </p>
            <DistanceTable tone="light" className="mt-10" />
            <p className={`mt-8 ${bodyClass}`}>
              Have a question first? Most are answered on the <Link href={pages.faq.href} className={link}>FAQ page</Link>.
            </p>
          </div>
          <HotelMap />
        </div>
      </section>
      <HotelPolicies />
    </PageShell>
  );
}
