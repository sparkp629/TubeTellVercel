// Liste les leads enregistrés dans Supabase (terminal)
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });

async function main() {
  const sup = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
  const { data: leads, error } = await sup
    .from("leads")
    .select("email,status,created_at,confirmed_at")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) {
    console.error("Erreur:", error.message);
    process.exit(1);
  }

  if (!leads || leads.length === 0) {
    console.log("Aucun lead pour le moment.");
    return;
  }

  console.log(`\n📋 ${leads.length} lead(s) :\n`);
  leads.forEach((l, i) => {
    const confirmed = l.confirmed_at
      ? `✅ confirmé ${new Date(l.confirmed_at).toLocaleString("fr-FR")}`
      : "⏳ en attente";
    console.log(`${i + 1}. ${l.email}`);
    console.log(`   statut: ${l.status} | ${confirmed}`);
    console.log(`   crée: ${new Date(l.created_at).toLocaleString("fr-FR")}\n`);
  });
} main();
