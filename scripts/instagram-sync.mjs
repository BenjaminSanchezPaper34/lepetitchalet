#!/usr/bin/env node
/**
 * Synchronise la galerie Instagram de l'accueil.
 *
 * Entrée : un fichier JSON au format de l'API Instagram (`{ data: [...] }`), obtenu via
 * Composio (INSTAGRAM_GET_IG_USER_MEDIA, compte petitchaletandorre) avec les champs
 * id, caption, media_type, media_url, thumbnail_url, permalink, timestamp.
 *
 * Sortie :
 *  - public/instagram/<id>.webp : photos 720 × 900 (format 4:5 des cartes spécialités), servies par le site lui-même
 *    (le visiteur ne contacte jamais Instagram : aucun cookie, aucun consentement) ;
 *  - src/content/instagram.json : liste lue par le composant Instagram.tsx.
 *  - public/instagram/<id>.mp4 : pour les reels, vidéo recadrée 4:5, sans son, allégée (ffmpeg),
 *    lue en boucle quand elle est à l'écran ; si ffmpeg manque, le reel reste une photo.
 * Les anciens fichiers qui ne sont plus dans la liste sont supprimés.
 *
 * Usage : node scripts/instagram-sync.mjs <fichier.json>
 */
import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const NB = 6; // nombre de posts affichés (2 rangées de 3, comme les spécialités)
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
    await sharp(tampon).resize(720, 900, { fit: "cover" }).webp({ quality: 78 }).toFile(cible);
  }
  // Reel : vidéo muette, recadrée au format des cartes (720 × 900), démarrage rapide (faststart)
  let mp4 = false;
  if (p.media_type === "VIDEO" && p.media_url) {
    const cibleVideo = path.join(dossierImages, `${p.id}.mp4`);
    mp4 = await fs.access(cibleVideo).then(() => true, () => false);
    if (!mp4) {
      try {
        const r = await fetch(p.media_url);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const brutVideo = `${cibleVideo}.source`;
        await fs.writeFile(brutVideo, Buffer.from(await r.arrayBuffer()));
        execFileSync("ffmpeg", [
          "-y", "-loglevel", "error", "-i", brutVideo,
          "-vf", "scale=720:900:force_original_aspect_ratio=increase,crop=720:900",
          "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p",
          "-movflags", "+faststart", cibleVideo,
        ]);
        await fs.unlink(brutVideo);
        mp4 = true;
      } catch (e) {
        console.warn(`Vidéo ignorée (${e.message}) : ${p.permalink}`);
      }
    }
  }
  liste.push({
    id: p.id,
    lien: p.permalink,
    video: p.media_type === "VIDEO",
    mp4,
    date: p.timestamp.slice(0, 10),
    texte: resume(p.caption),
  });
}

// Ménage : fichiers qui ne sont plus affichés
const gardes = new Set(liste.flatMap((p) => [`${p.id}.webp`, ...(p.mp4 ? [`${p.id}.mp4`] : [])]));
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
