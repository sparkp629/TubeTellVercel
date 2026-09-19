// Test Vercel AI Gateway — routage vers 200+ modèles via AI SDK 7
import "dotenv/config";
import { generateText } from "ai";
import { config } from "dotenv";
config({ path: ".env.local" });

async function main() {
  const key = process.env.AI_GATEWAY_API_KEY;
  if (!key) {
    console.error("❌ AI_GATEWAY_API_KEY non définie dans .env.local");
    console.error("   → Créez une clé sur https://vercel.com/ai-gateway");
    console.error("   → Ajoutez dans waitlist/.env.local :");
    console.error("     AI_GATEWAY_API_KEY=xxx");
    process.exit(1);
  }

  // Modèles à tester — le free tier Vercel a des restrictions
  const models: string[] = [
    "anthropic/claude-3-haiku",       // Plus petit, plus likely free
    "google/gemini-2.5-flash",        // Alternative
    "alibaba/qwen3-14b",              // Open-source
  ];

  let success = false;

  for (const model of models) {
    console.log(`🤖 Test modèle: ${model}`);
    try {
      const { text } = await generateText({
        model,
        prompt: "Inventez un nouveau jour férié et décrivez ses traditions.",
      });

      console.log("✅ Succès! Réponse:\n");
      console.log("─────────────────────────────────");
      console.log(text.substring(0, 800));
      console.log("─────────────────────────────────");
      success = true;
      break;
    } catch (err: unknown) {
      const msg = (err as Error)?.message || String(err);
      console.error(`  → Échec: ${msg.substring(0, 120)}\n`);
    }
  }

  if (!success) {
    console.error("❌ Aucun modèle gratuit disponible —");
    console.error("   Le free tier Vercel AI Gateway est très limité.");
    console.error("   → Consultez https://vercel.com/ai-gateway pour le plan gratuit");
    console.error("   → Le SDK fonctionne — ajoutez des crédits payants pour tous les modèles");
    process.exit(1);
  }
}

main();