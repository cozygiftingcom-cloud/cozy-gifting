"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDownIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

type MegaMenuProps = {
  label: string;
  children: ReactNode;
  /** Featured panel on the right side of the menu. */
  feature?: ReactNode;
};

/**
 * Desktop mega menu: opens on click, keyboard or hover; closes on Escape,
 * focus leaving, clicking elsewhere or choosing a link.
 */
export function MegaMenu({ label, children, feature }: MegaMenuProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  // A hover that already opened the menu shouldn't be undone by the click that follows it.
  const openedByHover = useRef(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const hover = (next: boolean) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(
      () => {
        openedByHover.current = next;
        setOpen(next);
      },
      next ? 120 : 200,
    );
  };

  return (
    <div
      ref={root}
      className="static"
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          clearTimeout(hoverTimer.current);
          if (openedByHover.current) {
            openedByHover.current = false;
            setOpen(true);
          } else {
            setOpen((v) => !v);
          }
        }}
        className="text-navy hover:text-blue flex h-11 items-center gap-1 text-sm font-medium tracking-wide"
      >
        {label}
        <ChevronDownIcon className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      <div
        id={id}
        hidden={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className="border-border bg-bg-elevated absolute inset-x-0 top-full z-40 border-t shadow-lg"
      >
        <div className="mx-auto grid max-w-[var(--cg-container-max)] grid-cols-[1fr_20rem] gap-10 px-[var(--cg-gutter)] py-10">
          <div>{children}</div>
          {feature ? <div>{feature}</div> : null}
        </div>
      </div>
    </div>
  );
}

export function MegaMenuLink({
  href,
  label,
  description,
}: {
  href: string;
  label: string;
  description?: string;
}) {
  return (
    <Link href={href} className="group hover:bg-ivory -m-2 flex flex-col gap-0.5 rounded-md p-2">
      <span className="text-navy group-hover:text-blue font-medium">{label}</span>
      {description ? <span className="text-fg-muted text-sm">{description}</span> : null}
    </Link>
  );
}
