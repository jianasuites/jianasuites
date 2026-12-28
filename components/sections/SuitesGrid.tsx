import Link from "next/link";
import { RoomCard } from "@/components/ui/RoomCard";
import { pages } from "@/lib/pages";
import { rooms } from "@/lib/rooms";

export function SuitesGrid() {
  return (
    <section className="bg-hotel-cream py-20 md:py-28" id="suites">
      <div className="section-shell">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="eyebrow text-sage text-[0.7rem] md:text-[0.75rem]">Six room types</p>
            <h2 className="mt-4 font-display text-[2rem] md:text-[3rem] font-normal leading-[1.15] text-sage">
              Rooms and Lake View Suites
            </h2>
          </div>
          <p className="font-body text-[1rem] md:text-[1.125rem] font-normal leading-[1.65] text-charcoal">
            Choose a king, queen or twin room. Rooms with Lake View in the name look over Arekere Lake, and Partial Lake
            View rooms show some of it.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={pages.rooms.href}
            className="font-nav text-[0.85rem] font-semibold text-sage underline underline-offset-4 hover:text-charcoal transition inline-flex min-h-[44px] items-center"
          >
            Compare all rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
