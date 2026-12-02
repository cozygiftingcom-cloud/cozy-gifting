import { z } from "zod";
import { countries } from "@/features/locale/countries";

const text = (max: number) => z.string().trim().max(max);

/** What a business tells us about a corporate gifting order. */
export const enquirySchema = z.object({
  name: text(80).min(2, "Please enter your name."),
  company: text(120).min(2, "Please enter your company name."),
  email: z.email("Please enter a valid work email.").max(200),
  country: z.enum(countries.map((c) => c.code) as [string, ...string[]], "Please choose a country."),
  quantity: z.coerce
    .number("Please enter how many gifts you need.")
    .int("Please enter a whole number.")
    .min(10, "Corporate orders start at 10 gifts.")
    .max(100000, "Please enter a smaller number."),
  budget: text(40).optional(),
  deliverBy: text(40).optional(),
  message: text(2000).min(10, "Please tell us a little about the gifts you have in mind."),
});

export type Enquiry = z.infer<typeof enquirySchema>;

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/** Validates the form, returning either the enquiry or a message per field. */
export function readEnquiry(
  form: Record<string, unknown>,
): { ok: true; enquiry: Enquiry } | { ok: false; errors: EnquiryErrors } {
  const parsed = enquirySchema.safeParse(form);
  if (parsed.success) return { ok: true, enquiry: parsed.data };
  const errors: EnquiryErrors = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0] as keyof Enquiry;
    errors[key] ??= issue.message;
  }
  return { ok: false, errors };
}

/** The email the shopper's own email app sends to us. Nothing is sent by the website itself. */
export function enquiryEmail(enquiry: Enquiry, to: string): { subject: string; body: string; href: string } {
  const country = countries.find((c) => c.code === enquiry.country)?.name ?? enquiry.country;
  const subject = `Corporate gifting enquiry: ${enquiry.company}`;
  const body = [
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company}`,
    `Email: ${enquiry.email}`,
    `Deliver to: ${country}`,
    `Number of gifts: ${enquiry.quantity}`,
    `Budget per gift: ${enquiry.budget || "Not given"}`,
    `Needed by: ${enquiry.deliverBy || "Not given"}`,
    "",
    enquiry.message,
  ].join("\n");
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { subject, body, href };
}
