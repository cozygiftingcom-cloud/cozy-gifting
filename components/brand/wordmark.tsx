import { cn } from "@/lib/utils/cn";

type WordmarkProps = {
  mode?: "light" | "dark";
  className?: string;
  /** Font family CSS value; defaults to the display font. */
  fontFamily?: string;
};

/** "Cozy Gifting" text wordmark: the placeholder logo until the owner supplies theirs. */
export function Wordmark({ mode = "light", className, fontFamily }: WordmarkProps) {
  return (
    <span
      className={cn(
        "font-display leading-none tracking-[-0.01em]",
        mode === "light" ? "text-navy" : "text-white-cool",
        className,
      )}
      style={{ fontFamily, fontVariationSettings: '"SOFT" 100, "WONK" 1' }}
    >
      Cozy <span className={cn("italic", mode === "light" ? "text-gold-text" : "text-gold")}>Gifting</span>
    </span>
  );
}
