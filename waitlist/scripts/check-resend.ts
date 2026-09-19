// Vérification rapide de l'accès à Resend (lecture seule)
import { Resend } from "resend";
import { config } from "dotenv";
config({ path: ".env.local" });

async function check() {
  const key = process.env.RESEND_API_KEY;

  if (!key) {
    console.error("❌ Clé Resend manquante : RESEND_API_KEY");
    process.exit(1);
  }

  const resend = new Resend(key);

  try {
    const { data, error } = await resend.emails.send({
      from: "Waitlist <onboarding@resend.dev>",
      to: process.env.RESEND_TEST_EMAIL || "onboarding@resend.dev",
      subject: "Test de connection Resend",
      html: "<p>Ce message est un test de diagnostic.</p>",
    });

    if (error) {
      console.error("❌ Erreur Resend :", error.message);
      const errorData = error as unknown as { data?: { code?: string } };
      console.error("   Code :", errorData.data?.code || "inconnu");
      process.exit(1);
    }

    console.log("✅ Resend OK");
    console.log("📧 ID email envoyé :", data?.id || "inconnu");
    console.log("🔑 Key utilisée (preview) :", key.substring(0, 16) + "...");
  } catch (err: unknown) {
    console.error("❌ Exception Resend :", (err as Error)?.message || err);
    process.exit(1);
  }
}

check();
