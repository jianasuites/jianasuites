import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { ContactCta } from "@/components/ui/ContactCta";
import { heroTextClass, PageHero } from "@/components/ui/PageHero";
import { galleryPhotos } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";

export const metadata = pageMetadata({
  page: pages.gallery,
  title: "Photos of Jiana Suites and Arekere Lake, JP Nagar",
  description: "See the rooms, lobby, building and lake views at Jiana Suites, a 3-star hotel opposite Arekere Lake in JP Nagar 7th Phase, Bangalore.",
});

export default function GalleryPage() {
  return (
    <PageShell>
      <PageHero trail={[pages.gallery]} eyebrow="Gallery" h1="Photos of Jiana Suites and Arekere Lake">
        <p className={heroTextClass}>The lake, the building and every room type, so you know what to expect before you book.</p>
      </PageHero>
      <div className="bg-hotel-cream py-14 md:py-20">
        <ul className="section-shell grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryPhotos.map((photo, i) => (
            <li key={photo.src}>
              <figure className="h-full bg-white border border-charcoal/10 shadow-sm">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  priority={i === 0}
                  sizes="(min-width: 1212px) 420px, (min-width: 1024px) 35vw, (min-width: 640px) 53vw, 110vw"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="p-5">
                  <h2 className="font-display text-[1.3rem] font-normal leading-tight text-sage">{photo.title}</h2>
                  <p className="mt-1.5 font-body text-[1rem] text-charcoal">{photo.caption}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <ContactCta heading="Like what you see?" message="Hi, I saw your photos and would like to ask about a room at Jiana Suites." />
    </PageShell>
  );
}
