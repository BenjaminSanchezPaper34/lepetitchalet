import type { MetadataRoute } from "next";
import { locales, routes } from "@/content/i18n";
import { site } from "@/content/site";

/** Accueil et carte : date du déploiement (le sitemap est généré au build, donc à chaque mise en ligne). */
const maj = new Date();
/** Pages légales : date de leur dernière révision. */
const majLegal = new Date("2026-12-03");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = (["home", "carte"] as const).flatMap((p) =>
    locales.map((l) => ({
      url: site.url + (routes[l][p] === "/" ? "" : routes[l][p]),
      lastModified: maj,
      changeFrequency: "monthly" as const,
      priority: p === "home" ? (l === "fr" ? 1 : 0.9) : 0.8,
      alternates: {
        languages: {
          fr: site.url + (routes.fr[p] === "/" ? "" : routes.fr[p]),
          ca: site.url + routes.ca[p],
          es: site.url + routes.es[p],
          en: site.url + routes.en[p],
        },
      },
    })),
  );
  return [
    ...pages,
    { url: `${site.url}/mentions-legales`, lastModified: majLegal, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/confidentialite`, lastModified: majLegal, changeFrequency: "yearly", priority: 0.2 },
  ];
}
