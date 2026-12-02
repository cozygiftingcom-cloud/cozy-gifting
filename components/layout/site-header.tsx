"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { MegaMenu, MegaMenuLink } from "@/components/layout/mega-menu";
import { Drawer } from "@/components/ui/drawer";
import {
  BagIcon,
  ChevronDownIcon,
  GlobeIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/ui/icons";
import { brand } from "@/lib/brand";
import { categories, occasions, primaryLinks, recipients } from "@/lib/navigation";

type Panel = "menu" | "search" | "cart" | null;

const iconButton =
  "grid size-11 place-items-center rounded-full text-navy hover:bg-silver-30 focus-visible:bg-silver-30";

export function SiteHeader() {
  const [panel, setPanel] = useState<Panel>(null);
  const close = () => setPanel(null);

  return (
    <header className="border-border bg-bg/95 relative z-30 border-b backdrop-blur">
      <div className="mx-auto flex h-18 max-w-[var(--cg-container-max)] items-center gap-4 px-[var(--cg-gutter)]">
        <button
          type="button"
          className={`${iconButton} lg:hidden`}
          aria-label="Open menu"
          onClick={() => setPanel("menu")}
        >
          <MenuIcon className="size-6" />
        </button>

        <Logo className="mr-auto lg:mr-6" />

        <nav aria-label="Main" className="hidden flex-1 items-center gap-7 lg:flex">
          <Link
            href={primaryLinks.allGifts.href}
            className="text-navy hover:text-blue text-sm font-medium tracking-wide"
          >
            {primaryLinks.allGifts.label}
          </Link>
          <MegaMenu
            label="Categories"
            feature={
              <div className="bg-navy text-white-cool flex h-full flex-col justify-end gap-3 rounded-lg p-6">
                <p className="text-gold text-xs tracking-[0.2em] uppercase">Not sure where to start?</p>
                <p className="font-display text-2xl">Let the Gift Finder suggest something wonderful.</p>
                <Link
                  href={primaryLinks.giftFinder.href}
                  className="text-gold text-sm font-medium underline-offset-4 hover:underline"
                >
                  Open the Gift Finder
                </Link>
              </div>
            }
          >
            <ul className="grid grid-cols-2 gap-x-10 gap-y-6 xl:grid-cols-3">
              {categories.map((c) => (
                <li key={c.href}>
                  <MegaMenuLink {...c} />
                </li>
              ))}
            </ul>
          </MegaMenu>
          <MegaMenu label="Occasions">
            <div className="grid grid-cols-2 gap-10">
              <div>
                <p className="text-gold-text mb-4 text-xs tracking-[0.2em] uppercase">By occasion</p>
                <ul className="grid grid-cols-2 gap-x-8 gap-y-4">
                  {occasions.map((o) => (
                    <li key={o.href}>
                      <MegaMenuLink {...o} />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-gold-text mb-4 text-xs tracking-[0.2em] uppercase">By recipient</p>
                <ul className="flex flex-col gap-4">
                  {recipients.map((r) => (
                    <li key={r.href}>
                      <MegaMenuLink {...r} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MegaMenu>
          {[primaryLinks.luxury, primaryLinks.seasonal, primaryLinks.corporate, primaryLinks.giftFinder].map(
            (l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-navy hover:text-blue text-sm font-medium tracking-wide"
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-1">
          <LocaleSelector className="hidden xl:flex" />
          <button type="button" className={iconButton} aria-label="Search" onClick={() => setPanel("search")}>
            <SearchIcon className="size-5" />
          </button>
          <Link href="/account" className={`${iconButton} hidden sm:grid`} aria-label="Account">
            <UserIcon className="size-5" />
          </Link>
          <Link href="/wishlist" className={`${iconButton} hidden sm:grid`} aria-label="Wishlist">
            <HeartIcon className="size-5" />
          </Link>
          <button
            type="button"
            className={iconButton}
            aria-label="Shopping bag"
            onClick={() => setPanel("cart")}
          >
            <BagIcon className="size-5" />
          </button>
        </div>
      </div>

      <Drawer open={panel === "menu"} onClose={close} title="Menu" side="left">
        <MobileMenu onNavigate={close} />
      </Drawer>

      <Drawer open={panel === "search"} onClose={close} title="Search">
        <form action="/search" role="search" className="flex flex-col gap-3">
          <label htmlFor="site-search" className="text-sm font-medium">
            What are you looking for?
          </label>
          <input
            id="site-search"
            name="q"
            type="search"
            placeholder="Try “anniversary gift for her”"
            className="border-silver bg-bg-elevated h-12 rounded-md border px-4"
          />
          <p className="text-fg-muted text-sm">
            Search results come from the live catalogue once the store is connected.
          </p>
        </form>
      </Drawer>

      <Drawer open={panel === "cart"} onClose={close} title="Your bag">
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <BagIcon className="text-gold size-10" />
          <p className="font-display text-navy text-xl">Your bag is empty</p>
          <Link
            href={primaryLinks.allGifts.href}
            onClick={close}
            className="text-blue text-sm font-medium underline-offset-4 hover:underline"
          >
            Explore all gifts
          </Link>
        </div>
      </Drawer>
    </header>
  );
}

/** Currency and language selection. Activated with Shopify Markets in Phase 8. */
function LocaleSelector({ className }: { className?: string }) {
  return (
    <div className={`${className ?? ""} text-fg-muted items-center gap-1 text-sm`}>
      <GlobeIcon className="size-4" />
      <label className="sr-only" htmlFor="currency">
        Currency
      </label>
      <select
        id="currency"
        disabled
        title="Currency selection is enabled when international markets go live"
        className="cursor-not-allowed bg-transparent pr-1 text-sm"
        defaultValue="USD"
      >
        {brand.markets.map((m) => (
          <option key={m.currency} value={m.currency}>
            {m.currency}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="size-3 opacity-0" />
    </div>
  );
}

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const section = "mb-3 text-xs tracking-[0.2em] text-gold-text uppercase";
  const link = "flex min-h-11 items-center text-lg text-navy";
  return (
    <nav
      aria-label="Mobile"
      className="flex flex-col gap-8"
      onClick={(e) => (e.target as HTMLElement).closest("a") && onNavigate()}
    >
      <ul>
        {[
          primaryLinks.allGifts,
          primaryLinks.giftFinder,
          primaryLinks.luxury,
          primaryLinks.seasonal,
          primaryLinks.corporate,
        ].map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={`${link} font-display text-2xl`}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <details className="group" open>
        <summary className={`${section} flex cursor-pointer list-none items-center justify-between`}>
          Categories <ChevronDownIcon className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <ul>
          {categories.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className={link}>
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
      <details className="group">
        <summary className={`${section} flex cursor-pointer list-none items-center justify-between`}>
          Occasions <ChevronDownIcon className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <ul>
          {occasions.map((o) => (
            <li key={o.href}>
              <Link href={o.href} className={link}>
                {o.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
      <ul className="border-border border-t pt-6">
        {[
          { label: "Account", href: "/account" },
          { label: "Wishlist", href: "/wishlist" },
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ].map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-fg-muted flex min-h-11 items-center text-base">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
