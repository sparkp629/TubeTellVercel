// Check le dernier email envoyé via Resend
import { Resend } from "resend";
import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });
const r = new Resend(process.env.RESEND_API_KEY);
r.emails.list({ limit: 3 }).then((res) => {
  if (res.error) {
    console.log("Resend error:", res.error.message);
  } else if (res.data && Array.isArray(res.data) && res.data.length > 0) {
    res.data.forEach((e) => {
      console.log("To: " + (e.to ? e.to[0] : "?") + " | Subject: " + e.subject + " | Status: " + e.status);
    });
  } else {
    console.log("Aucun email trouvé dans Resend");
  }
  process.exit(0);
});