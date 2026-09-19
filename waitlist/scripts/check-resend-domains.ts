// Vérification des domaines Resend + récupération des records DNS requis
import { Resend } from "resend";
import { config } from "dotenv";
config({ path: ".env.local" });

const resend = new Resend(process.env.RESEND_API_KEY);

interface DnsRecord {
  name: string;
  type: string;
  value: string;
  priority?: number;
}

interface DomainDetails {
  name: string;
  id: string;
  status: string;
  records?: DnsRecord[];
}

async function main() {
  const result = await resend.domains.list();
  const domains = result.data?.data ?? [];

  console.log("📋 Domaines Resend :\n");

  for (const d of domains) {
    const details = d as DomainDetails;
    console.log(`  ${details.name}`);
    console.log(`    Statut : ${details.status}`);

    if (details.status !== "verified") {
      const domain = await resend.domains.get(details.id);
      const records = domain.data?.records ?? [];

      if (records.length > 0) {
        console.log(`    Records DNS à ajouter :`);
        for (const r of records) {
          const rec = r as unknown as DnsRecord;
          const priority = rec.priority ? ` (priority: ${rec.priority})` : "";
          console.log(`      ${rec.type.padEnd(6)} ${rec.name.padEnd(40)} → ${rec.value}${priority}`);
        }
      }
    }
    console.log("");
  }

  // Re-verification attempt
  for (const d of domains) {
    if (d.status !== "verified") {
      console.log(`⏳ Re-vérification de ${d.name}...`);
      try {
        const verify = await resend.domains.verify(d.id);
        console.log(`   ✅ ${JSON.stringify(verify.data || verify)}\n`);
      } catch (e: unknown) {
        console.error(`   ❌ ${(e as Error).message}\n`);
      }
    }
  }
}

main();