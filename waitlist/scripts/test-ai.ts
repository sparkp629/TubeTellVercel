/**
 * Test Vercel AI Gateway + AI SDK
 *
 * - Mode Vercel (déployé) : model = "anthropic/claude-3-haiku" → routé via AI Gateway
 * - Mode local : model = "openai/gpt-4o" → direct OpenAI (nécessite OPENAI_API_KEY)
 *
 * Usage:
 *   npx tsx scripts/test-ai.ts           # Test direct OpenAI
 *   npx AI_USE_GATEWAY=1 npx tsx scripts/test-ai.ts  # Force AI Gateway
 */
import { generateText, type LanguageModel } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { createGateway } from "@ai-sdk/gateway";
import { config } from "dotenv";
config({ path: ".env.local" });

async function test() {
  const useGateway = process.env.AI_USE_GATEWAY === "1";
  const apiKey = process.env.OPENAI_API_KEY || "";
  const prompt = "Invent a new holiday and describe its traditions.";

  let model: LanguageModel;

  if (useGateway) {
    const gateway = createGateway();
    model = gateway("anthropic/claude-3-haiku");
    console.log("Mode : Vercel AI Gateway (model: anthropic/claude-3-haiku)");
  } else {
    if (!apiKey) {
      console.error("❌ OPENAI_API_KEY manquante dans .env.local");
      console.error("Ajoutez-y : OPENAI_API_KEY=sk-...");
      console.error("Ou utilisez AI_USE_GATEWAY=1 si déployé sur Vercel");
      process.exit(1);
    }
    const openai = createOpenAI({ apiKey });
    model = openai("gpt-4o");
    console.log("Mode : Direct OpenAI (model: openai/gpt-4o)");
  }

  console.log("Prompt :", prompt);
  console.log("---\n");

  const { text } = await generateText({ model, prompt });
  console.log("Réponse :\n", text);
}

test().catch((e: unknown) => {
  console.error("❌", (e as Error).message);
  process.exit(1);
});