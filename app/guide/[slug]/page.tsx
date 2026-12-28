import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { bodyClass, h2Class } from "@/components/landing/LandingPage";
import { ContactCta } from "@/components/ui/ContactCta";
import { heroTextClass, PageHero } from "@/components/ui/PageHero";
import { guidePage, guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { lastUpdatedText, pages } from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

const findGuide = async (params: Props["params"]) => {
  const { slug } = await params;
  return guides.find((guide) => guide.slug === slug)!;
};

export async function generateMetadata({ params }: Props) {
  const guide = await findGuide(params);
  return pageMetadata({ page: guidePage(guide), title: guide.title, description: guide.description });
}

export default async function GuidePage({ params }: Props) {
  const guide = await findGuide(params);
  const page = guidePage(guide);

  return (
    <PageShell>
      <PageHero trail={[pages.guide, page]} eyebrow="Local guide" h1={guide.h1} image={guide.photo}>
        <p className={heroTextClass}>{guide.intro}</p>
        <p className="mt-4 font-nav text-[0.8rem] text-offwhite/80">Last updated: {lastUpdatedText(page.href)}</p>
      </PageHero>
      <article className="bg-offwhite py-14 md:py-20">
        <div className="section-shell max-w-3xl space-y-12">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className={h2Class}>{section.heading}</h2>
              <div className={`mt-5 space-y-5 ${bodyClass}`}>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets ? (
                  <ul className="list-disc space-y-3 pl-6 marker:text-sage">
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
          <p className={bodyClass}>
            Staying with us? <Link href={pages[guide.landing.key].href} className="text-sage underline underline-offset-4">{guide.landing.text}</Link>.
          </p>
        </div>
      </article>
      <ContactCta heading="Stay near Arekere Lake" message="Hi, I read your local guide and would like to ask about a room." />
    </PageShell>
  );
}
