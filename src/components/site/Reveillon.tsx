import Link from "next/link";
import { PartyPopper, Music, Sparkles } from "lucide-react";
import { routes, type Locale } from "@/content/i18n";
import { reveillon, reveillonVisible } from "@/content/reveillon";
import { site } from "@/content/site";
import { formatPrix } from "@/content/menu";

const r = reveillon;

/**
 * Menu du 31 décembre, visible du 3 au 31 décembre (voir content/reveillon.ts).
 * Accueil : encadré bois compact (prix + réserver + lien vers la carte).
 * Carte : même grammaire que les autres rubriques (nom, pointillés, prix), en version
 * festive : cadre double bois sur crème foncé, intitulés de services en serif italique.
 */
export default function Reveillon({ locale, variante = "accueil" }: { locale: Locale; variante?: "accueil" | "carte" }) {
  if (!reveillonVisible()) return null;
  return variante === "carte" ? <ReveillonCarte locale={locale} /> : <ReveillonAccueil locale={locale} />;
}

function ReveillonAccueil({ locale }: { locale: Locale }) {
  return (
    <section id="reveillon" aria-labelledby="reveillon-titre" className="bg-creme px-5 pt-16 sm:px-8 sm:pt-24">
      <div className="mx-auto max-w-6xl rounded-3xl bg-bois px-6 py-10 text-creme shadow-[var(--shadow-bois)] sm:px-12 sm:py-12" data-reveal>
        <p className="kicker flex items-center gap-2 !text-creme/80"><PartyPopper aria-hidden="true" className="h-4 w-4" />{r.kicker[locale]}</p>
        {/* Desktop : titre sur une ligne, puis texte à gauche / prix et boutons à droite */}
        <h2 id="reveillon-titre" className="titre-section mt-3 !text-creme lg:whitespace-nowrap">{r.titre[locale]}</h2>
        <div className="lg:mt-6 lg:flex lg:items-end lg:justify-between lg:gap-12">
        <div>
        <p className="mt-3 text-lg font-semibold lg:mt-0">{r.accroche[locale]}</p>
        <p className="mt-5 flex items-center gap-2 text-base"><Music aria-hidden="true" className="h-4 w-4 shrink-0" />{r.musique[locale]}&nbsp;«&nbsp;{r.groupe}&nbsp;»</p>
        </div>
        <div className="shrink-0">
        <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:flex-nowrap">
          <p className="rounded-2xl bg-creme/10 px-4 py-2"><span className="text-2xl tabular-nums">{formatPrix(r.prix, locale)}</span> <span className="text-sm text-creme/80">{r.horsBoissons[locale]}</span></p>
          <p className="rounded-2xl bg-creme/10 px-4 py-2"><span className="text-2xl tabular-nums">{formatPrix(r.prixEnfant, locale)}</span> <span className="text-sm text-creme/80">{r.enfant[locale]}</span></p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={site.whatsappAvecMessage(r.message[locale])} target="_blank" rel="noopener" data-track="whatsapp" className="btn bg-creme text-bois hover:bg-white">{r.reserver[locale]}</a>
          <Link href={`${routes[locale].carte}#reveillon`} className="btn btn-ligne text-creme hover:bg-creme hover:text-bois">{r.voirMenu[locale]}</Link>
        </div>
        </div>
        </div>
      </div>
    </section>
  );
}

/** Ligne « nom ....... prix », identique aux articles de la carte. */
function LignePrix({ nom, prix, note, locale }: { nom: string; prix: number; note?: string; locale: Locale }) {
  return (
    <li className="py-3">
      <div className="flex items-baseline gap-4">
        <h3 className="text-[1.1875rem] leading-snug">{nom}</h3>
        <span aria-hidden="true" className="flex-1 translate-y-[-0.3rem] border-b border-dotted border-bois/30" />
        <span className="whitespace-nowrap text-xl text-bois tabular-nums">{formatPrix(prix, locale)}</span>
      </div>
      {note && <p className="mt-1 text-[0.9375rem] leading-relaxed text-ecorce">{note}</p>}
    </li>
  );
}

function ReveillonCarte({ locale }: { locale: Locale }) {
  return (
    <section id="reveillon" aria-labelledby="reveillon-titre" className="scroll-mt-[calc(var(--h-entete)+4.75rem)] rounded-3xl border-4 border-double border-bois/35 bg-creme-fonce px-5 py-10 sm:px-10 sm:py-12">
      <p className="kicker flex items-center gap-2"><Sparkles aria-hidden="true" className="h-4 w-4 text-bois" />{r.kicker[locale]}</p>
      <h2 id="reveillon-titre" className="titre-section mt-3 !text-[clamp(2.25rem,6vw,3.5rem)] text-bois">{r.titre[locale]}</h2>
      <p className="mt-3 font-serif text-xl italic leading-relaxed text-ecorce">{r.accroche[locale]}</p>

      <ul className="mt-6 space-y-2">
        <LignePrix nom={r.menuAdulte[locale]} prix={r.prix} note={`${r.horsBoissons[locale].charAt(0).toUpperCase()}${r.horsBoissons[locale].slice(1)}.`} locale={locale} />
        <LignePrix nom={`${r.enfant[locale].charAt(0).toUpperCase()}${r.enfant[locale].slice(1)}`} prix={r.prixEnfant} locale={locale} />
      </ul>

      <div className="mt-10 space-y-8">
        {r.etapes.map((e) => (
          <div key={e.titre.fr} className="text-center">
            {/* Intitulé du service entre deux filets fins */}
            <p className="flex items-center justify-center gap-4 font-serif text-lg italic text-bois">
              <span aria-hidden="true" className="h-px w-10 bg-bois/30 sm:w-16" />
              {e.titre[locale]}
              <span aria-hidden="true" className="h-px w-10 bg-bois/30 sm:w-16" />
            </p>
            {e.plats.map((p, i) => (
              <div key={p.fr}>
                {e.choix && i > 0 && <p className="my-1 font-serif text-base italic text-ecorce">{r.ou[locale]}</p>}
                <p className="mx-auto mt-2 max-w-[42ch] text-[1.1875rem] leading-snug">{p[locale]}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <p className="mt-10 flex items-center justify-center gap-2 text-center text-base text-ecorce"><Music aria-hidden="true" className="h-4 w-4 shrink-0" />{r.musique[locale]}&nbsp;«&nbsp;{r.groupe}&nbsp;»</p>
      <div className="mt-6 flex justify-center">
        <a href={site.whatsappAvecMessage(r.message[locale])} target="_blank" rel="noopener" data-track="whatsapp" className="btn btn-bois">{r.reserver[locale]}</a>
      </div>
    </section>
  );
}
