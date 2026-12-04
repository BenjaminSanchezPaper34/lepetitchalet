import Image from "next/image";
import { Play } from "lucide-react";
import { dict, type Locale } from "@/content/i18n";
import { site } from "@/content/site";
import posts from "@/content/instagram.json";

/**
 * Derniers posts Instagram (@petitchaletandorre), en galerie statique.
 * Les photos sont copiées dans /public/instagram par scripts/instagram-sync.mjs (tâche
 * quotidienne via Composio) : le visiteur ne contacte jamais Instagram, aucun cookie,
 * aucun consentement. Un clic ouvre le post sur Instagram.
 * Mobile : bande qui défile au doigt (scroll-snap). Desktop : grille 4 × 2.
 */
export default function Instagram({ locale }: { locale: Locale }) {
  const t = dict[locale].instagram;
  if (posts.length === 0) return null;
  return (
    <section id="instagram" aria-labelledby="instagram-titre" className="bg-creme py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8" data-reveal>
        <p className="kicker">{t.kicker}</p>
        <h2 id="instagram-titre" className="titre-section mt-3 text-bois">{t.titre}</h2>
      </div>

      <ul
        className="mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:grid lg:snap-none lg:grid-cols-4 lg:overflow-visible lg:pb-0"
        data-reveal-group
      >
        {posts.map((p) => (
          <li key={p.id} className="w-[72%] shrink-0 snap-center sm:w-[42%] lg:w-auto" data-reveal>
            <a
              href={p.lien}
              target="_blank"
              rel="noopener"
              className="group relative block aspect-square overflow-hidden rounded-carte bg-creme-fonce shadow-bois"
            >
              <Image
                src={`/instagram/${p.id}.webp`}
                alt={`Le Petit Chalet sur Instagram : ${p.texte}`}
                width={720}
                height={720}
                sizes="(min-width: 1024px) 270px, (min-width: 640px) 42vw, 72vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out [@media(pointer:fine)]:group-hover:scale-105"
              />
              {p.video && (
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-nuit/55 text-white backdrop-blur-sm">
                  <Play aria-hidden="true" className="h-4 w-4 fill-current" />
                  <span className="sr-only">{t.video}</span>
                </span>
              )}
              <span className="sr-only">{t.voir}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center px-5" data-reveal>
        <a href={site.liens.instagram} target="_blank" rel="noopener" className="btn btn-bois">{t.suivre}</a>
      </div>
    </section>
  );
}
