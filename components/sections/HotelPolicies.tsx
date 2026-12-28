import { clock, hotel } from "@/lib/hotel";

const policies = [
  { label: "Check-in", value: hotel.checkIn && `From ${clock(hotel.checkIn)}` },
  { label: "Check-out", value: hotel.checkOut && `By ${clock(hotel.checkOut)}` },
  { label: "Cancellation", value: hotel.cancellation },
  { label: "ID at check-in", value: hotel.idPolicy },
  { label: "Children", value: hotel.childPolicy },
  { label: "Pets", value: hotel.petPolicy?.text },
  { label: "Visitors", value: hotel.visitorPolicy },
].filter((policy) => policy.value);

/** Shows confirmed policies only, and nothing at all until there is one. */
export function HotelPolicies() {
  if (policies.length === 0) return null;

  return (
    <section id="policies" className="bg-offwhite py-20 md:py-28 border-t border-charcoal/10">
      <div className="section-shell">
        <h2 className="text-center font-display text-[2rem] md:text-[3rem] font-normal leading-[1.15] text-sage">Policies</h2>
        <dl className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          {policies.map((policy) => (
            <div key={policy.label} className="border border-charcoal/15 bg-white p-5 sm:p-6 shadow-sm">
              <dt className="font-nav text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-sage/80">{policy.label}</dt>
              <dd className="mt-2 font-body text-[1rem] leading-[1.6] text-charcoal">{policy.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
