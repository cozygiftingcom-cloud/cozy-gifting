import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: "elevated" | "warm" | "inverse";
};

const toneClasses = {
  elevated: "bg-bg-elevated text-fg",
  warm: "bg-ivory text-fg",
  inverse: "bg-navy text-white-cool",
} as const;

/** Surface for products, collections and content blocks. */
export function Card({ tone = "elevated", className, ...props }: CardProps) {
  return (
    <div
      className={cn("border-border rounded-lg border p-6 shadow-sm", toneClasses[tone], className)}
      {...props}
    />
  );
}
