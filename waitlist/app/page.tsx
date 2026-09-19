"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

/* Inline SVG social icons (visuals only, no links) */
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.02h-3.554V9h3.554v11.453zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.868 0H22.736L14.993 10.66L24 23.926H18.284L11.04 13.826L4.957 23.926H1.096L9.937 11.955L0 2.962H6.014L13.477 13.12L18.868 0ZM17.628 21.752H19.614L7.085 2.928H4.866L16.037 13.852L17.628 21.752Z" />
  </svg>
);

/* === 3 query types: different natures of semantic search === */
const QUERIES = [
  "Comment optimiser le titre d'une vidéo YouTube pour le SEO ?",
  "Quelles sont les tendances création de contenu cette semaine ?",
  "Est-ce que le shadowban YouTube est un mythe ou une réalité ?",
];

/* Realistic YouTube-style result titles per query type (for animation) */
const RESULT_SETS: string[][] = [
  [
    "SEO pour YouTube : 7 techniques pour rank #1 en 7 jours",
    "Comment écrire des titres qui boostent le CTR de 300%",
    "Analyse de canal : pourquoi vos titres passent à la trappe",
    "Cas réel : de 0 à 100K abonnés grâce au bon titrage",
  ],
  [
    "Top 5 tendances création de contenu cette semaine",
    "YouTube Shorts : les nouvelles fonctionnalités à connaître",
    "Créer un hook captivant : secret des vidéos virales",
    "Réutiliser le son viral de demain dans vos vidéos",
  ],
  [
    "Shadowban YouTube : mythe ou réalité ? Réponse factuelle",
    "Comment détecter si vous êtes shadowbané sur votre canal",
    "Cas réel : récupération complète du reach après shadowban",
    "10 signes d'une distribution organique réduite",
  ],
];

/* Inline SVG logo
const LogoSVG = ({ className = "" }: { className?: string }) => (
  <svg className={className} width="56" height="56" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="22" fill="#dc2626" />
    <path d="M20 18l4 4 4-4" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [showModal, setShowModal] = useState(false);

  /* ── Active simulation: typing → loading → results (10s cycle) ── */
  const [queryIndex, setQueryIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [showCaret, setShowCaret] = useState(true);
  const [showLoading, setShowLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showCrossBadge, setShowCrossBadge] = useState(false);

  useEffect(() => {
    const query = QUERIES[queryIndex];
    let cancelled = false;

    const simulate = async () => {
      // 1. Type each character (~45ms) → ~1.5s for typical query
      for (let i = 1; i <= query.length; i++) {
        if (cancelled) return;
        setTypedText(query.slice(0, i));
        await new Promise((r) => setTimeout(r, 45));
      }
      if (cancelled) return;

      // 2. Brief caret pause (200ms) → loading appears
      await new Promise((r) => setTimeout(r, 200));
      if (cancelled) return;
      setShowCaret(false);
      setShowLoading(true);

      // 3. Loading spinner (500ms)
      await new Promise((r) => setTimeout(r, 500));
      if (cancelled) return;
      setShowLoading(false);

      // 4. Results + cross-search badge appear (1800ms visible)
      setShowResults(true);
      setShowCrossBadge(true);
      await new Promise((r) => setTimeout(r, 1800));
      if (cancelled) return;

      // 5. Reset → cycle to next query (~10s total)
      setShowResults(false);
      setShowCrossBadge(false);
      setTypedText("");
      setShowCaret(true);
      setQueryIndex((prev) => (prev + 1) % QUERIES.length);
    };

    simulate();
    return () => {
      cancelled = true;
    };
  }, [queryIndex]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setFormError(data.error || "Une erreur est survenue. Veuillez réessayer.");
        return;
      }

      router.push("/thank-you");
    } catch {
      setFormError("Impossible de contacter le serveur. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-4">
      {/* ── Visible nav bar (logo + beta badge, no tabs) ── */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex h-20 items-center justify-between px-6 bg-black/80">
        <LogoSVG className="h-16 w-auto opacity-100" />
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/60">
          <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
          Beta launching soon
        </span>
      </nav>

      {/*
        ── Blurred SaaS simulation (background) ──
        Gaussian blur 3px, opacity 0.7 — forms visible through mild blur
        Animation: typing → loading → results (10s cycle)
        Cross-search: 3 canaux · 12 vidéos · 0.5s
        YouTube colors: red thumbs, dark dashboard, text-bar halos
      */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.7] blur-[3px]">
        {/* Mock dashboard nav bar — uses real Logo.png */}
        <div className="absolute top-16 left-0 right-0 h-14 border-b border-white/25">
          <div className="flex h-full items-center justify-between px-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/Logo.png" alt="TubeTell" className="h-7 w-auto opacity-75" />
            <div className="flex gap-3">
              <div className="h-4 w-14 rounded bg-white/40" />
              <div className="h-4 w-16 rounded bg-white/40" />
            </div>
          </div>
        </div>

        {/* Mock search bar + active simulation (offset LEFT) */}
        <div className="absolute top-24 left-8 w-[34rem]">
          <div className="h-16 w-full rounded-xl border border-white/25 bg-white/20">
            <div className="flex h-full items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-white/50">Recherche transversale</span>
                <div className="flex items-center gap-1">
                  <span className="block text-sm text-white/40">
                    {typedText}
                  </span>
                  {showCaret && (
                    <span className="animate-blink text-sm text-white/50">|</span>
                  )}
                  {showLoading && (
                    <div className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  )}
                </div>
              </div>
              <div className="h-5 w-5 rounded bg-red-600" />
            </div>
          </div>

          {/* Cross-search mode indicator (visible through blur) */}
          {showCrossBadge && (
            <div className="mt-3 flex items-center gap-2 text-xs text-white/60">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                <span className="font-medium">3 canaux · 12 vidéos · 0.5s</span>
              </span>
            </div>
          )}

          {/* Results appear as YouTube-color halos behind blur */}
          {showResults && (
            <div className="mt-3 space-y-3">
              {RESULT_SETS[queryIndex].map((title: string, i: number) => (
                <div
                  key={i}
                  className="flex items-start gap-3 opacity-0 animate-fadeInUp"
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  <div className="relative h-14 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-red-900/50 to-red-600/40">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-0 w-0 border-l-[5px] border-l-white border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent" />
                    </div>
                    <span className="absolute -top-0.5 -left-0.5 h-2.5 w-2.5 rounded-full border border-red-400 bg-red-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-white/90 leading-tight line-clamp-2">
                      {title}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-white/35">
                      <span className="text-white/20">TubeTell Academy</span>
                      <span className="h-1 w-1 rounded-full bg-white/30" />
                      <span>12K vues · il y a 3 jours</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Foreground: centered content ── */}
      <div className="relative z-10 mx-auto w-full max-w-md text-center">
        <div className="mb-10 flex justify-center">
          <LogoSVG className="h-16 w-auto opacity-100" />
        </div>

        <h1 className="mb-4 text-3xl font-bold">
          Rejoignez la liste d&apos;attente
        </h1>
        <p className="mb-10 text-lg text-white/70">
          Inscrivez-vous pour être révenu dès le lancement.
        </p>

        {/* Book a Demo button — Descript style (from index6.html) */}
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="relative inline-flex w-full items-center justify-center rounded-xl bg-red-600 px-8 py-3 text-base font-semibold text-white shadow-[0_4px_14px_0_rgba(220,38,38,0.4)] transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-black"
        >
          Book a Demo
        </button>
      </div>

      {/* ── Lead-capture modal (popup) ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-xl border border-white/20 bg-black/90 p-8 shadow-xl">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white"
            >
              <span aria-label="Fermer">✕</span>
            </button>

            <h2 className="mb-2 text-center text-xl font-bold">
              Réservez votre démo
            </h2>
            <p className="mb-6 text-center text-sm text-white/70">
              Inscrivez-vous pour être révélé dès le lancement de la bêta.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Votre email"
                className="w-full rounded-md border border-white/20 bg-black px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              {formError && (
                <p className="text-sm text-red-500">{formError}</p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="relative inline-flex w-full items-center justify-center rounded-xl bg-red-600 px-8 py-3 text-base font-semibold text-white shadow-[0_4px_14px_0_rgba(220,38,38,0.4)] transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-60"
              >
                {isSubmitting ? "Envoi en cours…" : "Book a Demo"}
              </button>
            </form>

            <p className="mt-4 text-xs text-white/40">
              En soumettant ce formulaire, vous acceptez notre{" "}
              <a href="/privacy" className="underline hover:text-white/70">
                Politique de confidentialité
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {/* ── Footer: social icons + copyright ── */}
      <footer className="absolute bottom-0 left-0 right-0 z-20 flex h-16 items-center justify-center gap-6 border-t border-white/10 px-6">
        <span className="text-xs text-white/40">© TubeTell · 2026</span>
        <div className="flex gap-4">
          <a
            href="#"
            className="text-white/30 transition-colors hover:text-white/70"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            href="#"
            className="text-white/30 transition-colors hover:text-white/70"
            aria-label="X / Twitter"
          >
            <XIcon />
          </a>
        </div>
      </footer>
    </div>
  );
}
