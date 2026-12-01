"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HOURS, MAPS_EMBED, deliversTo, eur, type Category } from "@/lib/data";
import { useCart } from "./Cart";

const LINKS: [string, string][] = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/contact", "Contact"],
];

// Transparent over the page hero, solid cream once the page scrolls (Breakdance: sticky header, "transparent until scroll")
export function Header() {
  const path = usePathname();
  const { count, openCart } = useCart();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={"hd" + (solid ? " solid" : "")}>
      <Link className="brand" href="/" aria-label="Lalezar Doner, home">
        <img className="em" src="/brand/lalezar-emblem-bordo.svg" alt="" width={48} height={48} />
        <img className="nm" src="/brand/lalezar-name-bordo.svg" alt="" width={124} height={20} />
      </Link>
      <nav className="nav" aria-label="Main">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="acts">
        {count > 0 && (
          <button className="btn cartb" onClick={openCart}>
            Cart <i>{count}</i>
          </button>
        )}
        <Link className="btn gold" href="/menu">
          Order
        </Link>
      </div>
    </header>
  );
}

type Now = { text: string; closed: boolean; today: string } | null;

// Dubrovnik clock, computed in the browser so a static page never shows a stale "open now"
function useOpenNow(): Now {
  const [now, setNow] = useState<Now>(null);
  useEffect(() => {
    const calc = () => {
      try {
        const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Zagreb", weekday: "long", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date());
        const wd = parts.find((p) => p.type === "weekday")!.value;
        const h = Number(parts.find((p) => p.type === "hour")!.value);
        const row = HOURS.find((r) => r[0] === wd);
        const idx = HOURS.findIndex((r) => r[0] === wd);
        const next = () => {
          for (let k = 1; k <= 7; k++) {
            const [day, hrs] = HOURS[(idx + k) % 7];
            if (hrs !== "Closed") return `opens ${k === 1 ? "tomorrow" : day} at ${hrs.split("–")[0]}:00`;
          }
          return "";
        };
        if (!row || row[1] === "Closed") return setNow({ text: `Closed today · ${next()}`, closed: true, today: wd });
        const [a, b] = row[1].split("–").map(Number);
        if (h >= a && h < b) setNow({ text: `Open now · till ${b}:00`, closed: false, today: wd });
        else setNow({ text: h < a ? `Closed now · opens at ${String(a).padStart(2, "0")}:00` : `Closed now · ${next()}`, closed: true, today: wd });
      } catch {
        setNow(null);
      }
    };
    calc();
    const t = setInterval(calc, 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function OpenNow() {
  const now = useOpenNow();
  return (
    <p className={"opennow" + (now?.closed ? " closed" : "")} aria-live="polite">
      {now ? now.text : "Open 08–22, Fri–Sat till 23 · Closed Tuesday"}
    </p>
  );
}

export function Hours() {
  const now = useOpenNow();
  return (
    <table className="hours">
      <caption className="sr">Opening hours</caption>
      <tbody>
        {HOURS.map(([d, h]) => (
          <tr key={d} className={now?.today === d ? "today" : undefined}>
            <td>{d}</td>
            <td>{h}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const CLOCK = "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z";
const BAG = "M6 8h12l-1 12H7L6 8zM9 8V6a3 3 0 0 1 6 0v2";
const PIN = "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z";

export function MobileBar() {
  const { count, total, openCart } = useCart();
  const now = useOpenNow();
  return (
    <nav className="mbar" aria-label="Quick actions">
      <div className="mb">
        <Link href="/contact#hours">
          <Icon d={CLOCK} />
          Hours
          <small>{now ? (now.closed ? "Closed now" : "Open now") : "08–22"}</small>
        </Link>
        {count > 0 ? (
          <button className="mid" onClick={openCart}>
            <Icon d={BAG} />
            <span>
              Cart · {count}
              <small>{eur(total)}</small>
            </span>
          </button>
        ) : (
          <Link className="mid" href="/menu">
            <Icon d={BAG} />
            Order
          </Link>
        )}
        <Link href="/contact">
          <Icon d={PIN} />
          Find us
          <small>Pile</small>
        </Link>
      </div>
    </nav>
  );
}

// Address check only; the section around it brings its own heading
export function ZipCheck({ id = "zip-addr" }: { id?: string }) {
  const [addr, setAddr] = useState("");
  const [res, setRes] = useState<null | boolean>(null);
  return (
    <>
      <form
        className="zip"
        onSubmit={(e) => {
          e.preventDefault();
          setRes(addr.trim() ? deliversTo(addr) : null);
        }}
      >
        <label className="sr" htmlFor={id}>
          Your address
        </label>
        <input id={id} value={addr} onChange={(e) => setAddr(e.target.value)} placeholder="Street and number, 20000 Dubrovnik" autoComplete="street-address" />
        <button className="btn gold" type="submit">
          Check
        </button>
      </form>
      <p className={"zipres" + (res === true ? " ok" : res === false ? " no" : "")} aria-live="polite">
        {res === true ? "✓ We deliver here" : res === false ? "Add your street, number and 20000. We deliver only within Dubrovnik 20000." : ""}
      </p>
    </>
  );
}

// Google Maps loads only after a click, so no Google cookies before the visitor asks (Breakdance: Google Map element or HTML embed)
export function MapFacade() {
  const [on, setOn] = useState(false);
  return (
    <div className="map">
      {on ? (
        <iframe src={MAPS_EMBED} title="Map: Lalezar Doner, Brsalje 10, Dubrovnik" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <button className="mf" type="button" onClick={() => setOn(true)}>
          <Image src="/photos/neon-sign.jpg" alt="" fill sizes="(min-width: 900px) 50vw, 100vw" />
          <span>
            Brsalje 10, by the Pile Gate<i>Show map</i>
          </span>
        </button>
      )}
    </div>
  );
}

// Highlights the category you are looking at (Breakdance: anchor links + a few lines of JS)
export function MenuChips({ cats }: { cats: Pick<Category, "id" | "name">[] }) {
  const [cur, setCur] = useState(cats[0]?.id);
  useEffect(() => {
    const els = cats.map((c) => document.getElementById(`c-${c.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => {
        const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setCur(vis.target.id.slice(2));
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [cats]);
  useEffect(() => {
    const chip = document.querySelector<HTMLElement>(`.chips a[href="#c-${cur}"]`);
    const bar = chip?.parentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (chip && bar) bar.scrollTo({ left: chip.offsetLeft - 20, behavior: still ? "auto" : "smooth" });
  }, [cur]);
  return (
    <nav className="chips" aria-label="Menu categories">
      {cats.map((c) => (
        <a key={c.id} href={`#c-${c.id}`} aria-current={cur === c.id ? "true" : undefined}>
          {c.name}
        </a>
      ))}
    </nav>
  );
}
