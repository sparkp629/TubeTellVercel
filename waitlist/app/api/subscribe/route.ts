import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "crypto";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Email invalide" },
        { status: 400 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Vérifier si l'email existe déjà
    const { data: existing } = await supabase
      .from("leads")
      .select("id")
      .eq("email", email.toLowerCase())
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "Cet email est déjà inscrit" },
        { status: 409 }
      );
    }

    // Générer un token de confirmation unique
    const confirmationToken = randomUUID();

    // Insérer le lead avec statut pending
    const { error: insertError } = await supabase.from("leads").insert({
      email: email.toLowerCase(),
      status: "pending",
      confirmation_token: confirmationToken,
    });

    if (insertError) {
      console.error("Erreur insertion Supabase:", insertError);
      return NextResponse.json(
        { error: "Erreur lors de l'inscription" },
        { status: 500 }
      );
    }

    // TODO: batch processing for >1000 subscribers
    // TODO: integrate lead scoring (see lib/recommendations.ts)
    // TODO: track analytics events (app/api/analytics)
    // Construire les URLs
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const confirmUrl = `${baseUrl}/confirm?token=${confirmationToken}`;
    const unsubscribeUrl = `${baseUrl}/unsubscribe?token=${confirmationToken}`;

    // Envoyer l'email de confirmation via Resend
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error: emailError } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "Waitlist <onboarding@resend.dev>",
      to: email,
      subject: "Confirmez votre inscription à la liste d'attente",
      html: `\n
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Confirmez votre inscription</title>
          </head>
          <body style="margin:0;padding:0;background-color:#000000;color:#ffffff;font-family:Arial,Helvetica,sans-serif;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#000000;">
              <tr>
                <td align="center" style="padding:40px 20px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;">
                    <tr>
                      <td style="text-align:center;padding-bottom:32px;">
                        <h1 style="font-size:24px;font-weight:bold;margin:0 0 16px;">Rejoignez la liste d'attente</h1>
                        <p style="font-size:16px;line-height:1.6;color:#cccccc;margin:0 0 32px;">
                          Pour finaliser votre inscription, cliquez sur le bouton ci-dessous pour confirmer votre adresse email.
                        </p>
                        <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 32px;">
                          <tr>
                            <td align="center" style="border-radius:6px;background-color:#dc2626;box-shadow:0 4px 14px rgba(220,38,38,0.6);">
                              <a href="${confirmUrl}" style="display:inline-block;padding:14px 28px;font-size:16px;font-weight:600;color:#ffffff;text-decoration:none;">Confirmer mon inscription</a>
                            </td>
                          </tr>
                        </table>
                        <p style="font-size:14px;line-height:1.6;color:#888888;margin:0 0 16px;">
                          Ce lien est valide pour une durée limitée. Si le bouton ne fonctionne pas, copiez-collez l'adresse suivante dans votre navigateur :<br/>
                          <a href="${confirmUrl}" style="color:#60a5fa;">${confirmUrl}</a>
                        </p>
                        <hr style="border:none;border-top:1px solid #333333;margin:24px 0;"/>
                        <p style="font-size:13px;line-height:1.6;color:#666666;margin:0;">
                          Vous souhaitez vous désinscrire ? Cliquez ici :<br/>
                          <a href="${unsubscribeUrl}" style="color:#666666;">${unsubscribeUrl}</a>
                        </p>
                        <p style="font-size:12px;line-height:1.6;color:#555555;margin:16px 0 0;">
                          Ce message a été envoyé à l'adresse ${email}. Si vous n'avez pas demandé cette inscription, ignorez simplement ce message.
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    });

    if (emailError) {
      console.error("Erreur envoi email Resend:", emailError);
      // Le lead est inscrit mais l'email n'a pas pu être envoyé
    }

    return NextResponse.json(
      { success: true, message: "Inscription réussie. Vérifiez votre email." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur route subscribe:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue" },
      { status: 500 }
    );
  }
}
