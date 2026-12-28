"use client";

import { useEffect, useState } from "react";

type Connection = { saveData?: boolean; type?: string };

// Phones show only the poster, because most browsers cannot tell mobile data from Wi-Fi. The video loads
// there only when the browser reports Wi-Fi. Data-saver and reduced-motion visitors never get it.
function videoAllowed() {
  const connection = (navigator as Navigator & { connection?: Connection }).connection;
  if (connection?.saveData || connection?.type === "cellular") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return window.matchMedia("(min-width: 768px)").matches || connection?.type === "wifi";
}

/** Background video that starts loading after the page has finished loading. */
export function HeroVideo() {
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!videoAllowed()) return;
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(() => setLoad(true), 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  if (!load) return null;

  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
      src="/videos/jiana-suites-hero-720p.mp4"
    />
  );
}
