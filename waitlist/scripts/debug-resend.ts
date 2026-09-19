// Debug: inspecter la réponse brute de l'API Resend
import { Resend } from "resend";
import { config } from "dotenv";
config({ path: ".env.local" });

async function debug() {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const result = await resend.domains.list();
  console.log("Type:", typeof result);
  console.log("Keys:", Object.keys(result));
  console.log("Full result:", JSON.stringify(result, null, 2));
}

debug();