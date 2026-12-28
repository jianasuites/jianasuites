import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { bodyClass, h2Class } from "@/components/landing/LandingPage";
import { BookNowLink } from "@/components/ui/ActionLinks";
import { ContactCta } from "@/components/ui/ContactCta";
import { heroTextClass, PageHero } from "@/components/ui/PageHero";
import { RoomCard } from "@/components/ui/RoomCard";
import { rupees } from "@/lib/hotel";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { rooms } from "@/lib/rooms";

export const metadata = pageMetadata({
  page: pages.rooms,
  title: "Rooms at Jiana Suites, JP Nagar | King, Queen and Twin",
  description:
    "Compare all six rooms at Jiana Suites, JP Nagar 7th Phase: king, queen and twin beds, with full, partial or no lake view. Check live prices and book direct.",
});

const show = {
  size: rooms.some((room) => room.sizeSqFt),
  guests: rooms.some((room) => room.maxGuests),
  price: rooms.some((room) => room.priceFrom),
};
const cell = "px-4 py-3.5";
const head = "px-4 py-3 font-semibold";

export default function RoomsPage() {
  return (
    <PageShell>
      <PageHero trail={[pages.rooms]} eyebrow="Six room types" h1="Rooms at Jiana Suites" image={rooms[0].photo}>
        <p className={heroTextClass}>
          There are six room types in two categories, Premium and Deluxe. They differ in bed and view: king, queen or two
          single beds, with a full, partial or no view of Arekere Lake. The room name tells you which view you get.
        </p>
      </PageHero>

      <section className="bg-offwhite py-16 md:py-24">
        <div className="section-shell">
          <h2 className={h2Class}>Compare the rooms</h2>
          {/* `relative` keeps the sr-only caption inside the scroll box; without it the page gets wider on phones. */}
          <div className="relative mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Room comparison">
            <table className="w-full min-w-[640px] border border-charcoal/10 bg-white text-left font-body text-[1rem] text-charcoal">
              <caption className="sr-only">Room types at Jiana Suites</caption>
              <thead className="bg-hotel-cream font-nav text-[0.7rem] uppercase tracking-[0.18em] text-sage/80">
                <tr>
                  <th scope="col" className={head}>Room</th>
                  <th scope="col" className={head}>View</th>
                  <th scope="col" className={head}>Bed</th>
                  {show.size ? <th scope="col" className={head}>Size</th> : null}
                  {show.guests ? <th scope="col" className={head}>Guests</th> : null}
                  {show.price ? <th scope="col" className={head}>Price from</th> : null}
                  <th scope="col" className={head}>Good for</th>
                  <th scope="col" className={head}>Book</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room.slug} className="border-t border-charcoal/10 align-top">
                    <th scope="row" className={`${cell} font-display font-normal text-sage`}>
                      <Link href={room.href} className="underline underline-offset-2">{room.name}</Link>
                    </th>
                    <td className={cell}>{room.view ?? "No lake view"}</td>
                    <td className={cell}>{room.bed.label}</td>
                    {show.size ? <td className={cell}>{room.sizeSqFt ? `${room.sizeSqFt} sq ft` : null}</td> : null}
                    {show.guests ? <td className={cell}>{room.maxGuests}</td> : null}
                    {show.price ? <td className={cell}>{rupees(room.priceFrom)}</td> : null}
                    <td className={cell}>{room.suits}</td>
                    <td className={cell}>
                      <BookNowLink room={room.name} className="btn-lakeside min-h-[44px] whitespace-nowrap" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={`mt-6 max-w-2xl ${bodyClass}`}>
            Prices change with the date, so Book Now shows the live price for each room on the nights you choose. There is
            no booking fee.
          </p>
        </div>
      </section>

      <section className="bg-hotel-cream py-16 md:py-24 border-t border-charcoal/10">
        <div className="section-shell">
          <h2 className={h2Class}>See each room</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => <RoomCard key={room.slug} room={room} />)}
          </div>
          <p className={`mt-10 max-w-2xl ${bodyClass}`}>
            Not sure what a partial view looks like? Read about{" "}
            <Link href={pages.lake.href} className="underline underline-offset-4">full and partial lake views</Link>. Staying
            for weeks? See <Link href={pages.monthly.href} className="underline underline-offset-4">monthly stays</Link>.
          </p>
        </div>
      </section>

      <ContactCta heading="Need help choosing?" text="Tell us who is travelling and your dates, and we will suggest a room." message="Hi, I need help choosing a room at Jiana Suites." />
    </PageShell>
  );
}
