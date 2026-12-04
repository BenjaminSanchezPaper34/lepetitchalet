import Image from "next/image";
import { Play } from "lucide-react";
import { dict, type Locale } from "@/content/i18n";
import { site } from "@/content/site";
import posts from "@/content/instagram.json";
import ReelAuto from "./ReelAuto";

/**
 * Derniers posts Instagram (@petitchaletandorre), en galerie statique.
 * Les photos sont copiées dans /public/instagram par scripts/instagram-sync.mjs (tâche
 * quotidienne via Composio) : le visiteur ne contacte jamais Instagram, aucun cookie,
 * aucun consentement. Un clic ouvre le post sur Instagram.
 * Les reels se lancent muets et en boucle quand ils sont à l'écran (ReelAuto), par-dessus leur photo.
 * Même gabarit que les cartes Spécialités : 4:5, 3 colonnes dès 768 px, carrousel au doigt en dessous.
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
        data-reveal-group
        data-lenis-prevent-horizontal
        className="mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:px-8 md:mt-12 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((p) => (
          <li key={p.id} className="w-[78vw] max-w-sm shrink-0 snap-center md:w-auto md:max-w-none" data-reveal>
            <a
              href={p.lien}
              target="_blank"
              rel="noopener"
              className="group relative block aspect-[4/5] overflow-hidden rounded-carte bg-creme-fonce shadow-bois"
            >
              <Image
                src={`/instagram/${p.id}.webp`}
                alt={`Le Petit Chalet sur Instagram : ${p.texte}`}
                width={720}
                height={900}
                sizes="(min-width: 768px) 33vw, 80vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out [@media(pointer:fine)]:group-hover:scale-105"
              />
              {p.mp4 && (
                <ReelAuto
                  src={`/instagram/${p.id}.mp4`}
                  poster={`/instagram/${p.id}.webp`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out [@media(pointer:fine)]:group-hover:scale-105"
                />
              )}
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
