"use client";

import Link from "next/link";
import { useActionState, useId } from "react";
import { buttonStyles } from "@/components/ui/button";
import { joinNewsletter, type NewsletterState } from "@/features/newsletter/actions";
import { cn } from "@/lib/utils/cn";

/** Newsletter sign-up, saved in Shopify as a subscribed customer. Shown only when sign-ups are set up. */
export function NewsletterForm() {
  const [state, action, pending] = useActionState<NewsletterState, FormData>(joinNewsletter, {
    status: "idle",
  });
  const id = useId();

  if (state.status === "done") {
    return (
      <p role="status" className="text-navy text-lg">
        Thank you for joining. Our next gift guide will land in your inbox.
      </p>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-3" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Your email address"
          aria-describedby={`${id}-status`}
          className="border-silver bg-bg-elevated h-12 flex-1 rounded-full border px-5"
        />
        <button type="submit" disabled={pending} className={cn(buttonStyles(), "h-12")}>
          {pending ? "Joining…" : "Subscribe"}
        </button>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <label className="text-fg-muted flex items-start gap-2 text-sm">
        <input type="checkbox" name="consent" value="yes" required className="mt-1" />
        <span>
          I&apos;d like gift guides and news from Cozy Gifting by email. I can unsubscribe at any time. See
          our{" "}
          <Link href="/policies/privacy" className="text-navy underline">
            privacy policy
          </Link>
          .
        </span>
      </label>
      <p
        id={`${id}-status`}
        role="status"
        className={cn("text-sm", state.status === "error" ? "text-danger" : "sr-only")}
      >
        {state.message ?? ""}
      </p>
    </form>
  );
}
