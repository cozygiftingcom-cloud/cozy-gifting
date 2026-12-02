import { Fraunces, Inter } from "next/font/google";

/**
 * Provisional typography (free, self-hosted by next/font).
 * Fraunces: soft, retro-leaning serif for the "Modern Groovy Luxury" display voice.
 * Inter: highly readable body and navigation text.
 * Final choice is confirmed in Phase 2 (DESIGN_SYSTEM.md).
 */
export const displayFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
