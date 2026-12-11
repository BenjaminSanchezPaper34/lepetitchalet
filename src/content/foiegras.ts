/**
 * Foie gras maison à emporter pour les fêtes : 250 g pour 30 €, commande par WhatsApp.
 * Demandé par Benjamin le 11/12/2026 (message WhatsApp fourni par lui, version FR).
 * Affiché sur l'accueil (sous le réveillon) et sur la carte, jusqu'à la date de fin incluse.
 */
import type { Locale } from "./i18n";

type T = Record<Locale, string>;

export const foieGras = {
  debut: "2026-12-11",
  fin: "2026-12-31",
  poids: "250 g",
  prix: 30,
  kicker: { fr: "À emporter pour les fêtes", ca: "Per emportar per les festes", es: "Para llevar en fiestas", en: "To take away for the holidays" } as T,
  titre: { fr: "Notre foie gras maison", ca: "El nostre foie gras casolà", es: "Nuestro foie gras casero", en: "Our homemade foie gras" } as T,
  texte: {
    fr: "Le foie gras de la carte, préparé par la cuisine, à emporter pour votre table de fêtes. Commandez par message, on vous dit quand passer le chercher.",
    ca: "El foie gras de la carta, preparat per la cuina, per emportar a la vostra taula de festes. Encarregueu-lo per missatge i us direm quan passar a recollir-lo.",
    es: "El foie gras de la carta, preparado por la cocina, para llevar a su mesa de fiestas. Encárguelo por mensaje y le diremos cuándo pasar a recogerlo.",
    en: "The foie gras from our menu, made in our kitchen, to take home for your holiday table. Order by message and we’ll tell you when to pick it up.",
  } as T,
  bouton: { fr: "Commander sur WhatsApp", ca: "Encarregar per WhatsApp", es: "Encargar por WhatsApp", en: "Order on WhatsApp" } as T,
  message: {
    fr: "Bonjour, je souhaite commander du foie gras maison (250 g pour 30 €).\nQuantité :\nNom :",
    ca: "Hola, voldria encarregar foie gras casolà (250 g per 30 €).\nQuantitat:\nNom:",
    es: "Hola, quiero encargar foie gras casero (250 g por 30 €).\nCantidad:\nNombre:",
    en: "Hello, I’d like to order homemade foie gras (250 g for €30).\nQuantity:\nName:",
  } as T,
};

/** Visible entre debut et fin inclus (heure d'Andorre). */
export function foieGrasVisible(maintenant = new Date()) {
  const jour = maintenant.toLocaleDateString("en-CA", { timeZone: "Europe/Andorra" });
  return jour >= foieGras.debut && jour <= foieGras.fin;
}
