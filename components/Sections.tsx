import Image from "next/image";
import { Hours, OpenNow, ZipCheck } from "@/components/Chrome";
import { EMAIL, MAPS, PHONE, PHONE_HREF } from "@/lib/data";

// Pieces shared by the home page and /contact (Breakdance: global blocks)

// Scalloped sticker, drawn once (Breakdance: SVG image + text on top)
export const BADGE = (() => {
  let d = "";
  const n = 12;
  for (let i = 0; i <= n * 8; i++) {
    const a = (i / (n * 8)) * Math.PI * 2;
    const r = 44 + 4 * Math.cos(a * n);
    d += (i ? "L" : "M") + (50 + r * Math.cos(a)).toFixed(2) + " " + (50 + r * Math.sin(a)).toFixed(2);
  }
  return d + "Z";
})();

export function Badge({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span className={"badge " + className}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={BADGE} />
      </svg>
      <span>{children}</span>
    </span>
  );
}

const PATTERN = (
  <svg className="pat" aria-hidden="true">
    <defs>
      <pattern id="dood" width="150" height="150" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#fffcf3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 40 h44 a22 22 0 0 0 -44 0z M20 48 h44 M22 56 h40 a6 6 0 0 1 -6 8 h-28 a6 6 0 0 1 -6 -8z" />
          <path d="M100 18 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2z" />
          <path d="M96 92 l8 40 h22 l8 -40z M104 92 v-14 M114 92 v-18 M124 92 v-14" />
          <path d="M20 110 q12 -16 24 0 t24 0" />
          <circle cx="62" cy="128" r="4" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#dood)" />
  </svg>
);

// Delivery band: orange with the doodle pattern at its edges and the address check
export function Delivery({ zipId = "zip-new" }: { zipId?: string }) {
  return (
    <>
      <div className="bst" />
      <section className="ndeliv" aria-labelledby={zipId + "-h"}>
        {PATTERN}
        <div className="nin">
          <h2 id={zipId + "-h"}>We bring it to your door</h2>
          <p>Delivery in 20000 Dubrovnik. Cash on delivery, or pick up at Brsalje 10.</p>
          <ZipCheck id={zipId} />
        </div>
      </section>
      <div className="bst" />
    </>
  );
}

// Address, open now, phone and directions beside the terrace photo; /contact adds the week and the e-mail
export function FindUs({ id, full }: { id?: string; full?: boolean }) {
  return (
    <section className="nfind" id={id} aria-labelledby={(id ?? "visit") + "-h"}>
      <div>
        <h2 id={(id ?? "visit") + "-h"}>{full ? "Visit us" : "Find us"}</h2>
        <p className="addr">Brsalje 10, by the Pile Gate</p>
        <OpenNow />
        {full ? <Hours /> : <p className="hr">Open 08–22, Fri–Sat till 23, closed Tuesday</p>}
        <p>
          <a className="tel" href={PHONE_HREF}>
            {PHONE}
          </a>
        </p>
        {full && (
          <p>
            <a className="mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </p>
        )}
        <div className="bs">
          <a className="b k" href={MAPS} rel="noopener">
            Directions
          </a>
          <a className="b l" href={PHONE_HREF}>
            Call us
          </a>
        </div>
      </div>
      <div className="ph">
        <Image src="/photos/friends.jpg" alt="Friends raising a glass on the terrace" fill sizes="(min-width: 900px) 50vw, 100vw" />
        <Badge className="pb">
          Pile
          <br />
          Gate
        </Badge>
      </div>
    </section>
  );
}
