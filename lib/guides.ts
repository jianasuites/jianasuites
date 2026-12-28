import { pages, type PageKey } from "@/lib/pages";

// Local guide articles. All are drafts until the hotel has checked them: set `draft` to false to
// publish one, and remove `draft` from pages.guide in lib/pages.ts once the first is published.
// `check` holds the local facts to confirm. They never show on the site; write each one into
// the section text once it is confirmed.
export type Guide = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  photo: { src: string; width: number; height: number; alt: string };
  intro: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
  landing: { key: PageKey; text: string };
  draft: boolean;
  check: string[];
};

export const guides: Guide[] = [
  {
    slug: "arekere-lake",
    title: "Arekere Lake: Walking Path, Best Time and Tips",
    description: "A short local guide to Arekere Lake in South Bangalore: when to go, what to carry and how to enjoy a morning walk by the water.",
    h1: "Arekere Lake: A Local Guide",
    photo: { src: "/images/arekere-lake-view-jiana-suites.webp", width: 1100, height: 495, alt: "Arekere Lake from above, with trees along the bank" },
    intro: "Arekere Lake lies between JP Nagar 7th Phase and Arekere, across the road from Jiana Suites. This guide is for guests who have a free hour in the morning or evening and want to spend it outdoors.",
    sections: [
      { heading: "Best time to visit", paragraphs: ["Early morning is cooler and quieter, and the light on the water is soft. Late afternoon is the other good time. The middle of the day is hot for most of the year, with little reason to be out in it.", "The banks are greenest during and just after the monsoon. Take care on wet ground."] },
      { heading: "The walking path", paragraphs: ["You can see a path along the bank from the lake view rooms. Wear shoes with some grip, and keep to the path if you are walking with children."] },
      { heading: "Looking for birds", paragraphs: ["Lakes in Bangalore draw water birds, and the first hour after sunrise is the time to look. Stand still near the trees, keep your voice down and give your eyes a few minutes. A small pair of binoculars makes a big difference."] },
      { heading: "Before you go", bullets: ["Carry water and a cap.", "Use mosquito repellent in the evening.", "Take your litter back with you.", "Do not feed the birds or the dogs."] },
    ],
    landing: { key: "lake", text: "See which rooms look over Arekere Lake" },
    draft: true,
    check: ["TODO: length and condition of the walking path", "TODO: opening and closing times, and any entry fee", "TODO: which gate is closest to the hotel", "TODO: birds seen here, by season", "TODO: toilets, benches and lighting", "TODO: the hotel's own photos of the path"],
  },
  {
    slug: "where-to-eat-near-arekere",
    title: "Where to Eat Near Arekere and JP Nagar 7th Phase",
    description: "How to find a good meal while staying near Arekere Lake: coffee, family dinners, late nights and eating in your room.",
    h1: "Where to Eat Near Arekere and JP Nagar 7th Phase",
    photo: { src: "/images/room-table-and-chairs-jiana-suites.webp", width: 1280, height: 720, alt: "Round table with two mugs and a plant in a room at Jiana Suites" },
    intro: "You will not go hungry in this part of South Bangalore. The harder question is how far you want to travel for a meal, so this guide is arranged by effort: in your room, a short drive, and delivery.",
    sections: [
      { heading: "Without leaving the hotel", paragraphs: ["Room service is the simplest option after a long day. Every room has a kettle with tea and coffee, and a small table to eat at."] },
      { heading: "A short drive away", paragraphs: ["Third Wave Coffee is about 8 to 10 minutes by car, which makes it a handy place to meet someone. Royal Meenakshi Mall is about the same distance and works well for a group that cannot agree, since everyone can choose something different under one roof."] },
      { heading: "Delivery", paragraphs: ["Food apps cover the area. Use the hotel name and Lakshmi Layout in the address, and add your room number in the note. Ask the front desk where riders should leave the order."] },
      { heading: "Eating around a hospital visit", paragraphs: ["Eat before you go to the ward, because visiting hours have a way of swallowing lunch. If the patient is on a restricted diet, check with the hospital before you bring anything in."] },
    ],
    landing: { key: "arekere", text: "See what is around the hotel in Arekere" },
    draft: true,
    check: ["TODO: two or three places within walking distance, with names and hours", "TODO: vegetarian and non-vegetarian choices the hotel recommends", "TODO: places open late or early", "TODO: room service hours", "TODO: own photos of food or places, with permission"],
  },
  {
    slug: "staying-near-apollo-fortis-hospitals",
    title: "Staying Near Apollo and Fortis: A Guide for Families",
    description: "A practical guide for families staying near Apollo and Fortis hospitals on Bannerghatta Road: planning, packing, shifts and daily travel.",
    h1: "Staying Near Apollo and Fortis Hospitals: A Guide for Families",
    photo: { src: "/images/twin-room-desk-and-seating-jiana-suites.webp", width: 1280, height: 960, alt: "Twin room with two beds, a desk and a seating corner at Jiana Suites" },
    intro: "Looking after someone in hospital is tiring in ways that have nothing to do with medicine. This guide covers the ordinary things: where to sleep, what to carry and how to share the load. It is not medical advice.",
    sections: [
      { heading: "Before you travel", bullets: ["Call the hospital to confirm the appointment, the building and what to bring.", "Ask how many attendants may stay with the patient at night, because this decides how many beds you need elsewhere.", "Put ID, insurance papers, reports and a medicine list in one folder.", "Book a room you can extend, and tell the hotel that dates may move."] },
      { heading: "Setting up shifts", paragraphs: ["Two people who swap every twelve hours last longer than four people who all sit in the corridor. Write the rota down. The person coming off the shift should go back, shower and sleep, not wait around for the next round.", "A twin room helps here. One attendant can sleep while the other packs and leaves."] },
      { heading: "Travelling to and fro", paragraphs: ["Both hospitals are on Bannerghatta Road, about 8 minutes by car from Jiana Suites in normal traffic. Allow more at peak hours. Keep a cab app on two phones, in case one runs out of charge at the wrong time."] },
      { heading: "What people forget to pack", bullets: ["A long charging cable and a power bank.", "Slippers for the patient and for yourself.", "A light shawl, as hospital waiting areas can be cold.", "A notebook for the doctor's instructions and your questions."] },
    ],
    landing: { key: "hospitals", text: "See rooms near Apollo and Fortis hospitals" },
    draft: true,
    check: ["TODO: current visiting hours at each hospital, from the hospitals themselves", "TODO: attendant rules at each hospital", "TODO: 24-hour pharmacies near the hotel", "TODO: usual auto or cab fare to each hospital", "TODO: whether the hotel can arrange a cab"],
  },
  {
    slug: "one-day-at-bannerghatta-national-park",
    title: "One Day at Bannerghatta National Park from JP Nagar",
    description: "A simple one-day plan for Bannerghatta National Park from JP Nagar: when to leave, what to see first, what to carry and how to get back.",
    h1: "One Day at Bannerghatta National Park from JP Nagar",
    photo: { src: "/images/jiana-suites-building-exterior.webp", width: 1280, height: 720, alt: "Jiana Suites in JP Nagar 7th Phase, the starting point for the day" },
    intro: "Bannerghatta National Park is at the southern end of the road it shares a name with. From JP Nagar you are already on the right side of the city, so a day trip is easy if you start early.",
    sections: [
      { heading: "The day before", paragraphs: ["Look at the park's official website for the weekly closing day, timings and prices, and book online if tickets are offered. Pack the bag at night so the morning is only about leaving."] },
      { heading: "Morning: the safari", paragraphs: ["Go straight to the safari when you arrive. The animals are easier to see before the heat, and the queue is shorter. Keep hands and phones inside the vehicle."] },
      { heading: "Midday: zoo, butterflies and shade", paragraphs: ["Slow down after the safari. Walk through the zoo and the butterfly enclosure, then find shade and rest. With small children, choose two things and enjoy them, and leave the rest for another visit."] },
      { heading: "Afternoon: heading back", paragraphs: ["Leave before the office traffic starts. Royal Meenakshi Mall is on the way if you want a late lunch in air conditioning."] },
      { heading: "What to carry", bullets: ["Water, caps and sunscreen.", "Closed shoes.", "Snacks in a sealed bag, kept away from monkeys.", "ID, and your ticket saved offline."] },
    ],
    landing: { key: "nationalPark", text: "See rooms for a national park trip" },
    draft: true,
    check: ["TODO: drive time from the hotel to the park", "TODO: opening days, safari timings and ticket prices", "TODO: parking at the park and its cost", "TODO: usual cab fare and whether return cabs are easy to find", "TODO: own photos from the park"],
  },
];

export const guidePage = (guide: Guide) => ({ href: `${pages.guide.href}/${guide.slug}`, label: guide.h1, draft: guide.draft });
