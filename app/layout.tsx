import type { Metadata, Viewport } from "next";
import { Anton, Manrope } from "next/font/google";
import localFont from "next/font/local";
import { CartProvider } from "@/components/Cart";
import "./globals.css";

// latin-ext so č, ć, š render in the brand faces
const manrope = Manrope({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "700", "800"], variable: "--f-text", display: "swap" });
// Noot by Amos Jerbi, SIL OFL 1.1 (fonts/OFL.txt), served unmodified. It has no Ö, č, ć, š, ž: short English labels only.
const noot = localFont({ src: "./fonts/noot.woff2", variable: "--f-noot", display: "swap" });
const anton = Anton({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--f-neon", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://lalezar-doner.vercel.app"),
  title: { default: "Lalezar | Restaurant by the Pile Gate, Dubrovnik", template: "%s | Lalezar" },
  description: "Rice bowls, crispy chicken and more, on the terrace by the Pile Gate in Dubrovnik or delivered to your door. Brsalje 10.",
  // concept build for the client, not the live site
  robots: { index: false, follow: false },
  openGraph: { title: "Lalezar", description: "A restaurant by the Pile Gate, Dubrovnik.", images: ["/photos/bowl-beef.jpg"] },
  icons: { icon: "/brand/lalezar-emblem-bordo.svg" },
};

export const viewport: Viewport = { themeColor: "#f7f0e3", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${anton.variable} ${noot.variable}`}>
      <body>
        {/* header and footer live in the (site) group and in not-found */}
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
