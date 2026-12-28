import Link from "next/link";
import { clock, hotel, minutes, rupees, say } from "@/lib/hotel";
import { pages } from "@/lib/pages";

const facts = [
  { label: "Price", value: say`From ${rupees(hotel.priceFrom)} per night` },
  { label: "Breakfast", value: hotel.breakfast?.text },
  { label: "Check-in and check-out", value: say`${clock(hotel.checkIn)} and ${clock(hotel.checkOut)}` },
  { label: "Parking", value: "At the hotel" },
  { label: "Apollo Hospital", value: say`About ${minutes("apollo")} min by car` },
  { label: "Fortis Hospital", value: say`About ${minutes("fortis")} min by car` },
  { label: "Google rating", value: `${hotel.googleRating.value} from ${hotel.googleRating.reviews} reviews`, note: `Checked ${hotel.googleRating.checked}` },
].filter((fact) => fact.value);

/** Strip of confirmed facts on the homepage. */
export function GoodToKnow() {
  return (
    <section className="bg-offwhite py-14 md:py-16 border-t border-charcoal/10" id="good-to-know">
      <div className="section-shell">
        <h2 className="font-display text-[1.65rem] md:text-[2rem] font-normal text-sage">Good to know</h2>
        <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="border-t border-charcoal/20 pt-4">
              <dt className="font-nav text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-sage/80">{fact.label}</dt>
              <dd className="mt-1.5 font-body text-[1.1rem] text-charcoal">
                {fact.value}
                {fact.note ? <span className="block text-[0.9rem] text-charcoal/75">{fact.note}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
        <Link href={pages.faq.href} className="mt-6 inline-flex min-h-[44px] items-center font-nav text-[0.85rem] font-semibold text-sage underline underline-offset-4 hover:text-charcoal transition">
          See all questions
        </Link>
      </div>
    </section>
  );
}
