import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EmptyState } from "@/components/catalog/empty-state";
import { ProductGrid } from "@/components/catalog/product-card";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { buttonStyles } from "@/components/ui/button";
import {
  budgets,
  hasCriteria,
  parseCriteria,
  priceFilter,
  priceQuery,
  type FinderCriteria,
} from "@/features/gift-finder/criteria";
import { occasionListings, recipientListings } from "@/lib/collections";
import { GiftAssistant } from "@/features/gift-assistant/gift-assistant";
import { findGifts } from "@/lib/shopify/catalog";

export const metadata: Metadata = {
  title: "Gift Finder",
  description: "Tell us who it's for, the occasion and your budget, and see gifts that fit.",
};

export default function GiftFinderPage({ searchParams }: PageProps<"/gift-finder">) {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="Gift Finder"
        title="Find the perfect gift"
        intro="Choose who it's for, the occasion and your budget. Pick as many or as few as you like."
      />
      <Container className="flex flex-col gap-12 py-12">
        <GiftAssistant />
        <h2 className="font-display text-navy text-2xl">Or choose step by step</h2>
        <Suspense fallback={<FinderForm criteria={parseCriteria({})} loading />}>
          {searchParams.then((params) => {
            const criteria = parseCriteria(params);
            return (
              <>
                <FinderForm criteria={criteria} />
                {hasCriteria(criteria) ? <Results criteria={criteria} /> : null}
              </>
            );
          })}
        </Suspense>
      </Container>
    </main>
  );
}

/** A plain GET form: works before JavaScript loads, and results have shareable URLs. */
function FinderForm({ criteria, loading }: { criteria: FinderCriteria; loading?: boolean }) {
  // The placeholder form is swapped for the real one as soon as the URL's choices are read.
  return (
    <form action="/gift-finder" aria-busy={loading || undefined} className="flex flex-col gap-8">
      <Choices
        legend="Who is it for?"
        name="who"
        selected={criteria.recipient?.slug}
        options={recipientListings.map((l) => ({ value: l.slug, label: l.title.replace(/^Gifts f/, "F") }))}
      />
      <Choices
        legend="What's the occasion?"
        name="occasion"
        selected={criteria.occasion?.slug}
        options={occasionListings.map((l) => ({ value: l.slug, label: l.title.replace(/ gifts$/, "") }))}
      />
      <Choices
        legend="Your budget"
        name="budget"
        selected={criteria.budget?.slug}
        options={budgets.map((b) => ({ value: b.slug, label: b.label }))}
      />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className={buttonStyles({ variant: "luxe", size: "lg" })}>
          Show gifts
        </button>
        {hasCriteria(criteria) ? (
          <Link href="/gift-finder" className="text-navy text-sm underline">
            Start again
          </Link>
        ) : null}
      </div>
    </form>
  );
}

function Choices({
  legend,
  name,
  selected,
  options,
}: {
  legend: string;
  name: string;
  selected?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="font-display text-navy mb-3 text-xl">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        <Chip name={name} value="" label="Any" checked={!selected} />
        {options.map((o) => (
          <Chip key={o.value} name={name} value={o.value} label={o.label} checked={selected === o.value} />
        ))}
      </div>
    </fieldset>
  );
}

function Chip({
  name,
  value,
  label,
  checked,
}: {
  name: string;
  value: string;
  label: string;
  checked: boolean;
}) {
  return (
    <label className="border-silver text-navy has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white-cool has-[:focus-visible]:outline-blue cursor-pointer rounded-full border px-4 py-2 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2">
      <input type="radio" name={name} value={value} defaultChecked={checked} className="sr-only" />
      {label}
    </label>
  );
}

async function Results({ criteria }: { criteria: FinderCriteria }) {
  const handles = [criteria.recipient?.shopifyHandle, criteria.occasion?.shopifyHandle].filter(
    (h): h is string => !!h,
  );
  const result = await findGifts(handles, priceFilter(criteria.budget), priceQuery(criteria.budget));

  if (result.status === "not-connected") {
    return (
      <EmptyState
        title="Gift ideas arrive soon"
        action={{ label: "Browse all gifts", href: "/collections/all" }}
      >
        The Gift Finder shows gifts from our catalogue, which is being prepared.
      </EmptyState>
    );
  }
  if (!result.data.length) {
    return (
      <EmptyState title="No gifts match yet" action={{ label: "Browse all gifts", href: "/collections/all" }}>
        Try a different budget, or choose &ldquo;Any&rdquo; for one of the questions.
      </EmptyState>
    );
  }
  return (
    <section aria-labelledby="finder-results" className="flex flex-col gap-6">
      <h2 id="finder-results" className="font-display text-navy text-2xl">
        {result.data.length} {result.data.length === 1 ? "gift" : "gifts"} that fit
      </h2>
      <ProductGrid products={result.data} />
    </section>
  );
}
