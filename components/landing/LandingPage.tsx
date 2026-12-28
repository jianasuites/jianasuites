import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { Reviews } from "@/components/sections/Reviews";
import { BookNowLink, WhatsAppLink } from "@/components/ui/ActionLinks";
import { ContactCta } from "@/components/ui/ContactCta";
import { DistanceTable } from "@/components/ui/DistanceTable";
import { FaqList } from "@/components/ui/FaqList";
import { HotelMap } from "@/components/ui/HotelMap";
import { JsonLd } from "@/components/ui/JsonLd";
import { heroTextClass, PageHero } from "@/components/ui/PageHero";
import { RoomCard } from "@/components/ui/RoomCard";
import { RoomTour } from "@/components/ui/RoomTour";
import type { Faq } from "@/lib/faq";
import { confirmed } from "@/lib/hotel";
import type { LandingContent } from "@/lib/landing/types";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { reviews } from "@/lib/reviews";
import { getRoom } from "@/lib/rooms";
import { roomTour } from "@/lib/room-tour";
import { faqSchema, roomTourSchema } from "@/lib/schema";

export const landingMetadata = (content: LandingContent) =>
  pageMetadata({ page: pages[content.key], title: content.title, description: content.description });

export const h2Class = "font-display text-[2rem] md:text-[2.75rem] font-normal leading-[1.15] text-sage";
export const bodyClass = "font-body text-[1.05rem] md:text-[1.1rem] leading-[1.7] text-charcoal";

export function LandingPage({ content }: { content: LandingContent }) {
  const page = pages[content.key];
  const faqs = content.faqs.filter((faq): faq is Faq => faq.answer !== null);
  const review = reviews.find((r) => r.page === content.key);
  const message = `Hi, I'd like to ask about a stay at Jiana Suites (${page.label}).`;

  return (
    <PageShell>
      <JsonLd data={faqSchema(faqs)} />
      {content.tour ? <JsonLd data={roomTourSchema()} /> : null}

      <PageHero trail={[page]} eyebrow={content.eyebrow} h1={content.h1} image={content.heroImage}>
        <p className={heroTextClass}>{content.answer}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <BookNowLink className="btn-lakeside-white min-h-[44px]" />
          <WhatsAppLink
            message={message}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/70 px-6 py-3 font-nav text-[0.75rem] font-bold uppercase tracking-[0.14em] text-white hover:bg-white/10 transition"
          >
            Ask on WhatsApp
          </WhatsAppLink>
        </div>
      </PageHero>

      <section className="bg-hotel-cream py-16 md:py-20">
        <div className="section-shell max-w-3xl">
          <h2 className={h2Class}>Drive times from the hotel</h2>
          <DistanceTable places={content.drives} tone="light" className="mt-8" />
        </div>
      </section>

      <section className="bg-hotel-cream py-16 md:py-24 border-t border-charcoal/10">
        <div className="section-shell">
          <h2 className={`${h2Class} max-w-3xl`}>{content.rooms.heading}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {content.rooms.picks.map((pick) => (
              <RoomCard key={pick.slug} room={getRoom(pick.slug)} text={pick.text} />
            ))}
          </div>
          <Link href={pages.rooms.href} className="mt-8 inline-flex min-h-[44px] items-center font-nav text-[0.85rem] font-semibold text-sage underline underline-offset-4">
            Compare all six rooms
          </Link>
        </div>
      </section>

      <div className="bg-offwhite border-t border-charcoal/10 py-16 md:py-24">
        <div className="section-shell max-w-3xl space-y-14">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className={h2Class}>{section.heading}</h2>
              <div className={`mt-5 space-y-5 ${bodyClass}`}>
                {confirmed(section.paragraphs ?? []).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets ? (
                  <ul className="list-disc space-y-3 pl-6 marker:text-sage">
                    {confirmed(section.bullets).map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
          {content.tour ? (
            <section>
              <h2 className={h2Class}>{roomTour.title}</h2>
              <p className={`mt-5 mb-6 ${bodyClass}`}>{roomTour.description}</p>
              <RoomTour />
            </section>
          ) : null}
          {content.map ? (
            <section>
              <h2 className={`${h2Class} mb-6`}>Find us on the map</h2>
              <HotelMap />
            </section>
          ) : null}
        </div>
      </div>

      <section className="bg-offwhite py-16 md:py-24 border-t border-charcoal/10" id="faq">
        <div className="section-shell max-w-3xl">
          <h2 className={`${h2Class} mb-10`}>{content.faqHeading}</h2>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <Reviews items={review ? [review] : []} />

      <section className="bg-hotel-cream py-16 md:py-20 border-t border-charcoal/10">
        <div className="section-shell grid gap-6 md:grid-cols-2">
          {content.related.map((related) => (
            <Link
              key={related.key}
              href={pages[related.key].href}
              className="group block bg-white border border-charcoal/10 p-6 sm:p-7 shadow-sm transition hover:shadow-md"
            >
              <h2 className="font-display text-[1.35rem] md:text-[1.6rem] font-normal leading-[1.25] text-sage group-hover:underline underline-offset-4">
                {pages[related.key].label}
              </h2>
              <p className={`mt-3 ${bodyClass}`}>{related.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <ContactCta heading="Book your room direct" text="No booking fee. Choose your dates online, or send them to us and we will reply with what is free." message={message} />
    </PageShell>
  );
}
