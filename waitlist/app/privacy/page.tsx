export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10 border-b border-white/10 pb-6">
          <h1 className="mb-2 text-3xl font-bold">Politique de confidentialité</h1>
          <p className="text-sm text-white/50">
            Dernière mise à jour : septembre 2026
          </p>
        </header>

        <article className="text-white/80 leading-relaxed">
          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Qui sommes-nous</h2>
            <p>
              Nous sommes responsables du traitement des données personnelles
              collectées via cette liste d&apos;attente. Vous pouvez nous
              contacter pour toute question relative à vos données.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Données collectées</h2>
            <p>
              Nous ne collectons que l&apos;adresse email que vous nous
              fournissez lorsque vous vous inscrivez à la liste d&apos;attente.
              Aucune autre donnée personnelle n&apos;est collectée.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Finalité du traitement</h2>
            <p>
              Votre adresse email est utilisée uniquement pour :
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>vous confirmer votre inscription à la liste d&apos;attente (double opt-in) ;</li>
              <li>vous envoyer des informations relatives au projet (communications ciblées).</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Base légale</h2>
            <p>
              Le traitement de votre adresse email repose sur votre consentement,
              donné librement, de manière spécifique, éclairée et univoque,
              notamment via le processus de double opt-in.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Durée de conservation</h2>
            <p>
              Votre adresse email est conservée tant que vous restez inscrit à
              la liste d&apos;attente. Vous pouvez demander sa suppression à
              tout moment via le lien de désinscription présent dans chaque email
              ou en nous contactant directement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Vos droits</h2>
            <p>
              Conformément au Règlement Général sur la Protection des Données
              (RGPD), vous disposez des droits suivants :
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>accès à vos données ;</li>
              <li>rectification de vos données ;</li>
              <li>effacement de vos données (&quot;droit à l&apos;oubli&quot;) ;</li>
              <li>opposition au traitement ;</li>
              <li>portabilité de vos données ;</li>
              <li>restriction du traitement.</li>
            </ul>
            <p>
              Pour exercer ces droits, utilisez le lien de désinscription ou
              contactez-nous directement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Désinscription</h2>
            <p>
              Chaque email que nous vous envoyons contient un lien de
              désinscription. En cliquant dessus, vous êtes immédiatement
              retiré de la liste d&apos;attente et ne recevrez plus d&apos;emails
              de notre part.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Sécurité</h2>
            <p>
              Nous mettons en œuvre des mesures de sécurité appropriées pour
              protéger vos données contre tout accès non autorisé, perte ou
              altération.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Transferts hors Union européenne</h2>
            <p>
              Vos données peuvent être traitées par des prestataires situés
              hors de l&apos;Union européenne. Dans ce cas, des garanties
              appropriées sont mises en place (ex. clauses contractuelles
              types).
            </p>
          </section>
        </article>

        <footer className="mt-12 border-t border-white/10 pt-6">
          <p className="text-sm text-white/40">
            Ce document est fourni à titre informatif. Pour toute question,
            utilisez le lien de désinscription ou contactez-nous.
          </p>
        </footer>
      </div>
    </div>
  );
}
