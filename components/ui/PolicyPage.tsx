import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/ui/PageHero";
import { fullAddress, hotel, telHref } from "@/lib/hotel";
import { lastUpdatedText, type Page } from "@/lib/pages";

/** Layout for the policy pages. While `draft` is set in lib/pages.ts, a draft note shows under the breadcrumb. */
export function PolicyPage({ page, title, children }: { page: Page; title: string; children: ReactNode }) {
  return (
    <PageShell>
      <PageHero trail={[page]} eyebrow={hotel.name} h1={title}>
        <p className="mt-4 font-nav text-[0.8rem] text-offwhite/80">Last updated: {lastUpdatedText(page.href)}</p>
      </PageHero>
      <div className="bg-offwhite py-12 md:py-20">
        <div className="section-shell max-w-3xl font-body text-[1rem] md:text-[1.075rem] leading-[1.7] text-charcoal [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-sage [&_h2]:[&_h2]:font-display [&_h2]:text-[1.5rem] md:[&_h2]:text-[1.75rem] [&_h2]:font-normal [&_h2]:leading-[1.25] [&_h2]:text-sage [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-[1.2rem] [&_h3]:text-sage [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </div>
    </PageShell>
  );
}

export function PolicyContact() {
  return (
    <address className="not-italic">
      <p>
        {hotel.brandName}
        <br />
        {fullAddress}
        <br />
        Phone: <a href={telHref} data-event="call_click">{hotel.phone}</a>
        <br />
        Email: <a href={`mailto:${hotel.email}`}>{hotel.email}</a>
      </p>
    </address>
  );
}
