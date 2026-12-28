import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/ui/JsonLd";
import type { Page } from "@/lib/pages";
import { pages } from "@/lib/pages";
import { breadcrumbSchema } from "@/lib/schema";

/** Breadcrumb, H1 and opening text for every inner page, with an optional photo. */
export function PageHero({
  trail,
  eyebrow,
  h1,
  image,
  children,
}: {
  /** Pages between Home and the current page, ending with the current page. */
  trail: Page[];
  eyebrow: string;
  h1: string;
  image?: { src: string; width: number; height: number; alt: string };
  children?: ReactNode;
}) {
  const crumbs = [pages.home, ...trail];
  const current = trail[trail.length - 1];

  return (
    <section className="bg-sage text-offwhite pt-24 md:pt-28">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className={`section-shell grid gap-10 py-14 md:py-20 ${image ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-center" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb" className="font-nav text-[0.75rem] text-offwhite/75">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((crumb) =>
                crumb === current ? (
                  <li key={crumb.href} aria-current="page">{crumb.label}</li>
                ) : (
                  <li key={crumb.href} className="flex items-center gap-2">
                    <Link href={crumb.href} className="underline underline-offset-2 hover:text-offwhite transition">
                      {crumb.label}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </li>
                ),
              )}
            </ol>
          </nav>
          {current.draft ? <DraftNote /> : null}
          <p className="eyebrow mt-8 text-[0.7rem] md:text-[0.75rem] text-offwhite/75">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl font-display text-[2.1rem] sm:text-[2.6rem] md:text-[3.25rem] font-normal leading-[1.12] text-white text-balance">
            {h1}
          </h1>
          {children}
        </div>
        {image ? (
          <div className="overflow-hidden rounded-sm border border-offwhite/15 shadow-xl">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              priority
              fetchPriority="high"
              sizes="(min-width: 1212px) 545px, (min-width: 1024px) 46vw, calc(100vw - 32px)"
              className="h-[260px] sm:h-[360px] lg:h-[440px] w-full object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function DraftNote() {
  return (
    <p className="mt-6 inline-block bg-hotel-cream px-4 py-2 font-nav text-[0.8rem] font-semibold text-sage">
      Draft: waiting for the hotel&rsquo;s approval
    </p>
  );
}

export const heroTextClass = "mt-6 max-w-2xl font-body text-[1.05rem] md:text-[1.2rem] leading-[1.65] text-offwhite/90";
