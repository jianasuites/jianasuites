import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { h2Class } from "@/components/landing/LandingPage";
import { ContactCta } from "@/components/ui/ContactCta";
import { FaqList } from "@/components/ui/FaqList";
import { FaqSearch } from "@/components/ui/FaqSearch";
import { JsonLd } from "@/components/ui/JsonLd";
import { heroTextClass, PageHero } from "@/components/ui/PageHero";
import { faqGroupLinks, faqGroups } from "@/lib/faq";
import { hotel } from "@/lib/hotel";
import { pageMetadata } from "@/lib/metadata";
import { lastUpdatedText, pages } from "@/lib/pages";
import { faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  page: pages.faq,
  title: "Jiana Suites FAQ: Location, Nearby Places, Rooms & Policies",
  description:
    "Answers about staying at Jiana Suites, JP Nagar 7th Phase: distance to Apollo, Fortis and IIM, lake view rooms, parking, check-in and booking.",
});

export default function FaqPage() {
  return (
    <PageShell>
      <JsonLd data={faqSchema(faqGroups.flatMap((group) => group.faqs))} />
      <PageHero trail={[pages.faq]} eyebrow="FAQ" h1="Questions About Staying at Jiana Suites, JP Nagar">
        <p className={heroTextClass}>
          Jiana Suites is a {hotel.category} with {hotel.roomCount} rooms in Lakshmi Layout, JP Nagar 7th Phase, Bangalore,
          opposite Arekere Lake. It has king, queen and twin rooms, most with a lake view, along with parking, free Wi-Fi, a
          lift and a front desk that is open 24 hours. Bannerghatta Road is a few minutes away by car.
        </p>
        <p className="mt-4 font-nav text-[0.8rem] text-offwhite/80">Last updated: {lastUpdatedText(pages.faq.href)}</p>
      </PageHero>

      <div className="bg-offwhite py-14 md:py-20">
        <div className="section-shell max-w-3xl">
          <nav aria-label="Question groups">
            <ul className="mb-10 flex flex-wrap gap-x-6 gap-y-1 font-nav text-[0.9rem]">
              {faqGroups.map((group) => (
                <li key={group.id}>
                  <a href={`#${group.id}`} className="inline-flex min-h-[44px] items-center text-sage underline underline-offset-4">{group.heading}</a>
                </li>
              ))}
            </ul>
          </nav>
          <FaqSearch />

          {faqGroups.map((group) => (
            <section key={group.id} id={group.id} data-faq-group className="mt-12 scroll-mt-28">
              <h2 className={`${h2Class} mb-6`}>{group.heading}</h2>
              <FaqList faqs={group.faqs} />
              <p className="mt-5 font-body text-[1.05rem] text-charcoal">
                Read more:{" "}
                {faqGroupLinks(group).map((page, i) => (
                  <span key={page.href}>
                    {i > 0 ? ", " : null}
                    <Link href={page.href} className="text-sage underline underline-offset-4">{page.label}</Link>
                  </span>
                ))}
              </p>
            </section>
          ))}
        </div>
      </div>

      <ContactCta heading="Did not find your answer?" text="Ask us on WhatsApp." message="Hi, I have a question about staying at Jiana Suites." />
    </PageShell>
  );
}
