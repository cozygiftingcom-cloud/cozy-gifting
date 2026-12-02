import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "luxe" | "accent";
};

const tones = {
  neutral: "bg-silver-30 text-navy",
  luxe: "bg-gold/20 text-navy ring-1 ring-gold",
  accent: "bg-blue/10 text-blue-strong",
} as const;

/** Small label, e.g. "New" or "Corporate". Never used for fabricated claims. */
export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wider uppercase",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
