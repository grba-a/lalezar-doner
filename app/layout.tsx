import type { Metadata, Viewport } from "next";
import { Anton, Cinzel, Manrope } from "next/font/google";
import "./globals.css";

// latin-ext so Döner, č, ć, š render in the brand faces
const cinzel = Cinzel({ subsets: ["latin", "latin-ext"], weight: ["600", "700"], variable: "--f-display", display: "swap" });
const manrope = Manrope({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "700", "800"], variable: "--f-text", display: "swap" });
const anton = Anton({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--f-neon", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://lalezar-doner.vercel.app"),
  title: { default: "Lalezar Doner | Döner by the Pile Gate, Dubrovnik", template: "%s | Lalezar Doner" },
  description: "Döner carved off the spit, bowls, crispy chicken and a terrace by the Pile Gate in Dubrovnik. Brsalje 10.",
  // concept build for the client, not the live site
  robots: { index: false, follow: false },
  openGraph: { title: "Lalezar Doner", description: "Real döner by the Pile Gate, Dubrovnik.", images: ["/photos/hero-spit-d.jpg"] },
  icons: { icon: "/brand/lalezar-emblem-gold.svg" },
};

export const viewport: Viewport = { themeColor: "#0b0907", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${manrope.variable} ${anton.variable}`}>
      <body>{children}</body>
    </html>
  );
}
