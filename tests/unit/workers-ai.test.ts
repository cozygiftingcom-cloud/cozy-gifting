// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { AiNotConfiguredError, AiUnavailableError, GIFT_MODEL, runJson } from "@/lib/ai/workers-ai";
import type { ServerEnv } from "@/lib/env";

const env = {
  SHOPIFY_STOREFRONT_API_VERSION: "2026-10",
  CLOUDFLARE_ACCOUNT_ID: "0123456789abcdef0123456789abcdef",
  CLOUDFLARE_AI_TOKEN: "test-token-not-real",
} as ServerEnv;

describe("runJson", () => {
  it("needs both Cloudflare values", async () => {
    await expect(runJson([], {}, { env: { ...env, CLOUDFLARE_AI_TOKEN: undefined } })).rejects.toBeInstanceOf(
      AiNotConfiguredError,
    );
  });

  it("calls the account's model with the token and parses a JSON string answer", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(Response.json({ success: true, result: { response: '{"picks":[]}' } }));
    expect(await runJson([{ role: "user", content: "hi" }], {}, { env, fetchImpl })).toEqual({ picks: [] });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe(
      `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${GIFT_MODEL}`,
    );
    expect(init.headers.Authorization).toBe("Bearer test-token-not-real");
  });

  it("treats a used-up daily allowance as unavailable", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("limit", { status: 429 }));
    await expect(runJson([], {}, { env, fetchImpl })).rejects.toBeInstanceOf(AiUnavailableError);
  });
});
