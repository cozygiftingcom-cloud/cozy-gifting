"use server";

import { z } from "zod";
import { NewsletterNotConfiguredError, subscribeToNewsletter } from "@/features/newsletter/subscribe";

export type NewsletterState = { status: "idle" | "done" | "error"; message?: string };

const schema = z.object({
  email: z.email().max(200),
  consent: z.literal("yes"),
  // Hidden field people never see; bots that fill every field are ignored.
  website: z.literal("").optional(),
});

export async function joinNewsletter(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const input = schema.safeParse(Object.fromEntries(formData));
  if (!input.success) {
    const issue = input.error.issues[0]?.path[0];
    if (issue === "website") return { status: "done" };
    return {
      status: "error",
      message:
        issue === "consent"
          ? "Please tick the box to agree to our emails."
          : "Please enter a valid email address.",
    };
  }
  try {
    await subscribeToNewsletter(input.data.email.toLowerCase());
    return { status: "done" };
  } catch (error) {
    if (error instanceof NewsletterNotConfiguredError) {
      return { status: "error", message: "Sign-ups open when we launch." };
    }
    console.error("Newsletter sign-up failed", (error as Error).message);
    return { status: "error", message: "We couldn't sign you up just now. Please try again." };
  }
}
