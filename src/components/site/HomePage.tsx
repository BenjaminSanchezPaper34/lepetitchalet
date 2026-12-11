import type { Locale } from "@/content/i18n";
import Header from "./Header";
import Hero from "./Hero";
import Essentiel from "./Essentiel";
import Reveillon from "./Reveillon";
import FoieGras from "./FoieGras";
import Specialites from "./Specialites";
import Grill from "./Grill";
import CartePreview from "./CartePreview";
import Avis from "./Avis";
import Instagram from "./Instagram";
import Infos from "./Infos";
import Partenaires from "./Partenaires";
import Footer from "./Footer";
import { RestaurantLd } from "./JsonLd";

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <RestaurantLd locale={locale} />
      <Header locale={locale} page="home" />
      <main>
        <Hero locale={locale} />
        <Reveillon locale={locale} />
        <FoieGras locale={locale} />
        <Essentiel locale={locale} />
        <Specialites locale={locale} />
        <Grill locale={locale} />
        <CartePreview locale={locale} />
        <Avis locale={locale} />
        <Instagram locale={locale} />
        <Infos locale={locale} />
        <Partenaires locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
