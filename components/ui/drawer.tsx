"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: "left" | "right";
  children: ReactNode;
  className?: string;
};

/**
 * Slide-in panel built on the native <dialog> element, which gives focus trapping,
 * Escape to close and an inert page behind it for free.
 */
export function Drawer({ open, onClose, title, side = "right", children, className }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // click on the backdrop
      }}
      className={cn(
        "bg-bg-elevated text-fg backdrop:bg-navy/40 m-0 h-dvh max-h-none w-full max-w-md p-0 shadow-lg",
        side === "right" ? "ml-auto" : "mr-auto",
        className,
      )}
    >
      <div className="flex h-full flex-col">
        <div className="border-border flex items-center justify-between border-b px-6 py-4">
          <h2 className="font-display text-navy text-xl">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="hover:bg-silver-30 grid size-11 place-items-center rounded-full"
            aria-label="Close"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
      </div>
    </dialog>
  );
}
