import { dict, type Locale } from "@/content/i18n";
import { boissons, carte, formatPrix, nomPlat, type Rubrique } from "@/content/menu";
import { BookOpenCheck } from "lucide-react";
import OngletsCarte from "./OngletsCarte";
import Reveillon from "@/components/site/Reveillon";
import FoieGras from "@/components/site/FoieGras";
import { reveillon, reveillonVisible } from "@/content/reveillon";

function Prix({ prix, locale }: { prix: Rubrique["plats"][number]["prix"]; locale: Locale }) {
  if (typeof prix === "number") return <span className="whitespace-nowrap text-xl text-titre tabular-nums">{formatPrix(prix, locale)}</span>;
  return (
    <span className="flex gap-3 text-right">
      {prix.map((p) => (
        <span key={p.label} className="flex flex-col items-end leading-none">
          <span className="whitespace-nowrap text-xl text-titre tabular-nums">{formatPrix(p.prix, locale)}</span>
          <span className="mt-0.5 text-sm text-ecorce">{p.label}</span>
        </span>
      ))}
    </span>
  );
}

function Section({ r, locale }: { r: Rubrique; locale: Locale }) {
  return (
    <section id={r.id} className="scroll-mt-[calc(var(--h-entete)+4.75rem)]">
      <h2 className="titre-section !text-[clamp(2.25rem,6vw,3.5rem)] text-titre">{r.titre[locale]}</h2>
      {r.intro && <p className="mt-3 text-base leading-relaxed text-ecorce">{r.intro[locale]}</p>}
      <ul className="mt-4 space-y-2">
        {r.plats.map((p) => (
          <li key={p.nom} className="py-3">
            <div className="flex items-baseline gap-4">
              <h3 className="text-[1.1875rem] leading-snug">{nomPlat(p, locale)}</h3>
              <span aria-hidden="true" className="flex-1 translate-y-[-0.3rem] border-b border-dotted border-titre/30" />
              <Prix prix={p.prix} locale={locale} />
            </div>
            {p.desc && <p className="mt-1 max-w-[46ch] text-[0.9375rem] leading-relaxed text-ecorce">{p.desc[locale]}</p>}
            {p.note && <p className="mt-1 text-sm italic text-ecorce">{p.note[locale]}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Mention « cahier des allergènes » : pictogramme + texte, en tête et en pied de carte. */
function Allergenes({ texte }: { texte: string }) {
  return (
    <p className="flex items-center gap-3 w-fit rounded-2xl border border-titre/25 px-4 py-3 text-base text-titre">
      <BookOpenCheck aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />
      {texte}
    </p>
  );
}

export default function CarteView({ locale }: { locale: Locale }) {
  const t = dict[locale].carte;
  // Onglet « Réveillon » en tête, seulement pendant la période d'affichage du menu du 31
  const ongletReveillon = reveillonVisible() ? [{ id: "reveillon", titre: reveillon.onglet }] : [];
  const tout = [...ongletReveillon, ...carte, { id: "boissons", titre: { fr: t.boissonsTitre, ca: t.boissonsTitre, es: t.boissonsTitre, en: t.boissonsTitre } } as const];
  return (
    <>
      {/* Barre de catégories collante : défilement horizontal au doigt, au trackpad et par flèches */}
      <nav aria-label={t.titre} className="sticky top-(--h-entete) z-40 transition-[top] duration-300 ease-[var(--ease-chaud)] border-b border-titre/15 bg-papier/95 backdrop-blur">
        <OngletsCarte onglets={tout.map((r) => ({ id: r.id, label: r.titre[locale] }))} locale={locale} />
      </nav>

      <div className="mx-auto max-w-4xl space-y-16 px-5 py-14 sm:px-8 sm:py-20">
        <Allergenes texte={t.allergenes} />
        <Reveillon locale={locale} variante="carte" />
        <FoieGras locale={locale} variante="carte" />
        {carte.map((r) => <Section key={r.id} r={r} locale={locale} />)}

        <div id="boissons" className="scroll-mt-[calc(var(--h-entete)+4.75rem)] space-y-16 border-t-4 border-double border-titre/30 pt-16">
          <h2 className="titre-section text-titre">{t.boissonsTitre}</h2>
          {boissons.map((r) => <Section key={r.id} r={r} locale={locale} />)}
        </div>

        <Allergenes texte={t.allergenes} />
      </div>
    </>
  );
}
