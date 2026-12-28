import Link from "next/link";
import { WhatsAppLink } from "@/components/ui/ActionLinks";
import { aDrive } from "@/lib/hotel";
import { pages } from "@/lib/pages";

const tiers = [
  {
    title: "Corporate Stays",
    link: pages.corporate.href,
    copy: `Parking and power backup, and rooms with a work desk and free high-speed Wi-Fi. Brigade Millennium is about ${aDrive("brigadeMillennium")}, and Accenture and WeWork JP Nagar are close too.`,
  },
  {
    title: "Medical Visits",
    link: pages.hospitals.href,
    copy: `Apollo and Fortis hospitals on Bannerghatta Road are each about ${aDrive("apollo")}. There are twin rooms for attendants, a lift, power backup and a front desk open 24 hours.`,
  },
  {
    title: "Extended Stays",
    link: pages.monthly.href,
    copy: "Weekly and monthly rates on request, with daily housekeeping, for work postings, relocation and long courses of treatment.",
  },
];

export function RateInfo() {
  return (
    <section className="bg-hotel-cream py-20 md:py-28 border-t border-charcoal/10" id="stay-types">
      <div className="section-shell">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow text-sage text-[0.7rem] md:text-[0.75rem] font-semibold tracking-[0.2em] uppercase leading-none">
            Stay Types
          </p>
          <h2 className="mt-4 font-display text-[2rem] md:text-[3rem] font-normal leading-[1.15] text-sage">
            Made for short breaks, longer stays, and business trips.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.title}
              className="bg-white border border-charcoal/10 p-7 sm:p-8 flex flex-col justify-between shadow-sm"
            >
              <div>
                <h3 className="font-display text-[1.35rem] md:text-[1.65rem] font-normal leading-[1.25] text-sage">
                  {tier.title}
                </h3>
                <p className="mt-4 font-body text-[1rem] leading-[1.65] text-charcoal">
                  {tier.copy}
                </p>
                <Link
                  href={tier.link}
                  className="mt-4 inline-flex min-h-[44px] items-center font-nav text-[0.8rem] font-semibold text-sage underline underline-offset-4 hover:text-charcoal transition"
                >
                  More about {tier.title.toLowerCase()}
                </Link>
              </div>
              <div className="mt-8 pt-6 border-t border-charcoal/10">
                <WhatsAppLink
                  message={`Hi, I'd like to ask about ${tier.title.toLowerCase()} at Jiana Suites.`}
                  className="btn-lakeside min-h-[44px] w-full text-[0.75rem] font-bold tracking-[0.14em] uppercase inline-flex items-center justify-center"
                >
                  Ask About This Stay
                </WhatsAppLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
