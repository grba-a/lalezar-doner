import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { NewHeader } from "@/components/New";
import { MAPS, PHONE, PHONE_HREF } from "@/lib/data";
import "./new.css";

// Noot by Amos Jerbi, SIL OFL 1.1 (fonts/OFL.txt), served unmodified. It has no Ö, č, ć, š, ž: short English labels only.
const noot = localFont({ src: "./fonts/noot.woff2", variable: "--f-noot", display: "swap" });

export const metadata: Metadata = { title: "New design" };

export default function NewLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`nw ${noot.variable}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <NewHeader />
      <main id="main">{children}</main>
      <footer className="nft">
        <div className="cta">
          <p>Hungry?</p>
          <Link className="b o" href="/new#menu">
            Order now
          </Link>
        </div>
        <div className="cols">
          <div>
            <Link className="pill" href="/new" aria-label="Lalezar, home">
              LALEZAR
            </Link>
          </div>
          <div>
            <h2>Visit</h2>
            <p>
              <a href={MAPS} rel="noopener">
                Brsalje 10, 20000 Dubrovnik
              </a>
              <br />
              <a href={PHONE_HREF}>{PHONE}</a>
            </p>
          </div>
          <div>
            <h2>Follow</h2>
            <p>
              <a href="https://www.instagram.com/lalezar_dubrovnik_/" rel="noopener">
                Instagram @lalezar_dubrovnik_
              </a>
              <br />
              Also from us:{" "}
              <a href="https://bonsai-sushi-wok.com/" rel="noopener">
                Bonsai Sushi &amp; Wok
              </a>
            </p>
          </div>
        </div>
        <p className="copy">© 2026 Lalezar Doner</p>
      </footer>
    </div>
  );
}
