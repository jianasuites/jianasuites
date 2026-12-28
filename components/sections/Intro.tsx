import Image from "next/image";
import { WhatsAppLink } from "@/components/ui/ActionLinks";
import { aDrive } from "@/lib/hotel";

export function Intro() {
  return (
    <section className="bg-sage text-offwhite py-20 md:py-28 relative overflow-hidden" id="about">
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 30%, rgba(229, 222, 219, 0.35) 0%, transparent 65%)`,
        }}
      />

      <div className="section-shell relative z-10 grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="eyebrow text-offwhite/75 text-[0.7rem] md:text-[0.75rem]">JP Nagar 7th Phase</p>
          <h2 className="mt-4 font-display text-[2rem] md:text-[3rem] font-normal leading-[1.15] text-offwhite">
            A Lakeside Hotel Opposite Arekere Lake
          </h2>
          <div className="mt-6 space-y-5 font-body text-[1rem] md:text-[1.125rem] font-normal leading-[1.65] text-offwhite/90">
            <p>
              Among the boutique hotels in JP Nagar, Jiana Suites has the lake across the road. It stands in Lakshmi
              Layout, {aDrive("bannerghattaRoad")} from Bannerghatta Road, so you are off the main road but not far from it.
            </p>
            <p>
              Guests come for work, for hospital visits, for weddings and to see family. Five of the six room types have
              a full or partial view of the water, and every room has free high-speed Wi-Fi, a smart TV and a kettle.
            </p>
          </div>
          <WhatsAppLink message="Hi, I'd like to learn more about Jiana Suites." className="btn-lakeside-white min-h-[44px] mt-8">
            Plan Your Stay
          </WhatsAppLink>
        </div>

        <div className="overflow-hidden rounded-sm shadow-xl border border-offwhite/15">
          <Image
            src="/images/arekere-lake-view-jiana-suites.webp"
            alt="Arekere Lake with its tree-lined edge, opposite Jiana Suites in JP Nagar"
            width={1100}
            height={495}
            sizes="(min-width: 768px) 1022px, 420px"
            className="h-[380px] sm:h-[460px] w-full object-cover transition duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
