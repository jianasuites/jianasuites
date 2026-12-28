import { PageShell } from "@/components/layout/PageShell";
import { AmenitiesFacilities } from "@/components/sections/AmenitiesFacilities";
import { Enquire } from "@/components/sections/Enquire";
import { GallerySlider } from "@/components/sections/GallerySlider";
import { GoodToKnow } from "@/components/sections/GoodToKnow";
import { Hero } from "@/components/sections/Hero";
import { HotelPolicies } from "@/components/sections/HotelPolicies";
import { ImageBand } from "@/components/sections/ImageBand";
import { Intro } from "@/components/sections/Intro";
import { Neighborhood } from "@/components/sections/Neighborhood";
import { RateInfo } from "@/components/sections/RateInfo";
import { Reviews } from "@/components/sections/Reviews";
import { SuitesGrid } from "@/components/sections/SuitesGrid";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { reviews } from "@/lib/reviews";
import { hotelSchema, webSiteSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  page: pages.home,
  title: "Lake View Hotel in JP Nagar 7th Phase | Jiana Suites",
  description:
    "3-star hotel opposite Arekere Lake, JP Nagar 7th Phase, Bangalore. Lake view rooms, parking and free Wi-Fi, 8 min from Apollo and Fortis. Book direct.",
});

export default function Home() {
  return (
    <PageShell>
      <JsonLd data={hotelSchema()} />
      <JsonLd data={webSiteSchema()} />
      <Hero />
      <Intro />
      <SuitesGrid />
      <RateInfo />
      <ImageBand />
      <GallerySlider />
      <AmenitiesFacilities />
      <Neighborhood />
      <HotelPolicies />
      <Reviews items={reviews} />
      <GoodToKnow />
      <Enquire />
    </PageShell>
  );
}
