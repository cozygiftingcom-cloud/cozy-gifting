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

/** The seasonal spotlight is edited here; it changes with the calendar. */
export const seasonalSpotlight = {
  eyebrow: "The season of giving",
  title: "Christmas gifting, wrapped in wonder",
  text: "Gifts for everyone on your list, from stocking fillers to unforgettable surprises.",
  href: "/occasions/christmas",
  cta: "Explore Christmas gifts",
};
