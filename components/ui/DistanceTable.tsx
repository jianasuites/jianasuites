import { MapPin } from "lucide-react";
import { hotel, minutes, type DriveKey } from "@/lib/hotel";

const tones = {
  dark: { table: "text-offwhite/90", head: "text-offwhite/75", row: "border-offwhite/20", icon: "text-offwhite/90" },
  light: { table: "text-charcoal", head: "text-sage/80", row: "border-charcoal/15", icon: "text-sage" },
};

/** Drive times from lib/hotel.ts. Places without a confirmed time are left out. */
export function DistanceTable({
  places = Object.keys(hotel.drives) as DriveKey[],
  tone = "dark",
  className = "",
}: {
  places?: DriveKey[];
  tone?: keyof typeof tones;
  className?: string;
}) {
  const colors = tones[tone];
  const rows = [
    { place: "Arekere Lake", time: "Opposite the hotel" },
    ...places
      .filter((key) => minutes(key))
      .map((key) => ({ place: hotel.drives[key].place, time: `${minutes(key)} min by car` })),
  ];

  return (
    <table className={`w-full text-left font-body text-[1rem] leading-[1.6] ${colors.table} ${className}`}>
      <caption className="sr-only">Drive times from Jiana Suites</caption>
      <thead>
        <tr className={`font-nav text-[0.7rem] uppercase tracking-[0.2em] ${colors.head}`}>
          <th scope="col" className="pb-3 pr-4 font-semibold">Place</th>
          <th scope="col" className="pb-3 font-semibold">From the hotel</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.place} className={`border-t ${colors.row}`}>
            <th scope="row" className="py-3.5 pr-4 font-normal">
              <span className="flex items-start gap-3">
                <MapPin className={`mt-1 shrink-0 ${colors.icon}`} size={17} aria-hidden="true" />
                {row.place}
              </span>
            </th>
            <td className="py-3.5">{row.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
