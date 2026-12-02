"use client";

import { useId, useState, type FormEvent } from "react";
import { buttonStyles } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { enquiryEmail, readEnquiry, type EnquiryErrors } from "@/features/corporate/enquiry";
import { countries } from "@/features/locale/countries";

type Sent = { to: string; subject: string; body: string };

/**
 * Corporate quote request. The site never sends email itself: it opens the shopper's
 * email app with the enquiry filled in, addressed to our support inbox.
 */
export function EnquiryForm({
  to,
  openEmail = (href) => window.location.assign(href),
}: {
  to: string;
  openEmail?: (href: string) => void;
}) {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState<Sent | null>(null);
  const ids = { country: useId(), message: useId(), status: useId() };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = readEnquiry(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.ok) {
      setErrors(result.errors);
      setSent(null);
      return;
    }
    setErrors({});
    const email = enquiryEmail(result.enquiry, to);
    setSent({ to, subject: email.subject, body: email.body });
    openEmail(email.href);
  }

  return (
    <section aria-labelledby="enquiry-heading" className="bg-ivory flex flex-col gap-6 rounded-lg p-6 sm:p-8">
      <div className="flex flex-col gap-2">
        <h2 id="enquiry-heading" className="font-display text-navy text-2xl">
          Request a quote
        </h2>
        <p className="text-fg-muted text-sm">
          For orders of 10 gifts or more. When you press the button, your email app opens with your enquiry
          filled in, ready for you to send to {to}. We reply with options and a quote.
        </p>
      </div>
      <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <TextField label="Your name" name="name" autoComplete="name" required error={errors.name} />
        <TextField
          label="Company"
          name="company"
          autoComplete="organization"
          required
          error={errors.company}
        />
        <TextField
          label="Work email"
          name="email"
          type="email"
          autoComplete="email"
          required
          error={errors.email}
        />
        <div className="flex flex-col gap-1.5">
          <label htmlFor={ids.country} className="text-fg text-sm font-medium">
            Deliver to
          </label>
          <select
            id={ids.country}
            name="country"
            defaultValue="US"
            className="border-silver bg-bg-elevated h-11 rounded-md border px-4"
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <TextField
          label="Number of gifts"
          name="quantity"
          type="number"
          inputMode="numeric"
          min={10}
          required
          error={errors.quantity}
        />
        <TextField
          label="Budget per gift (optional)"
          name="budget"
          placeholder="For example, $50"
          error={errors.budget}
        />
        <TextField
          label="Needed by (optional)"
          name="deliverBy"
          placeholder="For example, mid-December"
          error={errors.deliverBy}
        />
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={ids.message} className="text-fg text-sm font-medium">
            About the gifts
          </label>
          <textarea
            id={ids.message}
            name="message"
            rows={5}
            maxLength={2000}
            required
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? `${ids.message}-error` : undefined}
            placeholder="Who the gifts are for, the occasion, and any branding or card message you'd like."
            className={`bg-bg-elevated rounded-md border p-4 ${errors.message ? "border-danger" : "border-silver"}`}
          />
          {errors.message ? (
            <p id={`${ids.message}-error`} role="alert" className="text-danger text-sm">
              {errors.message}
            </p>
          ) : null}
        </div>
        <button type="submit" className={`${buttonStyles({ variant: "primary" })} self-start sm:col-span-2`}>
          Open my email app
        </button>
      </form>
      <div id={ids.status} aria-live="polite">
        {sent ? (
          <div className="border-border bg-bg-elevated flex flex-col gap-2 rounded-md border p-4 text-sm">
            <p className="text-navy font-medium">Your email app should now be open with your enquiry.</p>
            <p className="text-fg-muted">
              Please press Send there. If nothing opened, email{" "}
              <a className="text-navy underline" href={`mailto:${sent.to}`}>
                {sent.to}
              </a>{" "}
              with the subject &ldquo;{sent.subject}&rdquo; and these details:
            </p>
            <pre className="text-fg bg-ivory overflow-x-auto rounded p-3 whitespace-pre-wrap">
              {sent.body}
            </pre>
          </div>
        ) : null}
      </div>
    </section>
  );
}
