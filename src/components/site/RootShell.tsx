import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { bebas, crimson, outfit } from "@/lib/fonts";
import { htmlLang, type Locale } from "@/content/i18n";
import SmoothScroll from "./SmoothScroll";
import TrackClicks from "./TrackClicks";
import WhatsAppOrdinateur from "./WhatsAppOrdinateur";
import "../../app/globals.css";

/** Squelette commun aux quatre racines de langue (fr, ca, es, en). */
export default function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={htmlLang[locale]} suppressHydrationWarning className={`${bebas.variable} ${outfit.variable} ${crimson.variable}`}>
      <head>
        {/* Classe js posée avant le premier rendu : évite le flash des reveals */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Thème forcé par le bouton soleil/lune (sinon autodétection CSS), posé avant le premier rendu */}
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}" }} />
      </head>
      <body>
        {children}
        <SmoothScroll />
        <TrackClicks />
        <WhatsAppOrdinateur />
        <Analytics />
      </body>
    </html>
  );
}
