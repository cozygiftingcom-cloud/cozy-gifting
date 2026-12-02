import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

/** Centred page container with responsive side gutters. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[var(--cg-container-max)] px-[var(--cg-gutter)]", className)}
      {...props}
    />
  );
}
