import Image from "next/image";
import Link from "next/link";
import { BookNowLink } from "@/components/ui/ActionLinks";
import { rupees } from "@/lib/hotel";
import type { Room } from "@/lib/rooms";

export function roomFacts(room: Room) {
  return [
    { label: "Bed", value: room.bed.label },
    { label: "View", value: room.view ?? "No lake view" },
    { label: "Size", value: room.sizeSqFt && `${room.sizeSqFt} sq ft` },
    { label: "Max guests", value: room.maxGuests },
  ].filter((fact) => fact.value);
}

// `text` replaces the default room description, so landing pages can explain why a room suits that visit.
export function RoomCard({ room, text }: { room: Room; text?: string }) {
  return (
    <article className="bg-white border border-charcoal/10 shadow-sm flex flex-col overflow-hidden transition-all duration-300 hover:shadow-md">
      <Link href={room.href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] overflow-hidden bg-charcoal/5">
        <Image
          src={room.photo.src}
          alt={room.photo.alt}
          width={room.photo.width}
          height={room.photo.height}
          sizes="(min-width: 1212px) 378px, (min-width: 1024px) 31vw, (min-width: 768px) 47vw, calc(100vw - 32px)"
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-display text-[1.35rem] md:text-[1.65rem] font-normal leading-[1.25] text-sage">
            <Link href={room.href} className="hover:underline underline-offset-4">{room.name}</Link>
          </h3>
          <p className="mt-3 font-body text-[1rem] leading-[1.65] text-charcoal">{text ?? room.description}</p>
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 font-nav text-[0.8rem] text-charcoal">
            {roomFacts(room).map((fact) => (
              <div key={fact.label}>
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-sage/80">{fact.label}</dt>
                <dd className="mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8 pt-5 border-t border-charcoal/10">
          {room.priceFrom ? (
            <p className="mb-4 font-display text-[1.35rem] font-normal text-sage">From {rupees(room.priceFrom)} per night</p>
          ) : null}
          <BookNowLink room={room.name} className="btn-lakeside min-h-[44px] w-full" />
        </div>
      </div>
    </article>
  );
}
