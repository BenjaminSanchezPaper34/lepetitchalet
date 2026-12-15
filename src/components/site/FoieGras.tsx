import { Gift, MessageCircle } from "lucide-react";
import type { Locale } from "@/content/i18n";
import { foieGras, foieGrasVisible } from "@/content/foiegras";
import { formatPrix } from "@/content/menu";
import { site } from "@/content/site";

const f = foieGras;

/**
 * Foie gras maison à emporter (commande WhatsApp), pendant les fêtes (voir content/foiegras.ts).
 * Accueil : bandeau crème foncé sous l'encadré bois du réveillon, pour lire les deux comme une paire
 * (le réveillon reste l'offre principale, le foie gras le complément à emporter).
 * Carte : même bandeau, posé sous le menu du réveillon.
 */
export default function FoieGras({ locale, variante = "accueil" }: { locale: Locale; variante?: "accueil" | "carte" }) {
  if (!foieGrasVisible()) return null;
  const carte = variante === "carte";
  return (
    <section
      id="foie-gras"
      aria-labelledby="foie-gras-titre"
      className={carte ? "scroll-mt-[calc(var(--h-entete)+4.75rem)]" : "bg-papier px-5 pt-6 sm:px-8 sm:pt-8"}
    >
      <div
        className={`mx-auto grid max-w-6xl items-center gap-6 rounded-3xl border-2 border-titre/25 bg-papier-2 px-6 py-8 sm:px-12 lg:grid-cols-[1fr_auto] lg:gap-12`}
        data-reveal={carte ? undefined : true}
      >
        <div>
          <p className="kicker flex items-center gap-2"><Gift aria-hidden="true" className="h-4 w-4 text-titre" />{f.kicker[locale]}</p>
          <h2 id="foie-gras-titre" className="mt-2 font-serif text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-titre">{f.titre[locale]}</h2>
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-encre/85">{f.texte[locale]}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
          <p className="flex items-baseline justify-between gap-4 text-titre sm:justify-start lg:justify-between">
            <span className="text-lg font-semibold">{f.poids}</span>
            <span className="text-3xl tabular-nums">{formatPrix(f.prix, locale)}</span>
          </p>
          <a
            href={site.whatsappAvecMessage(f.message[locale])}
            target="_blank"
            rel="noopener"
            data-track="whatsapp"
            className="btn btn-bois"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />{f.bouton[locale]}
          </a>
        </div>
      </div>
    </section>
  );
}
