import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { BookNowLink, WhatsAppLink } from "@/components/ui/ActionLinks";
import { pages } from "@/lib/pages";

// Next.js adds the noindex tag and the 404 status itself.
export const metadata: Metadata = {
  title: "Page not found | Jiana Suites",
  description: "This page does not exist. Go to the Jiana Suites homepage, rooms, FAQ or contact page.",
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="bg-sage pt-40 pb-24 md:pt-48 md:pb-32 text-center text-offwhite">
        <div className="section-shell max-w-2xl">
          <h1 className="font-display text-[2.4rem] md:text-[3.5rem] leading-tight">Page not found</h1>
          <p className="mt-5 font-body text-[1.15rem] leading-[1.65]">The page may have moved, or the address may have a typing mistake. Try one of these:</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 font-nav text-[1rem]">
            {[pages.home, pages.rooms, pages.faq, pages.contact].map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="inline-flex min-h-[44px] items-center underline underline-offset-4">{page.label}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <BookNowLink className="btn-lakeside-white min-h-[44px]" />
            <WhatsAppLink message="Hi, I'd like to ask about a stay at Jiana Suites." className="btn-lakeside-white min-h-[44px]">WhatsApp</WhatsAppLink>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
