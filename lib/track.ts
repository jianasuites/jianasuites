declare global {
  interface Window {
    gtag?: (command: "event", name: string, params: Record<string, string>) => void;
  }
}

/** Sends a Google Analytics event with the page path and, where there is one, the room name. */
export function trackEvent(name: string, room?: string) {
  window.gtag?.("event", name, {
    page_path: window.location.pathname,
    ...(room && { room_name: room }),
  });
}
