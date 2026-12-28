import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/faq";

/** Click-to-open questions. Native <details>, so every answer is in the HTML and works without JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => (
        <details key={faq.question} open={i === 0} className="group border border-charcoal/15 bg-white shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 transition hover:bg-charcoal/5 sm:p-6 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-[1.15rem] sm:text-[1.3rem] font-normal leading-snug text-sage">{faq.question}</h3>
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-charcoal/15 bg-hotel-cream text-sage transition-transform duration-300 group-open:rotate-180 group-open:bg-sage group-open:text-white"
              aria-hidden="true"
            >
              <ChevronDown size={16} />
            </span>
          </summary>
          <p className="border-t border-charcoal/10 px-5 pb-6 pt-4 font-body text-[1rem] leading-[1.65] text-charcoal sm:px-6">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
