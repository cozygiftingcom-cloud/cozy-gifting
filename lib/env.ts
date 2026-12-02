import "server-only";
import { z } from "zod";

/**
 * Server-side environment variables. Imported only from server code;
 * the "server-only" import makes the build fail if a client component imports it.
 * Shopify values are optional until Phase 4 connects the store.
 */
const serverEnvSchema = z.object({
  SHOPIFY_STORE_DOMAIN: z
    .string()
    .regex(/^[a-z0-9-]+\.myshopify\.com$/, "Use the *.myshopify.com domain")
    .optional(),
  SHOPIFY_STOREFRONT_API_VERSION: z
    .string()
    .regex(/^\d{4}-\d{2}$/, "Format: YYYY-MM")
    .default("2026-10"),
  SHOPIFY_STOREFRONT_PRIVATE_TOKEN: z.string().min(1).optional(),
  /**
   * Admin API token from a Shopify custom app with only the write_customers scope.
   * Used solely to record newsletter sign-ups; the newsletter form stays off without it.
   */
  SHOPIFY_ADMIN_ACCESS_TOKEN: z.string().min(1).optional(),
  /** Signing key shown in Shopify Admin > Settings > Notifications > Webhooks. */
  SHOPIFY_WEBHOOK_SECRET: z.string().min(1).optional(),
  /** Cloudflare Workers AI (free plan) for the Gift Assistant. Both optional: without them the quiz finder is used. */
  CLOUDFLARE_ACCOUNT_ID: z
    .string()
    .regex(/^[a-f0-9]{32}$/, "Use the 32-character Account ID from the Cloudflare dashboard")
    .optional(),
  CLOUDFLARE_AI_TOKEN: z.string().min(1).optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function readServerEnv(source: Record<string, string | undefined> = process.env): ServerEnv {
  // Blank lines copied from .env.example ("NAME=") mean "not set", not an invalid value.
  const present = Object.fromEntries(Object.entries(source).filter(([, value]) => value !== ""));
  const parsed = serverEnvSchema.safeParse(present);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
    // Never print values, only the names of invalid variables.
    throw new Error(`Invalid server environment variables: ${fields}`);
  }
  return parsed.data;
}
