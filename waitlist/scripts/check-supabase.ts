// Vérification complète de Supabase : connexion + schéma de la table 'leads'
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
config({ path: ".env.local" });

const requiredColumns = [
  "email",
  "status",
  "confirmation_token",
  "confirmed_at",
  "unsubscribed_at",
  "created_at",
  "updated_at",
];

async function check() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error("❌ Variables manquantes : NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const supabase = createClient(url, key);

  // Ping connection
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .limit(5);

  if (error) {
    console.error("❌ Erreur de requête :", error.message);
    process.exit(1);
  }

  console.log("✅ Connexion Supabase OK");
  console.log(`📦 ${data.length} lead(s) trouvé(s) (limit 5) :`);
  if (data.length > 0) {
    console.table(data.map((r: { id: string; email?: string; status?: string }) => ({ id: r.id, email: r.email, status: r.status })));
  } else {
    console.log("   (table vide)");
  }
  console.log("🌐 URL :", url);

  // Verify required columns exist
  console.log("\n🔍 Vérification du schéma...");
  let allOk = true;
  for (const col of requiredColumns) {
    const { error: colError } = await supabase.from("leads").select(col).limit(1);
    if (colError) {
      console.log(`  ❌ ${col} — absent`);
      allOk = false;
    } else {
      console.log(`  ✅ ${col} — présent`);
    }
  }

  if (!allOk) {
    console.log("\n⚠️  Certaines colonnes manquent. Exécutez scripts/migration.sql dans le dashboard Supabase.");
    process.exitCode = 1;
  } else {
    console.log("\n✅ Schéma complet — prêt pour les inscriptions.");
  }
}

check();
