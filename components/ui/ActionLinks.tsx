"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { bookingHref, whatsappHref } from "@/lib/links";

type LinkProps = Omit<ComponentProps<"a">, "href">;

// The data-event attributes are read by components/layout/Analytics.tsx.
export function BookNowLink({ room, children = "Book Now", ...props }: LinkProps & { room?: string }) {
  return (
    <a {...props} href={bookingHref(usePathname(), room)} target="_blank" rel="noopener noreferrer" data-event="book_now_click" data-room={room}>
      {children}
    </a>
  );
}

export function WhatsAppLink({ message, room, children, ...props }: LinkProps & { message: string; room?: string }) {
  return (
    <a {...props} href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" data-room={room}>
      {children}
    </a>
  );
}
