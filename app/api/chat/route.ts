import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, UIMessage } from "ai";
import { MARCUS_AURELIUS_PROMPT } from "@/lib/systemPrompt";

// Allow up to 30 seconds of streaming
export const maxDuration = 30;

const openrouter = createOpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  headers: {
    "HTTP-Referer": process.env.OPENROUTER_SITE_URL ?? "http://localhost:3000",
    "X-Title": process.env.OPENROUTER_SITE_NAME ?? "Stoic.ai",
  },
});

const modelName =
  process.env.OPENROUTER_MODEL ?? "stepfun/step-3.5-flash:free";

export async function POST(req: Request) {
  if (!process.env.OPENROUTER_API_KEY) {
    return new Response("Missing OPENROUTER_API_KEY", { status: 500 });
  }

  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = await streamText({
    model: openrouter.chat(modelName),
    system: MARCUS_AURELIUS_PROMPT,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: 600,
    temperature: 0.8,
  });

  return result.toUIMessageStreamResponse();
}