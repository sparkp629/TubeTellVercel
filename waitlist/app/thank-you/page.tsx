export default function ThankYou() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-center">
      <div className="w-full max-w-md">
        <div className="mb-8 rounded-full bg-white/10 p-4">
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

        <h1 className="mb-4 text-3xl font-bold">Merci !</h1>
        <p className="mb-6 text-lg text-white/70">
          Un email de confirmation a été envoyé à votre adresse. Veuillez
          cliquer sur le bouton{" "}
          <span className="font-semibold text-white">I confirm Now</span>
          inclus dans cet email pour confirmer votre inscription à la liste
          d&apos;attente.
        </p>

        <div className="rounded-md border border-white/20 px-5 py-4 text-sm text-white/50">
          Si vous ne recevez pas l&apos;email, vérifiez vos spams ou votre
          dossier de courrier indésirable.
        </div>
      </div>
    </div>
  );
}
