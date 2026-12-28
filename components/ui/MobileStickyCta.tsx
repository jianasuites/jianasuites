import { CalendarCheck } from "lucide-react";
import { BookNowLink } from "@/components/ui/ActionLinks";

export function MobileStickyCta() {
  return (
    <div
      className="fixed z-40 md:hidden"
      style={{
        bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))",
        right: "calc(1rem + env(safe-area-inset-right, 0px))",
      }}
    >
      <BookNowLink className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-sage text-white px-5 py-3 shadow-2xl border border-white/20 font-nav text-xs font-bold tracking-[0.12em] uppercase transition hover:bg-charcoal active:scale-95">
        <CalendarCheck size={18} aria-hidden="true" />
        <span>Book Now</span>
      </BookNowLink>
    </div>
  );
}
