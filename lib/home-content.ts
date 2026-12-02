/**
 * Homepage editorial content. Collections and occasions only; no products, prices,
 * reviews or delivery promises are written here. Those come from Shopify once connected.
 */
import { categories, occasions } from "@/lib/navigation";

/** Visual style per category tile (CSS gradients; real photography arrives with products). */
export const categoryTiles = categories.map((c, i) => ({
  ...c,
  art: [
    "from-[#f4efe5] to-[#e8d9bb]",
    "from-[#101c2d] to-[#2a3647]",
    "from-[#dde2e9] to-[#aab5c4]",
    "from-[#f4efe5] to-[#dfe7f3]",
    "from-[#1b56a8] to-[#101c2d]",
    "from-[#fbe9d7] to-[#f4efe5]",
    "from-[#2a3647] to-[#101c2d]",
  ][i % 7],
  dark: [false, true, false, false, true, false, true][i % 7],
}));

export const featuredCollections = [
  {
    title: "The Luxury Gallery",
    text: "Statement gifts for the moments that deserve something extraordinary.",
    href: "/collections/luxury-gifts",
  },
  {
    title: "Little Wonders",
    text: "Playful, thoughtful finds for the kids in your life.",
    href: "/collections/kids-gifts",
  },
  {
    title: "Made Personal",
    text: "Names, dates and memories, ready to give.",
    href: "/collections/personalized-gifts",
  },
];

export const homeOccasions = occasions;

export type SeasonalSpotlight = { eyebrow: string; title: string; text: string; href: string; cta: string };

/**
 * The gifting calendar. Each season runs from `from` to `to` (month-day, inclusive, may wrap
 * over New Year). The first match wins; outside every season the general spotlight shows.
 */
export const seasons: (SeasonalSpotlight & { id: string; from: string; to: string })[] = [
  {
    id: "valentines",
    from: "01-15",
    to: "02-14",
    eyebrow: "Valentine's Day",
    title: "Love, beautifully wrapped",
    text: "Romantic gifts for partners, crushes and the people who make your heart full.",
    href: "/occasions/valentines-day",
    cta: "Explore Valentine's gifts",
  },
  {
    id: "halloween",
    from: "10-01",
    to: "10-31",
    eyebrow: "Halloween",
    title: "Treats that beat the tricks",
    text: "Playful, spooky and sweet gifts for parties, hosts and little monsters.",
    href: "/occasions/halloween",
    cta: "Explore Halloween gifts",
  },
  {
    id: "christmas",
    from: "11-01",
    to: "12-25",
    eyebrow: "The season of giving",
    title: "Christmas gifting, wrapped in wonder",
    text: "Gifts for everyone on your list, from stocking fillers to unforgettable surprises.",
    href: "/occasions/christmas",
    cta: "Explore Christmas gifts",
  },
  {
    id: "new-year",
    from: "12-26",
    to: "01-07",
    eyebrow: "New Year",
    title: "Start the year with something wonderful",
    text: "Fresh-start gifts, celebration treats and thank-yous for the year just gone.",
    href: "/occasions/new-year",
    cta: "Explore New Year gifts",
  },
];

/** Shown between seasons. */
export const everydaySpotlight: SeasonalSpotlight = {
  eyebrow: "Seasonal & festival",
  title: "Celebrate every moment",
  text: "Gifts for the festivals and celebrations coming up, chosen with care.",
  href: "/collections/seasonal-festival",
  cta: "Explore seasonal gifts",
};

const monthDay = (d: Date) =>
  `${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;

/** The spotlight for a date (UTC). */
export function spotlightFor(date: Date): SeasonalSpotlight & { id: string } {
  const today = monthDay(date);
  const season = seasons.find((s) =>
    s.from <= s.to ? today >= s.from && today <= s.to : today >= s.from || today <= s.to,
  );
  return season ?? { id: "everyday", ...everydaySpotlight };
}
