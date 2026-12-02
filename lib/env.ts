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
  /** Signing key shown in Shopify Admin > Settings > Notifications > Webhooks. */
  SHOPIFY_WEBHOOK_SECRET: z.string().min(1).optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function readServerEnv(source: Record<string, string | undefined> = process.env): ServerEnv {
  const parsed = serverEnvSchema.safeParse(source);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
    // Never print values, only the names of invalid variables.
    throw new Error(`Invalid server environment variables: ${fields}`);
  }
  return parsed.data;
}
