import { Phone } from "lucide-react";
import { WhatsAppLink } from "@/components/ui/ActionLinks";
import { telHref } from "@/lib/hotel";

export function Enquire() {
  return (
    <section className="bg-hotel-cream py-20 md:py-28 border-t border-charcoal/10" id="enquire">
      <div className="section-shell max-w-3xl text-center">
        <h2 className="font-display text-[2rem] md:text-[3rem] font-normal leading-[1.15] text-sage">Plan Your Stay With Us</h2>
        <p className="mx-auto mt-5 max-w-xl font-body text-[1rem] md:text-[1.125rem] font-normal leading-[1.65] text-charcoal">
          Send us your dates and we will tell you which rooms are free. There is no booking fee when you book direct.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={telHref} data-event="call_click" className="btn-lakeside min-h-[44px]">
            <Phone size={16} aria-hidden="true" />
            Call Us
          </a>
          <WhatsAppLink message="Hi, I'd like to check room availability at Jiana Suites." className="btn-lakeside min-h-[44px]">
            WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
