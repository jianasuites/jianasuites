import { BookNowLink, WhatsAppLink } from "@/components/ui/ActionLinks";
import { hotel, telHref } from "@/lib/hotel";

/** Closing Book Now, WhatsApp and call block. */
export function ContactCta({ heading, text, message, room }: { heading: string; text?: string; message: string; room?: string }) {
  return (
    <section className="bg-sage py-16 md:py-20 text-center text-offwhite">
      <div className="section-shell max-w-2xl">
        <h2 className="font-display text-[2rem] md:text-[2.75rem] font-normal leading-[1.15]">{heading}</h2>
        {text ? <p className="mt-4 font-body text-[1.05rem] leading-[1.65] text-offwhite/90">{text}</p> : null}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BookNowLink room={room} className="btn-lakeside-white min-h-[44px]" />
          <WhatsAppLink message={message} room={room} className={outline}>WhatsApp</WhatsAppLink>
          <a href={telHref} data-event="call_click" className={outline}>Call {hotel.phone}</a>
        </div>
      </div>
    </section>
  );
}

const outline =
  "inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/70 px-6 py-3 font-nav text-[0.75rem] font-bold uppercase tracking-[0.14em] text-white hover:bg-white/10 transition";
