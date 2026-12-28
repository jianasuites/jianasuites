import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { bodyClass, h2Class } from "@/components/landing/LandingPage";
import { BookNowLink } from "@/components/ui/ActionLinks";
import { ContactCta } from "@/components/ui/ContactCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { heroTextClass, PageHero } from "@/components/ui/PageHero";
import { roomFacts } from "@/components/ui/RoomCard";
import { galleryPhotos } from "@/lib/gallery";
import { rupees } from "@/lib/hotel";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { getRoom, rooms } from "@/lib/rooms";
import { roomAmenities, roomSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => rooms.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const room = getRoom((await params).slug);
  return pageMetadata({
    page: room,
    title: `${room.name} | Jiana Suites, JP Nagar`,
    description: `${room.description} Opposite Arekere Lake in JP Nagar 7th Phase, Bangalore.`,
  });
}

// Photos of details found in the rooms. They are not of one particular room type.
const detailPhotos = ["room-seating-corner", "tea-coffee-kettle-tray", "room-wardrobe-and-kettle-shelf"].map(
  (name) => galleryPhotos.find((photo) => photo.src.includes(name))!,
);

export default async function RoomPage({ params }: Props) {
  const room = getRoom((await params).slug);
  const others = rooms.filter((other) => other.slug !== room.slug && (other.bed.type === room.bed.type || other.view === room.view));

  return (
    <PageShell>
      <JsonLd data={roomSchema(room)} />
      <PageHero trail={[pages.rooms, { href: room.href, label: room.name }]} eyebrow={room.view ?? "No lake view"} h1={room.name} image={room.photo}>
        <p className={heroTextClass}>{room.description}</p>
        {room.priceFrom ? (
          <p className="mt-5 font-display text-[1.5rem] text-offwhite">From {rupees(room.priceFrom)} per night</p>
        ) : null}
        <BookNowLink room={room.name} className="btn-lakeside-white min-h-[44px] mt-8" />
      </PageHero>

      <section className="bg-offwhite py-16 md:py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className={h2Class}>About this room</h2>
            <div className={`mt-5 space-y-5 ${bodyClass}`}>
              {room.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <dl className="self-start border border-charcoal/10 bg-white p-6 sm:p-7 font-body text-[1.05rem] text-charcoal shadow-sm">
            {[...roomFacts(room), { label: "Good for", value: room.suits }].map((fact) => (
              <div key={fact.label} className="flex gap-4 border-b border-charcoal/10 py-3 last:border-0">
                <dt className="w-28 shrink-0 font-semibold text-sage">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-hotel-cream py-16 md:py-24 border-t border-charcoal/10">
        <div className="section-shell">
          <h2 className={h2Class}>In every room</h2>
          <ul className={`mt-6 grid list-disc gap-x-8 gap-y-2 pl-6 sm:grid-cols-2 lg:grid-cols-3 marker:text-sage ${bodyClass}`}>
            {roomAmenities.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {detailPhotos.map((photo) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1212px) 378px, (min-width: 640px) 31vw, calc(100vw - 32px)"
                className="aspect-[4/3] w-full object-cover"
              />
            ))}
          </div>
          <p className="mt-4 font-body text-[0.95rem] text-charcoal/80">Room layouts vary, so your desk and seating may be arranged differently.</p>
        </div>
      </section>

      <section className="bg-offwhite py-16 md:py-20 border-t border-charcoal/10">
        <div className="section-shell">
          <h2 className={h2Class}>Similar rooms</h2>
          <ul className={`mt-6 space-y-3 ${bodyClass}`}>
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={other.href} className="text-sage underline underline-offset-4">{other.name}</Link>: {other.suits.charAt(0).toLowerCase() + other.suits.slice(1)}
              </li>
            ))}
            <li>
              Or <Link href={pages.rooms.href} className="text-sage underline underline-offset-4">compare all six rooms</Link>, or read more about{" "}
              <Link href={pages.lake.href} className="text-sage underline underline-offset-4">lake view rooms</Link>.
            </li>
          </ul>
        </div>
      </section>

      <ContactCta heading={`Book the ${room.name}`} text="There is no booking fee when you book direct." message={`Hi, I'd like to ask about the ${room.name}.`} room={room.name} />
    </PageShell>
  );
}
