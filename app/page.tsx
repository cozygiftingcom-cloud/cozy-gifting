import Link from "next/link";
import { HeroGift } from "@/components/home/hero-gift";
import { SectionHeading } from "@/components/home/section-heading";
import { Container } from "@/components/layout/container";
import { Badge, buttonStyles } from "@/components/ui";
import { ArrowRightIcon } from "@/components/ui/icons";
import { brand } from "@/lib/brand";
import { cacheLife } from "next/cache";
import { categoryTiles, featuredCollections, homeOccasions, spotlightFor } from "@/lib/home-content";
import { primaryLinks, recipients } from "@/lib/navigation";
import { cn } from "@/lib/utils/cn";

/**
 * Homepage (Phase 2 design prototype).
 * Product, review and newsletter areas show honest empty or preview states until
 * Shopify (Phase 4) and email marketing (Phase 9) are connected.
 */
export default function HomePage() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <ShopByCategory />
      <FeaturedCollections />
      <ShopByOccasion />
      <ProductShowcase />
      <SeasonalShowcase />
      <GiftAssistantTeaser />
      <LuxuryGallery />
      <CorporateGifting />
      <BrandStory />
      <Reviews />
      <Newsletter />
    </main>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-navy text-white-cool relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgb(36_107_206/0.35),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgb(201_166_107/0.18),transparent_50%)]" />
      <Container className="relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
        <div className="flex flex-col items-start gap-6">
          <p className="text-gold text-xs font-medium tracking-[0.25em] uppercase">{brand.tagline}</p>
          <h1
            id="hero-title"
            className="font-display text-4xl leading-[1.08] sm:text-6xl lg:text-7xl"
            style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}
          >
            {brand.heroHeadline}
          </h1>
          <p className="text-silver max-w-lg text-lg">
            A curated boutique of gifts for every person and every occasion, chosen to make giving feel
            effortless and receiving feel unforgettable.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={primaryLinks.allGifts.href} className={buttonStyles({ variant: "luxe", size: "lg" })}>
              Explore all gifts
            </Link>
            <Link
              href={primaryLinks.giftFinder.href}
              className={cn(
                buttonStyles({ variant: "secondary", size: "lg" }),
                "border-white-cool/40 text-white-cool hover:bg-white-cool hover:text-navy",
              )}
            >
              Find the perfect gift
            </Link>
          </div>
        </div>
        <HeroGift className="mx-auto max-w-64 sm:max-w-sm lg:max-w-md" />
      </Container>
    </section>
  );
}

function ShopByCategory() {
  return (
    <section aria-labelledby="categories-title" className="py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          id="categories-title"
          eyebrow="Shop by category"
          title="Something wonderful for everyone"
        />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categoryTiles.map((c, i) => (
            <li key={c.href} className={cn(i === 0 && "col-span-2 row-span-2")}>
              <Link
                href={c.href}
                className={cn(
                  "group flex h-full min-h-40 flex-col justify-end gap-1 rounded-lg bg-gradient-to-br p-5 shadow-sm transition-shadow hover:shadow-md",
                  c.art,
                  i === 0 && "min-h-56 md:min-h-84",
                  c.dark ? "text-white-cool" : "text-navy",
                )}
              >
                <span className={cn("font-display leading-tight", i === 0 ? "text-3xl" : "text-xl")}>
                  {c.label}
                </span>
                <span className={cn("text-sm", c.dark ? "text-silver" : "text-navy-60")}>
                  {c.description}
                </span>
                <ArrowRightIcon className="mt-2 size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={primaryLinks.allGifts.href}
              className="border-silver text-navy hover:border-navy flex h-full min-h-40 flex-col justify-end gap-1 rounded-lg border border-dashed p-5"
            >
              <span className="font-display text-xl">All gifts</span>
              <span className="text-navy-60 text-sm">Browse the full boutique</span>
              <ArrowRightIcon className="mt-2 size-5" />
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}

function FeaturedCollections() {
  return (
    <section aria-labelledby="collections-title" className="bg-ivory py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading id="collections-title" eyebrow="Featured collections" title="Curated with care" />
        <ul className="grid gap-6 md:grid-cols-3">
          {featuredCollections.map((c, i) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="group bg-bg-elevated flex h-full flex-col overflow-hidden rounded-lg shadow-sm transition-shadow hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "relative h-48 overflow-hidden",
                    ["bg-navy", "bg-[#dfe7f3]", "bg-[#e8d9bb]"][i % 3],
                  )}
                >
                  <span className="border-gold/60 absolute -right-6 -bottom-10 size-40 rounded-full border-[10px]" />
                  <span className="bg-blue/80 absolute top-8 left-8 size-16 rotate-12 rounded-md" />
                  <span className="bg-gold absolute top-6 left-[45%] size-3 rotate-45" />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h3 className="font-display text-navy text-2xl">{c.title}</h3>
                  <p className="text-fg-muted">{c.text}</p>
                  <span className="text-blue mt-auto inline-flex items-center gap-2 pt-3 text-sm font-medium">
                    Shop the collection
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function ShopByOccasion() {
  const pill =
    "inline-flex min-h-11 items-center rounded-full border border-silver px-5 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white-cool";
  return (
    <section aria-labelledby="occasions-title" className="py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        <SectionHeading
          id="occasions-title"
          eyebrow="Shop by occasion"
          title="For every moment worth celebrating"
          intro="From birthdays to thank-yous, find gifts chosen for the day, or for the person."
        />
        <div className="flex flex-col gap-8">
          <ul className="flex flex-wrap gap-3">
            {homeOccasions.map((o) => (
              <li key={o.href}>
                <Link href={o.href} className={pill}>
                  {o.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <p className="text-gold-text text-xs font-medium tracking-[0.2em] uppercase">Or by recipient</p>
            <ul className="flex flex-wrap gap-3">
              {recipients.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className={pill}>
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Bestsellers / New Arrivals. Layout preview only: real products load from Shopify in Phase 4. */
function ProductShowcase() {
  return (
    <section aria-labelledby="showcase-title" className="bg-white-cool py-20">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            id="showcase-title"
            eyebrow="Bestsellers & new arrivals"
            title="Loved gifts, fresh finds"
          />
          <Badge tone="accent">Layout preview</Badge>
        </div>
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4" aria-describedby="showcase-note">
          {[0, 1, 2, 3].map((i) => (
            <li key={i} className="flex flex-col gap-3" aria-hidden="true">
              <div className="from-silver-30 to-ivory aspect-[4/5] rounded-lg bg-gradient-to-br" />
              <div className="bg-silver-30 h-4 w-3/4 rounded-full" />
              <div className="bg-silver-30 h-4 w-1/3 rounded-full" />
            </li>
          ))}
        </ul>
        <p id="showcase-note" className="text-fg-muted text-sm">
          Products will appear here once our catalogue is live.
        </p>
      </Container>
    </section>
  );
}

/** Changes with the gifting calendar; re-checked every few hours. */
async function SeasonalShowcase() {
  "use cache";
  cacheLife("hours");
  const seasonalSpotlight = spotlightFor(new Date());
  return (
    <section aria-labelledby="seasonal-title" data-season={seasonalSpotlight.id} className="py-20">
      <Container>
        <div className="text-white-cool relative overflow-hidden rounded-lg bg-[linear-gradient(120deg,#1b56a8,#101c2d_70%)] px-6 py-14 sm:px-12">
          <span
            aria-hidden="true"
            className="border-gold/40 absolute -top-16 -right-16 hidden size-64 rounded-full border-[18px] sm:block"
          />
          <span aria-hidden="true" className="bg-gold absolute right-24 bottom-10 size-4 rotate-45" />
          <div className="relative flex max-w-xl flex-col items-start gap-5">
            <SectionHeading
              id="seasonal-title"
              tone="dark"
              eyebrow={seasonalSpotlight.eyebrow}
              title={seasonalSpotlight.title}
              intro={seasonalSpotlight.text}
            />
            <Link href={seasonalSpotlight.href} className={buttonStyles({ variant: "luxe" })}>
              {seasonalSpotlight.cta}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function GiftAssistantTeaser() {
  return (
    <section aria-labelledby="assistant-title" className="pb-20">
      <Container>
        <div className="border-border bg-bg-elevated grid items-center gap-10 rounded-lg border p-6 sm:p-12 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-5">
            <SectionHeading
              id="assistant-title"
              eyebrow="AI Gift Assistant"
              title="Tell us who it's for. We'll help you find it."
              intro="Share a little about the person, the occasion and your budget, and our gift assistant will suggest ideas from our real catalogue."
            />
            <Link href={primaryLinks.giftFinder.href} className={buttonStyles({ variant: "primary" })}>
              Find a gift
            </Link>
          </div>
          <div aria-hidden="true" className="bg-ivory flex flex-col gap-3 rounded-lg p-6">
            <p className="bg-navy text-white-cool max-w-[80%] self-end rounded-lg rounded-br-sm px-4 py-3 text-sm">
              My sister loves cooking and just moved into her first home.
            </p>
            <p className="bg-bg-elevated text-navy max-w-[80%] rounded-lg rounded-bl-sm px-4 py-3 text-sm shadow-sm">
              Here are a few gifts from our boutique that suit a new home cook, with a note on each.
            </p>
            <p className="text-fg-muted text-center text-xs">Example conversation</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function LuxuryGallery() {
  return (
    <section aria-labelledby="luxury-title" className="bg-navy text-white-cool py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div aria-hidden="true" className="grid grid-cols-3 items-center gap-3">
          {[
            ["h-36", "h-44"],
            ["h-48", "h-36"],
            ["h-40", "h-40"],
          ].map((col, c) => (
            <div key={c} className={cn("flex flex-col gap-3", c === 1 && "translate-y-6")}>
              {col.map((h, r) => (
                <div
                  key={r}
                  className={cn(
                    "border-gold/30 rounded-md border bg-[linear-gradient(160deg,rgb(201_166_107/0.28),rgb(16_28_45/0.2))]",
                    h,
                  )}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col items-start gap-6">
          <SectionHeading
            id="luxury-title"
            tone="dark"
            eyebrow="The Luxury Gift Gallery"
            title="Gifts that leave a lasting impression"
            intro="Our most considered pieces, presented like a private gallery and chosen to be remembered."
          />
          <Link
            href={primaryLinks.luxury.href}
            className={cn(
              buttonStyles({ variant: "secondary" }),
              "border-gold text-gold hover:bg-gold hover:text-navy",
            )}
          >
            Enter the gallery
          </Link>
        </div>
      </Container>
    </section>
  );
}

function CorporateGifting() {
  const points = ["Gifts for clients, teams and events", "Quotes for larger orders"];
  return (
    <section aria-labelledby="corporate-title" className="py-20">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          id="corporate-title"
          eyebrow="Corporate gifting"
          title="Thoughtful gifting for your business"
          intro="Celebrate milestones, welcome new starters and thank your clients with gifts that reflect your brand."
        />
        <div className="flex flex-col items-start gap-6">
          <ul className="flex flex-col gap-3">
            {points.map((p) => (
              <li key={p} className="text-navy flex items-center gap-3">
                <span aria-hidden="true" className="bg-gold size-2 rotate-45" />
                {p}
              </li>
            ))}
          </ul>
          <Link href={primaryLinks.corporate.href} className={buttonStyles({ variant: "primary" })}>
            Explore corporate gifting
          </Link>
        </div>
      </Container>
    </section>
  );
}

function BrandStory() {
  return (
    <section aria-labelledby="story-title" className="bg-ivory py-24">
      <Container className="flex flex-col items-center gap-6 text-center">
        <p className="text-gold-text text-xs font-medium tracking-[0.2em] uppercase">Our story</p>
        <h2
          id="story-title"
          className="font-display text-navy max-w-3xl text-3xl leading-snug sm:text-5xl"
          style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}
        >
          We believe the right gift can make someone&apos;s whole day.
        </h2>
        <p className="text-fg-muted max-w-2xl text-lg">
          Cozy Gifting brings together gifts we would be proud to give ourselves: elegant, joyful and a little
          unexpected. Our aim is simple: to make every gift feel extraordinary.
        </p>
        <Link href="/about" className="text-blue inline-flex min-h-11 items-center gap-2 font-medium">
          Read our story <ArrowRightIcon className="size-4" />
        </Link>
      </Container>
    </section>
  );
}

/** Real, verified reviews only. Empty until customers leave them after launch. */
function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="py-20">
      <Container className="flex flex-col items-center gap-4 text-center">
        <SectionHeading
          id="reviews-title"
          eyebrow="Customer reviews"
          title="Your stories, coming soon"
          intro="We're a new boutique, so we don't have reviews yet. Genuine reviews from verified customers will appear here after launch."
          className="items-center"
        />
      </Container>
    </section>
  );
}

/** Newsletter sign-up. Disabled until email marketing is set up (Phase 9). */
function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="bg-white-cool py-20">
      <Container className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          id="newsletter-title"
          eyebrow="Stay in the loop"
          title="Gift ideas, delivered occasionally"
          intro="Seasonal gift guides and new arrivals, without the clutter."
        />
        <form className="flex flex-col gap-3" aria-describedby="newsletter-note">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Your email address"
              disabled
              className="border-silver bg-bg-elevated h-12 flex-1 rounded-full border px-5 disabled:cursor-not-allowed"
            />
            <button
              type="submit"
              disabled
              className={cn(buttonStyles(), "h-12 disabled:cursor-not-allowed disabled:opacity-50")}
            >
              Subscribe
            </button>
          </div>
          <p id="newsletter-note" className="text-fg-muted text-sm">
            Sign-ups open when we launch.
          </p>
        </form>
      </Container>
    </section>
  );
}
