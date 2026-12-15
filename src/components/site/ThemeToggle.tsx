"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import type { Locale } from "@/content/i18n";

/**
 * Bouton soleil/lune : force le clair ou le sombre, quel que soit le réglage de l'appareil.
 * Revenir au même mode que l'appareil efface le choix : le site repasse en autodétection.
 * Le choix est relu avant le premier rendu par le script de RootShell (pas de flash).
 */
const libelles: Record<Locale, { sombre: string; clair: string }> = {
  fr: { sombre: "Passer en mode sombre", clair: "Passer en mode clair" },
  ca: { sombre: "Canviar al mode fosc", clair: "Canviar al mode clar" },
  es: { sombre: "Cambiar al modo oscuro", clair: "Cambiar al modo claro" },
  en: { sombre: "Switch to dark mode", clair: "Switch to light mode" },
};

const systeme = () => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const effectif = () => (document.documentElement.dataset.theme as "light" | "dark" | undefined) ?? systeme();

export default function ThemeToggle({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    setMode(effectif());
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const suivre = () => setMode(effectif());
    mq.addEventListener("change", suivre);
    return () => mq.removeEventListener("change", suivre);
  }, []);

  const basculer = () => {
    const suivant = effectif() === "dark" ? "light" : "dark";
    const html = document.documentElement;
    try {
      if (suivant === systeme()) { delete html.dataset.theme; localStorage.removeItem("theme"); }
      else { html.dataset.theme = suivant; localStorage.setItem("theme", suivant); }
    } catch { html.dataset.theme = suivant; }
    setMode(suivant);
  };

  const t = libelles[locale];
  return (
    <button
      type="button"
      onClick={basculer}
      aria-label={mode === "dark" ? t.clair : t.sombre}
      title={mode === "dark" ? t.clair : t.sombre}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-creme transition-colors hover:bg-creme/10"
    >
      {mode === "dark" ? <Sun aria-hidden="true" className="h-5 w-5" /> : mode === "light" ? <Moon aria-hidden="true" className="h-5 w-5" /> : <span className="h-5 w-5" />}
    </button>
  );
}
