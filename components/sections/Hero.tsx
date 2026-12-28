import { Play } from "lucide-react";
import Image from "next/image";
import { BookingBar } from "@/components/sections/BookingBar";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { aDrive, hotel, rupees, say } from "@/lib/hotel";

const summary = [
  `Jiana Suites is a ${hotel.category} with ${hotel.roomCount} rooms, opposite Arekere Lake in JP Nagar 7th Phase, Bangalore.`,
  say`Apollo and Fortis hospitals on Bannerghatta Road are each about ${aDrive("apollo")}.`,
  "The hotel has its own parking and free Wi-Fi.",
  hotel.breakfast?.text,
  say`Rooms start from ${rupees(hotel.priceFrom)} per night.`,
  `Guests rate it ${hotel.googleRating.value} on Google, from ${hotel.googleRating.reviews} reviews checked on ${hotel.googleRating.checked}.`,
].filter(Boolean).join(" ");

export function Hero() {
  return (
    <section id="hero" className="relative bg-sage text-white pt-24 md:pt-28">
      <div className="relative min-h-[72vh] md:min-h-[78vh] flex flex-col items-center justify-center overflow-hidden pb-24 md:pb-28">
        <Image
          src="/images/jp-nagar-sunset-jiana-suites.webp"
          alt="Sunset over the trees and rooftops around Jiana Suites, JP Nagar 7th Phase"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={60}
          className="object-cover"
        />
        <HeroVideo />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" />

        <div className="section-shell relative z-20 flex flex-col items-center justify-center text-center px-4 pt-12">
          <p className="eyebrow text-offwhite/90 text-[0.7rem] md:text-[0.75rem] mb-4">Jiana Suites</p>
          <h1 className="font-display text-[1.85rem] sm:text-[3rem] md:text-[4rem] font-normal leading-[1.14] tracking-[-0.01em] max-w-4xl text-balance text-white">
            Lake View Hotel in JP Nagar 7th Phase, Bangalore
          </h1>
          <a
            href="#about"
            className="mt-6 sm:mt-7 inline-flex items-center gap-2 rounded-full bg-white/95 hover:bg-white text-charcoal px-6 py-3 min-h-[44px] text-[0.75rem] font-nav font-bold tracking-[0.14em] uppercase transition shadow-md"
          >
            Explore <Play size={10} className="fill-charcoal" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Booking bar across the edge of the hero */}
      <div className="relative z-30 -mt-16 md:-mt-20 px-3 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-sm border border-white/90 p-2 sm:p-2.5 bg-white/10 backdrop-blur-md shadow-2xl">
          <BookingBar />
        </div>
      </div>

      <div className="section-shell max-w-3xl pt-12 md:pt-16 text-center">
        <p className="font-body text-xl md:text-[1.6rem] leading-[1.5] text-offwhite">{summary}</p>
        <WaveDivider className="mt-6 text-offwhite" />
      </div>
    </section>
  );
}
