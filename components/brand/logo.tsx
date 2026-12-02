import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { cn } from "@/lib/utils/cn";

/**
 * The site logo, used in the header and footer.
 * Placeholder: a text wordmark until the owner supplies their own logo.
 * To swap in the real logo, replace the <Wordmark> below with an <Image> (light and dark versions).
 */
export function Logo({ mode = "light", className }: { mode?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" aria-label="Cozy Gifting home" className={cn("inline-flex items-center", className)}>
      <Wordmark mode={mode} className="text-2xl" />
    </Link>
  );
}
