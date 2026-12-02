"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { formatMoney } from "@/lib/money";
import type { SearchSuggestions } from "@/lib/shopify/types";

type Status = "idle" | "loading" | "ready" | "not-connected" | "error";
type Option = { key: string; href: string; label: string };

const empty: SearchSuggestions = { queries: [], products: [], collections: [] };

/**
 * Search field with suggestions as you type (an ARIA combobox). Arrow keys move through
 * suggestions, Enter opens one, and Enter with none chosen runs a full search.
 */
export function SearchBox({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const id = useId();
  const listId = `${id}-list`;
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [results, setResults] = useState<SearchSuggestions>(empty);
  const [active, setActive] = useState(-1);
  const latest = useRef(0);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) return;
    const request = ++latest.current;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus("loading");
      try {
        const res = await fetch(`/api/search/suggest?q=${encodeURIComponent(q)}`, {
          signal: controller.signal,
        });
        const body = (await res.json()) as { status: string; data?: SearchSuggestions };
        if (request !== latest.current) return;
        if (body.status === "ok" && body.data) {
          setResults(body.data);
          setStatus("ready");
        } else {
          setResults(empty);
          setStatus(body.status === "not-connected" ? "not-connected" : "error");
        }
        setActive(-1);
      } catch (error) {
        if ((error as Error).name !== "AbortError" && request === latest.current) setStatus("error");
      }
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const showing = query.trim().length >= 2 && status !== "idle";
  const options: Option[] = showing
    ? [
        ...results.queries.map((q) => ({
          key: `q:${q}`,
          href: `/search?q=${encodeURIComponent(q)}`,
          label: q,
        })),
        ...results.collections.map((c) => ({ key: `c:${c.path}`, href: c.path, label: c.title })),
        ...results.products.map((p) => ({
          key: `p:${p.handle}`,
          href: `/products/${p.handle}`,
          label: p.title,
        })),
      ]
    : [];

  const go = (href: string) => {
    onNavigate?.();
    router.push(href);
  };

  const optionId = (i: number) => `${id}-opt-${i}`;
  const collectionStart = results.queries.length;
  const productStart = collectionStart + results.collections.length;

  return (
    <form
      action="/search"
      role="search"
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        const q = query.trim();
        if (active >= 0 && options[active]) go(options[active].href);
        else if (q) go(`/search?q=${encodeURIComponent(q.slice(0, 100))}`);
      }}
    >
      <label htmlFor={`${id}-input`} className="text-sm font-medium">
        What are you looking for?
      </label>
      <input
        id={`${id}-input`}
        name="q"
        type="search"
        role="combobox"
        aria-expanded={options.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? optionId(active) : undefined}
        autoComplete="off"
        maxLength={100}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          if (e.target.value.trim().length < 2) {
            setStatus("idle");
            setResults(empty);
            setActive(-1);
          }
        }}
        onKeyDown={(e) => {
          if (!options.length) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((a) => (a + 1) % options.length);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => (a <= 0 ? options.length - 1 : a - 1));
          } else if (e.key === "Escape" && active >= 0) {
            e.stopPropagation();
            setActive(-1);
          }
        }}
        placeholder="Try “anniversary gift for her”"
        className="border-silver bg-bg-elevated h-12 rounded-md border px-4"
      />

      <p className="sr-only" role="status" aria-live="polite">
        {status === "ready" ? `${options.length} suggestions` : ""}
      </p>

      <div id={listId} role="listbox" aria-label="Search suggestions" className="flex flex-col gap-4">
        {results.queries.length > 0 && showing ? (
          <Group title="Suggestions">
            {results.queries.map((q, i) => {
              return (
                <OptionRow
                  key={q}
                  id={optionId(i)}
                  active={active === i}
                  onSelect={() => go(options[i].href)}
                >
                  {q}
                </OptionRow>
              );
            })}
          </Group>
        ) : null}
        {results.collections.length > 0 && showing ? (
          <Group title="Collections">
            {results.collections.map((c, n) => {
              const i = collectionStart + n;
              return (
                <OptionRow key={c.path} id={optionId(i)} active={active === i} onSelect={() => go(c.path)}>
                  {c.title}
                </OptionRow>
              );
            })}
          </Group>
        ) : null}
        {results.products.length > 0 && showing ? (
          <Group title="Gifts">
            {results.products.map((p, n) => {
              const i = productStart + n;
              return (
                <OptionRow
                  key={p.handle}
                  id={optionId(i)}
                  active={active === i}
                  onSelect={() => go(`/products/${p.handle}`)}
                >
                  <span className="bg-ivory relative size-12 shrink-0 overflow-hidden rounded">
                    {p.featuredImage ? (
                      <Image src={p.featuredImage.url} alt="" fill sizes="48px" className="object-cover" />
                    ) : null}
                  </span>
                  <span className="flex flex-col">
                    <span>{p.title}</span>
                    <span className="text-fg-muted text-sm">{formatMoney(p.priceRange.minVariantPrice)}</span>
                  </span>
                </OptionRow>
              );
            })}
          </Group>
        ) : null}
      </div>

      {showing && status === "ready" && options.length === 0 ? (
        <p className="text-fg-muted text-sm">No suggestions. Press Enter to search everything.</p>
      ) : null}
      {showing && status === "not-connected" ? (
        <p className="text-fg-muted text-sm">Search opens once our catalogue is live.</p>
      ) : null}
      {showing && status === "error" ? (
        <p className="text-fg-muted text-sm">
          Suggestions aren&apos;t available right now. Press Enter to search.
        </p>
      ) : null}
    </form>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={title} className="flex flex-col gap-1">
      <p className="text-gold-text text-xs font-medium tracking-[0.2em] uppercase" aria-hidden="true">
        {title}
      </p>
      {children}
    </div>
  );
}

function OptionRow({
  id,
  active,
  onSelect,
  children,
}: {
  id: string;
  active: boolean;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      role="option"
      aria-selected={active}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onSelect}
      className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 ${active ? "bg-silver-30" : "hover:bg-silver-30"}`}
    >
      {children}
    </div>
  );
}
