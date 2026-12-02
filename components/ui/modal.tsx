"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
};

/** Centred dialog for confirmations, quick views and forms. Native <dialog> for accessibility. */
export function Modal({ open, onClose, title, children, className }: ModalProps) {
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
        if (e.target === ref.current) onClose();
      }}
      className={cn(
        "bg-bg-elevated text-fg backdrop:bg-navy/40 m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg p-0 shadow-lg",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 px-6 pt-6">
        <h2 className="font-display text-navy text-2xl">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          className="hover:bg-silver-30 grid size-11 shrink-0 place-items-center rounded-full"
          aria-label="Close"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>
      <div className="px-6 pt-4 pb-6">{children}</div>
    </dialog>
  );
}
