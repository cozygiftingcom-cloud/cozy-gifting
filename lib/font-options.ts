import { Manrope, Outfit, Playfair_Display, Young_Serif } from "next/font/google";

/** Alternative pairings shown on the brand review page only (Phase 2). */
export const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-opt-playfair",
  display: "swap",
});
export const manrope = Manrope({ subsets: ["latin"], variable: "--font-opt-manrope", display: "swap" });
export const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-opt-young",
  display: "swap",
});
export const outfit = Outfit({ subsets: ["latin"], variable: "--font-opt-outfit", display: "swap" });
