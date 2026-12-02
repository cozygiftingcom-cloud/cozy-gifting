import "server-only";
import { readServerEnv, type ServerEnv } from "@/lib/env";

/**
 * Cloudflare Workers AI over its REST API, on the free plan (a daily allowance; requests fail,
 * rather than bill, once it's used up). The token stays on the server.
 */
export const GIFT_MODEL = "@cf/meta/llama-3.1-8b-instruct-fp8-fast";

export class AiNotConfiguredError extends Error {
  constructor() {
    super("Workers AI is not configured");
    this.name = "AiNotConfiguredError";
  }
}

export class AiUnavailableError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "AiUnavailableError";
  }
}

export type ChatMessage = { role: "system" | "user"; content: string };

/** Runs a chat model and returns its JSON answer, constrained to `schema` where the model supports it. */
export async function runJson(
  messages: ChatMessage[],
  schema: Record<string, unknown>,
  options: { env?: ServerEnv; fetchImpl?: typeof fetch; maxTokens?: number } = {},
): Promise<unknown> {
  const env = options.env ?? readServerEnv();
  if (!env.CLOUDFLARE_ACCOUNT_ID || !env.CLOUDFLARE_AI_TOKEN) throw new AiNotConfiguredError();
  const fetchImpl = options.fetchImpl ?? fetch;

  let response: Response;
  try {
    response = await fetchImpl(
      `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${GIFT_MODEL}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${env.CLOUDFLARE_AI_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          messages,
          max_tokens: options.maxTokens ?? 400,
          temperature: 0.2,
          response_format: { type: "json_schema", json_schema: schema },
        }),
        signal: AbortSignal.timeout(15_000),
      },
    );
  } catch (error) {
    throw new AiUnavailableError(`Workers AI request failed: ${(error as Error).name}`);
  }
  if (!response.ok) throw new AiUnavailableError(`Workers AI responded ${response.status}`, response.status);

  const body = (await response.json()) as { success?: boolean; result?: { response?: unknown } };
  const answer = body.result?.response;
  if (!body.success || answer === undefined) throw new AiUnavailableError("Workers AI returned no answer");
  if (typeof answer !== "string") return answer;
  try {
    return JSON.parse(answer);
  } catch {
    throw new AiUnavailableError("Workers AI answer was not JSON");
  }
}
