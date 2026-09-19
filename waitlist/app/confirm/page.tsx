import { createClient } from "@supabase/supabase-js";

export default async function ConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-center">
        <h1 className="mb-4 text-3xl font-bold">Token manquant</h1>
        <p className="text-white/70">
          Le lien de confirmation est invalide ou expiré.
        </p>
      </div>
    );
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data, error } = await supabase
    .from("leads")
    .update({ status: "confirmed", confirmed_at: new Date().toISOString() })
    .eq("confirmation_token", token)
    .eq("status", "pending")
    .select("email")
    .single();

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-center">
        <div className="mb-8 rounded-full bg-red-500/20 p-4">
          <svg
            className="h-12 w-12 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h1 className="mb-4 text-3xl font-bold">Erreur de confirmation</h1>
        <p className="text-white/70">
          Ce lien de confirmation est invalé, expiré ou a déjà été utilisé.
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-center">
      <div className="mb-8 rounded-full bg-green-500/20 p-4">
        <svg
          className="h-12 w-12 text-green-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      <h1 className="mb-4 text-3xl font-bold">Inscription confirmée !</h1>
      <p className="mb-6 text-white/70">
        Email confirmé : <span className="font-semibold text-white">{data.email}</span>
      </p>
      <p className="text-white/50">
        Vous êtes maintenant inscrit à la liste d&apos;attente.
      </p>
    </div>
  );
}
