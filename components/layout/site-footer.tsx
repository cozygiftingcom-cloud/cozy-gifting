import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { brand } from "@/lib/brand";
import { footerLinks } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white-cool">
      <div className="mx-auto grid max-w-[var(--cg-container-max)] gap-12 px-[var(--cg-gutter)] py-16 lg:grid-cols-[1.2fr_2fr]">
        <div className="flex flex-col gap-4">
          <Logo mode="dark" />
          <p className="text-silver max-w-xs text-sm">{brand.tagline}</p>
          <p className="text-silver text-sm">Gifts for the USA, UK, Australia and Canada.</p>
          {brand.supportEmail ? (
            <a
              href={`mailto:${brand.supportEmail}`}
              className="text-white-cool text-sm underline-offset-4 hover:underline"
            >
              {brand.supportEmail}
            </a>
          ) : null}
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerLinks.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <h2 className="text-gold mb-4 text-xs tracking-[0.2em] uppercase">{group.heading}</h2>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-white-cool/85 hover:text-gold text-sm">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-white-cool/10 border-t">
        <p className="text-silver mx-auto max-w-[var(--cg-container-max)] px-[var(--cg-gutter)] py-6 text-xs">
          © <CopyrightYear /> {brand.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/** Cached so the footer can still be prerendered; refreshes daily. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
