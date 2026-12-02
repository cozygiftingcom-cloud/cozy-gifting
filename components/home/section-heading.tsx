import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  tone = "light",
  className,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", className)}>
      <p
        className={cn(
          "text-xs font-medium tracking-[0.2em] uppercase",
          tone === "light" ? "text-gold-text" : "text-gold",
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "font-display text-3xl leading-tight sm:text-4xl",
          tone === "light" ? "text-navy" : "text-white-cool",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p className={cn("text-base", tone === "light" ? "text-fg-muted" : "text-silver")}>{intro}</p>
      ) : null}
    </div>
  );
}
