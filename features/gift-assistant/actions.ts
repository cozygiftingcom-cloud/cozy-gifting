"use server";

import { z } from "zod";
import { suggestGifts, type AssistantResult } from "@/features/gift-assistant/assistant";

export type AssistantState = { status: "idle" } | { status: "invalid"; message: string } | AssistantResult;

const input = z.string().trim().min(8).max(500);

export async function askGiftAssistant(_prev: AssistantState, formData: FormData): Promise<AssistantState> {
  const request = input.safeParse(formData.get("request"));
  if (!request.success) {
    return { status: "invalid", message: "Tell us a little more, for example who it's for and your budget." };
  }
  return suggestGifts(request.data);
}
