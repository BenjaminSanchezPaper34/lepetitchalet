import type { Metadata } from "next";
import { routes, type Locale } from "@/content/i18n";
import { site } from "@/content/site";

type Page = "home" | "carte";

const meta: Record<Page, Record<Locale, { title: string; description: string }>> = {
  home: {
    fr: {
      title: "Restaurant au Pas de la Case : Le Petit Chalet, raclette, fondue & grill Josper",
      description: "Restaurant de montagne au Pas de la Case, au pied des pistes : raclettes, fondue savoyarde, grill Josper, cuisine maison. Ouvert pour la saison 2026-2027.",
    },
    ca: {
      title: "Restaurant al Pas de la Casa: Le Petit Chalet, raclette, fondue i brasa Josper",
      description: "Restaurant de muntanya al Pas de la Casa, a peu de pistes: raclettes, fondue savoiana, brasa Josper, cuina casolana. Obert per a la temporada 2026-2027.",
    },
    es: {
      title: "Restaurante en Pas de la Casa: Le Petit Chalet, raclette, fondue y brasa Josper",
      description: "Restaurante de montaña en el Pas de la Casa, a pie de pistas: raclettes, fondue saboyana, brasa Josper, cocina casera. Abierto en la temporada 2026-2027.",
    },
    en: {
      title: "Restaurant in Pas de la Casa: Le Petit Chalet, raclette, fondue & Josper grill",
      description: "Mountain restaurant in Pas de la Casa, at the foot of the Grandvalira slopes: raclette, Savoyard fondue, Josper grill, homemade food. Open for the 2026-2027 season.",
    },
  },
  carte: {
    fr: {
      title: "La carte du Petit Chalet : raclette, fondue, grill Josper · Pas de la Case",
      description: "Toute la carte du Petit Chalet au Pas de la Case avec les prix : raclettes, fondues, viandes et poissons au grill Josper, pâtes, desserts maison, boissons.",
    },
    ca: {
      title: "La carta de Le Petit Chalet: raclette, fondue, brasa Josper · Pas de la Casa",
      description: "Tota la carta de Le Petit Chalet al Pas de la Casa amb preus: raclettes, fondues, carns i peixos a la brasa Josper, pasta, postres casolanes, begudes.",
    },
    es: {
      title: "La carta de Le Petit Chalet: raclette, fondue, brasa Josper · Pas de la Casa",
      description: "Toda la carta de Le Petit Chalet en Pas de la Casa con precios: raclettes, fondues, carnes y pescados a la brasa Josper, pasta, postres caseros, bebidas.",
    },
    en: {
      title: "Le Petit Chalet menu: raclette, fondue, Josper grill · Pas de la Casa",
      description: "The full Le Petit Chalet menu in Pas de la Casa with prices: raclette, fondue, Josper-grilled meats and fish, pasta, homemade desserts, drinks.",
    },
  },
};

const ogLocale: Record<Locale, string> = { fr: "fr_FR", ca: "ca_ES", es: "es_ES", en: "en_GB" };

export function pageMetadata(page: Page, l: Locale): Metadata {
  const m = meta[page][l];
  const path = routes[l][page];
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: path,
      languages: {
        fr: routes.fr[page],
        ca: routes.ca[page],
        es: routes.es[page],
        en: routes.en[page],
        "x-default": routes.fr[page],
      },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.nom,
      title: m.title,
      description: m.description,
      locale: ogLocale[l],
      images: [{ url: "/images/og-lepetitchalet.jpg", width: 1200, height: 630, alt: site.nom }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/images/og-lepetitchalet.jpg"] },
  };
}
