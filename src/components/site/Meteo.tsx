import { Cloud, CloudFog, CloudRain, CloudSnow, CloudSun, Snowflake, Sun, Moon } from "lucide-react";
import type { Locale } from "@/content/i18n";

/**
 * Météo du jour au pied des pistes (Pas de la Case, 2 100 m).
 * Source : Open-Meteo (gratuit, sans clé). Appel fait par le serveur, mis en cache 30 min :
 * le visiteur ne contacte jamais le service météo (aucun consentement nécessaire).
 * Si le service ne répond pas, l'encart ne s'affiche pas.
 */
const URL_METEO =
  "https://api.open-meteo.com/v1/forecast?latitude=42.5426&longitude=1.7334&elevation=2100" +
  "&current=temperature_2m,weather_code,is_day&hourly=snow_depth&daily=snowfall_sum" +
  "&past_days=1&forecast_days=1&timezone=Europe%2FAndorra";

type Ciel = "soleil" | "nuageux" | "couvert" | "brouillard" | "pluie" | "neige";

/** Codes météo WMO regroupés en six états lisibles. */
function ciel(code: number): Ciel {
  if (code <= 1) return "soleil";
  if (code === 2) return "nuageux";
  if (code === 3) return "couvert";
  if (code === 45 || code === 48) return "brouillard";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "neige";
  return "pluie";
}

const libelles: Record<Ciel, Record<Locale, string>> = {
  soleil: { fr: "Grand soleil", ca: "Sol", es: "Sol", en: "Sunny" },
  nuageux: { fr: "Éclaircies", ca: "Clarianes", es: "Claros", en: "Partly cloudy" },
  couvert: { fr: "Ciel couvert", ca: "Cel cobert", es: "Cielo cubierto", en: "Overcast" },
  brouillard: { fr: "Brouillard", ca: "Boira", es: "Niebla", en: "Fog" },
  pluie: { fr: "Pluie", ca: "Pluja", es: "Lluvia", en: "Rain" },
  neige: { fr: "Il neige", ca: "Neva", es: "Nieva", en: "Snowing" },
};

const textes = {
  titre: { fr: "Au pied des pistes", ca: "Al peu de les pistes", es: "A pie de pistas", en: "At the foot of the slopes" },
  sol: { fr: "de neige au sol", ca: "de neu a terra", es: "de nieve", en: "of snow on the ground" },
  frais: { fr: "en 24 h", ca: "en 24 h", es: "en 24 h", en: "in 24 h" },
};

type Releve = { temp: number; ciel: Ciel; jour: boolean; solCm: number; fraicheCm: number };

async function releve(): Promise<Releve | null> {
  try {
    const r = await fetch(URL_METEO, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(3000) });
    if (!r.ok) return null;
    const d = await r.json();
    const heures: string[] = d.hourly.time;
    const maintenant = d.current.time.slice(0, 13);
    const i = Math.max(0, heures.findIndex((h) => h.startsWith(maintenant)));
    const neige24 = (d.daily.snowfall_sum as number[]).reduce((a, b) => a + (b ?? 0), 0);
    return {
      temp: Math.round(d.current.temperature_2m),
      ciel: ciel(d.current.weather_code),
      jour: d.current.is_day === 1,
      solCm: Math.round((d.hourly.snow_depth[i] ?? 0) * 100),
      fraicheCm: Math.round(neige24),
    };
  } catch {
    return null;
  }
}

function Icone({ c, jour }: { c: Ciel; jour: boolean }) {
  const p = { "aria-hidden": true, className: "h-5 w-5 shrink-0" } as const;
  if (c === "soleil") return jour ? <Sun {...p} /> : <Moon {...p} />;
  if (c === "nuageux") return <CloudSun {...p} />;
  if (c === "couvert") return <Cloud {...p} />;
  if (c === "brouillard") return <CloudFog {...p} />;
  if (c === "neige") return <CloudSnow {...p} />;
  return <CloudRain {...p} />;
}

export default async function Meteo({ locale, className = "" }: { locale: Locale; className?: string }) {
  const m = await releve();
  if (!m) return null;
  const temp = `${m.temp < 0 ? "−" : ""}${Math.abs(m.temp)} °C`;
  return (
    <p
      className={`inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-white/20 bg-nuit/45 px-4 py-2.5 text-[0.9375rem] text-white backdrop-blur-md ${className}`}
    >
      <span className="text-sm font-semibold uppercase tracking-wide text-white/75">{textes.titre[locale]}</span>
      <span className="inline-flex items-center gap-1.5">
        <Icone c={m.ciel} jour={m.jour} />
        <span className="font-semibold tabular-nums">{temp}</span>
        <span>{libelles[m.ciel][locale]}</span>
      </span>
      {m.solCm > 0 && (
        <span className="inline-flex items-center gap-1.5">
          <Snowflake aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span><span className="font-semibold tabular-nums">{m.solCm} cm</span> {textes.sol[locale]}</span>
          {m.fraicheCm > 0 && <span className="text-white/75">(+{m.fraicheCm} cm {textes.frais[locale]})</span>}
        </span>
      )}
    </p>
  );
}
