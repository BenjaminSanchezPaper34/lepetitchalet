#!/usr/bin/env node
/**
 * Synchronise la galerie Instagram de l'accueil.
 *
 * Entrée : un fichier JSON au format de l'API Instagram (`{ data: [...] }`), obtenu via
 * Composio (INSTAGRAM_GET_IG_USER_MEDIA, compte petitchaletandorre) avec les champs
 * id, caption, media_type, media_url, thumbnail_url, permalink, timestamp.
 *
 * Sortie :
 *  - public/instagram/<id>.webp : photos carrées 720 px, servies par le site lui-même
 *    (le visiteur ne contacte jamais Instagram : aucun cookie, aucun consentement) ;
 *  - src/content/instagram.json : liste lue par le composant Instagram.tsx.
 * Les anciennes photos qui ne sont plus dans la liste sont supprimées.
 *
 * Usage : node scripts/instagram-sync.mjs <fichier.json>
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const NB = 8; // nombre de posts affichés
const racine = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dossierImages = path.join(racine, "public/instagram");
const fichierListe = path.join(racine, "src/content/instagram.json");

const source = process.argv[2];
if (!source) {
  console.error("Usage : node scripts/instagram-sync.mjs <fichier.json>");
  process.exit(1);
}

/** Première ligne de la légende, sans emojis, pour le texte alternatif. */
function resume(caption = "") {
  const ligne = caption.split("\n").find((l) => l.trim()) ?? "";
  return ligne
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 140);
}

const brut = JSON.parse(await fs.readFile(source, "utf8"));
const posts = (brut.data ?? brut)
  .map((p) => ({ ...p, image: p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url ?? p.thumbnail_url }))
  .filter((p) => p.image && p.permalink)
  .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
  .slice(0, NB);

await fs.mkdir(dossierImages, { recursive: true });

const liste = [];
for (const p of posts) {
  const cible = path.join(dossierImages, `${p.id}.webp`);
  const existe = await fs.access(cible).then(() => true, () => false);
  if (!existe) {
    const r = await fetch(p.image);
    if (!r.ok) {
      console.warn(`Photo ignorée (${r.status}) : ${p.permalink}`);
      continue;
    }
    const tampon = Buffer.from(await r.arrayBuffer());
    await sharp(tampon).resize(720, 720, { fit: "cover" }).webp({ quality: 78 }).toFile(cible);
  }
  liste.push({
    id: p.id,
    lien: p.permalink,
    video: p.media_type === "VIDEO",
    date: p.timestamp.slice(0, 10),
    texte: resume(p.caption),
  });
}

// Ménage : photos qui ne sont plus affichées
const gardes = new Set(liste.map((p) => `${p.id}.webp`));
for (const f of await fs.readdir(dossierImages)) {
  if (!gardes.has(f)) await fs.unlink(path.join(dossierImages, f));
}

const avant = await fs.readFile(fichierListe, "utf8").catch(() => "");
const apres = `${JSON.stringify(liste, null, 2)}\n`;
if (avant === apres) {
  console.log("Aucun changement.");
} else {
  await fs.writeFile(fichierListe, apres);
  console.log(`${liste.length} posts écrits dans src/content/instagram.json`);
}
