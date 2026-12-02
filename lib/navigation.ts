/**
 * Site navigation. URLs are the final routes; pages are built in Phase 3.
 * Category and occasion lists follow the approved blueprint.
 */
export type NavLink = { label: string; href: string; description?: string };

export const categories: NavLink[] = [
  {
    label: "Personalized Gifts",
    href: "/collections/personalized-gifts",
    description: "Names, dates and photos",
  },
  { label: "Luxury Gifts", href: "/collections/luxury-gifts", description: "Statement pieces to treasure" },
  { label: "Fashion Gifts", href: "/collections/fashion-gifts", description: "Accessories and style" },
  {
    label: "Home & Lifestyle",
    href: "/collections/home-lifestyle",
    description: "Comfort, décor and rituals",
  },
  {
    label: "Seasonal & Festival",
    href: "/collections/seasonal-festival",
    description: "For every celebration",
  },
  { label: "Kids' Gifts", href: "/collections/kids-gifts", description: "Play, learning and wonder" },
  { label: "Corporate Gifts", href: "/collections/corporate-gifts", description: "For teams and clients" },
];

export const occasions: NavLink[] = [
  { label: "Birthday", href: "/occasions/birthday" },
  { label: "Anniversary", href: "/occasions/anniversary" },
  { label: "Wedding", href: "/occasions/wedding" },
  { label: "Christmas", href: "/occasions/christmas" },
  { label: "Valentine's Day", href: "/occasions/valentines-day" },
  { label: "New Year", href: "/occasions/new-year" },
  { label: "Halloween", href: "/occasions/halloween" },
  { label: "Thank You", href: "/occasions/thank-you" },
];

export const recipients: NavLink[] = [
  { label: "For Her", href: "/recipients/for-her" },
  { label: "For Him", href: "/recipients/for-him" },
  { label: "For Kids", href: "/recipients/for-kids" },
  { label: "For Couples", href: "/recipients/for-couples" },
  { label: "For Teams", href: "/recipients/for-teams" },
];

/** Primary links shown directly in the desktop header (mega menus sit between them). */
export const primaryLinks = {
  allGifts: { label: "All Gifts", href: "/collections/all" },
  luxury: { label: "Luxury", href: "/collections/luxury-gifts" },
  seasonal: { label: "Seasonal", href: "/collections/seasonal-festival" },
  corporate: { label: "Corporate", href: "/corporate" },
  giftFinder: { label: "Gift Finder", href: "/gift-finder" },
} satisfies Record<string, NavLink>;

export const footerLinks: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Shop",
    links: [
      primaryLinks.allGifts,
      primaryLinks.luxury,
      primaryLinks.seasonal,
      primaryLinks.giftFinder,
      { label: "Gift Magazine", href: "/magazine" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Contact & Support", href: "/contact" },
      { label: "Track an Order", href: "/track-order" },
      { label: "Returns & Refunds", href: "/policies/returns" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Corporate Gifting", href: "/corporate" },
    ],
  },
  {
    heading: "Policies",
    links: [
      { label: "Shipping", href: "/policies/shipping" },
      { label: "Returns & Refunds", href: "/policies/returns" },
      { label: "Cancellation", href: "/policies/cancellation" },
      { label: "Privacy", href: "/policies/privacy" },
      { label: "Terms", href: "/policies/terms" },
      { label: "Cookies", href: "/policies/cookies" },
    ],
  },
];
