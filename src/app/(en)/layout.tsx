import type { Metadata, Viewport } from "next";
import RootShell from "@/components/site/RootShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://petitchalet.fr"),
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#1d1d1f", viewportFit: "cover", colorScheme: "only light" }; // mode sombre : clair assumé, Safari ne doit pas repeindre le site (PAPER34-DESIGN-KIT/MODE-SOMBRE.md)

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
