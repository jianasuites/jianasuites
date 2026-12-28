"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/track";

const measurementId = "G-MYCVWG1T4N";

// The Google script blocks a slow phone for about a third of a second, so it waits for the first
// interaction, or for this long after the page has loaded. Events before then are queued, not lost.
const loadAfter = 4000;
const interactions = ["pointerdown", "keydown", "touchstart", "scroll"] as const;

/** Loads Google Analytics and reports clicks on any link that carries a data-event attribute. */
export function Analytics() {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const start = () => setLoad(true);
    const wait = () => {
      timer = setTimeout(start, loadAfter);
    };
    interactions.forEach((name) => window.addEventListener(name, start, { once: true, passive: true }));
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", wait);
      interactions.forEach((name) => window.removeEventListener(name, start));
    };
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLElement>("a[data-event]");
      if (link?.dataset.event) trackEvent(link.dataset.event, link.dataset.room);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      {load ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" /> : null}
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${measurementId}');`}
      </Script>
    </>
  );
}
