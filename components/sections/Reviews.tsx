import { hotel } from "@/lib/hotel";
import type { Review } from "@/lib/reviews";

/** Real Google reviews. Shows nothing until reviews are added in lib/reviews.ts. */
export function Reviews({ items }: { items: Review[] }) {
  if (items.length === 0) return null;

  return (
    <section className="bg-offwhite py-16 md:py-24 border-t border-charcoal/10" id="reviews">
      <div className="section-shell">
        <h2 className="font-display text-[2rem] md:text-[2.75rem] font-normal leading-[1.15] text-sage">What guests say on Google</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((review) => (
            <figure key={`${review.name}-${review.month}`} className="bg-white border border-charcoal/10 p-6 sm:p-7 shadow-sm">
              <blockquote className="font-body text-[1.05rem] leading-[1.65] text-charcoal">{review.text}</blockquote>
              <figcaption className="mt-4 font-nav text-[0.8rem] text-sage">{review.name}, {review.month}</figcaption>
            </figure>
          ))}
        </div>
        <a
          href={hotel.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-[44px] items-center font-nav text-[0.85rem] font-semibold text-sage underline underline-offset-4"
        >
          Read all reviews on Google
        </a>
      </div>
    </section>
  );
}
