import Link from "next/link";
import { DistanceTable } from "@/components/ui/DistanceTable";
import { HotelMap } from "@/components/ui/HotelMap";
import { nearbyLinks } from "@/lib/pages";

export function Neighborhood() {
  return (
    <section className="bg-sage text-offwhite py-20 md:py-28" id="neighborhood">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="eyebrow text-offwhite/75 text-[0.7rem] md:text-[0.75rem]">Location</p>
          <h2 className="mt-4 font-display text-[2rem] md:text-[3rem] font-normal leading-[1.15] text-offwhite">
            A lake view hotel in JP Nagar, close to Bannerghatta Road
          </h2>
          <p className="mt-6 font-body text-[1rem] md:text-[1.125rem] font-normal leading-[1.65] text-offwhite/85 max-w-xl">
            Hospitals, colleges, offices and malls are a short drive away. Times are for normal traffic, so allow more at
            peak hours.
          </p>

          <DistanceTable className="mt-10" />

          <nav aria-label="Explore the area" className="mt-8">
            <p className="font-nav text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-offwhite/75">Staying near</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-nav text-[0.85rem]">
              {nearbyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="inline-flex min-h-[44px] items-center text-offwhite underline underline-offset-4 decoration-offwhite/40 hover:decoration-offwhite transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <HotelMap />
      </div>
    </section>
  );
}
