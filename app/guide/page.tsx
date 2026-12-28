import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { bodyClass, h2Class } from "@/components/landing/LandingPage";
import { heroTextClass, PageHero } from "@/components/ui/PageHero";
import { guidePage, guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";

export const metadata = pageMetadata({
  page: pages.guide,
  title: "Local Guide to Arekere and JP Nagar | Jiana Suites",
  description: "Short local guides from Jiana Suites: Arekere Lake, places to eat, staying near Apollo and Fortis, and a day at Bannerghatta National Park.",
});

export default function GuideIndex() {
  return (
    <PageShell>
      <PageHero trail={[pages.guide]} eyebrow="Local guide" h1="A Local Guide to Arekere and JP Nagar">
        <p className={heroTextClass}>Practical notes for guests on the lake, food, hospital visits and a day out.</p>
      </PageHero>
      <div className="bg-hotel-cream py-14 md:py-20">
        <ul className="section-shell grid gap-6 md:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.slug} className="border border-charcoal/10 bg-white shadow-sm">
              <Image
                src={guide.photo.src}
                alt={guide.photo.alt}
                width={guide.photo.width}
                height={guide.photo.height}
                sizes="(min-width: 1212px) 620px, (min-width: 768px) 52vw, 110vw"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-6 sm:p-7">
                <h2 className={`${h2Class} !text-[1.6rem]`}>
                  <Link href={guidePage(guide).href} className="hover:underline underline-offset-4">{guide.h1}</Link>
                </h2>
                <p className={`mt-3 ${bodyClass}`}>{guide.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
