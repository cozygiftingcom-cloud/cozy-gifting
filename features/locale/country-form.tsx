"use client";

import { useId } from "react";
import { ChevronDownIcon, GlobeIcon } from "@/components/ui/icons";
import { chooseCountry } from "@/features/locale/actions";
import { countries } from "@/features/locale/countries";
import type { MarketCountry } from "@/lib/brand";

/** "Ship to" country picker. Saves on change; the button covers browsers without JavaScript. */
export function CountryForm({ country, className }: { country: MarketCountry; className?: string }) {
  const id = useId();
  return (
    <form action={chooseCountry} className={`${className ?? ""} text-fg-muted items-center gap-1 text-sm`}>
      <GlobeIcon className="size-4 shrink-0" />
      <label htmlFor={id} className="sr-only">
        Ship to
      </label>
      <span aria-hidden className="hidden 2xl:inline">
        Ship to
      </span>
      <div className="relative flex items-center">
        <select
          id={id}
          name="country"
          defaultValue={country}
          key={country}
          onChange={(e) => e.currentTarget.form?.requestSubmit()}
          className="text-navy min-h-11 cursor-pointer appearance-none bg-transparent pr-5 text-sm"
        >
          {countries.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-0 size-3" />
      </div>
      <noscript>
        <button type="submit" className="text-navy underline">
          Save
        </button>
      </noscript>
    </form>
  );
}
