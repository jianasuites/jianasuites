"use client";

import { useState } from "react";

/** Filters the questions already on the page. Without JavaScript the box is hidden and every question stays visible. */
export function FaqSearch() {
  const [status, setStatus] = useState("");

  const filter = (value: string) => {
    const words = value.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    document.querySelectorAll<HTMLElement>("[data-faq-group]").forEach((group) => {
      let shown = 0;
      group.querySelectorAll<HTMLElement>("details").forEach((item) => {
        const text = item.textContent?.toLowerCase() ?? "";
        item.hidden = !words.every((word) => text.includes(word));
        if (!item.hidden) shown += 1;
      });
      group.hidden = shown === 0;
      count += shown;
    });
    if (words.length === 0) setStatus("");
    else if (count === 0) setStatus("No question matches that. Try another word, or ask us on WhatsApp.");
    else setStatus(count === 1 ? "1 question found" : `${count} questions found`);
  };

  return (
    <div id="faq-search">
      <noscript>
        <style>{"#faq-search{display:none}"}</style>
      </noscript>
      <label htmlFor="faq-search-input" className="font-nav text-[0.8rem] font-semibold text-sage">Search the questions</label>
      <input
        id="faq-search-input"
        type="search"
        autoComplete="off"
        placeholder="For example: parking"
        onChange={(e) => filter(e.target.value)}
        className="mt-2 h-12 w-full border border-charcoal/30 bg-white px-4 font-body text-[1.05rem] text-charcoal placeholder:text-charcoal/60 focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage"
      />
      <p role="status" className="mt-2 min-h-6 font-body text-[1rem] text-charcoal">{status}</p>
    </div>
  );
}
