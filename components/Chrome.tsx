"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HOURS, deliversTo, eur, type Variant } from "@/lib/data";
import { useCart } from "./Cart";

export function Header({ variant }: { variant: Variant }) {
  const path = usePathname();
  const { count, openCart } = useCart();
  const base = `/${variant}`;
  const links: [string, string][] = [
    [base, "Home"],
    [`${base}/menu`, "Menu"],
    [`${base}/contact`, "Contact"],
  ];
  return (
    <header className="hd">
      <Link className="brand" href={base} aria-label="Lalezar Doner, home">
        <img className="em" src="/brand/lalezar-emblem-gold.svg" alt="" width={46} height={46} />
        <img className="nm" src="/brand/lalezar-name-gold.svg" alt="" width={124} height={20} />
      </Link>
      <nav className="nav" aria-label="Main">
        {links.map(([href, label]) => (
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
        <Link className="btn gold" href={`${base}/menu`}>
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

export function Hours() {
  const now = useOpenNow();
  return (
    <>
      <p className={"opennow" + (now?.closed ? " closed" : "")} aria-live="polite">
        {now ? now.text : "Open 08–22, Fri–Sat till 23 · Closed Tuesday"}
      </p>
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
    </>
  );
}

export function MobileBar({ variant }: { variant: Variant }) {
  const { count, total, openCart } = useCart();
  const now = useOpenNow();
  return (
    <nav className="mbar" aria-label="Quick actions">
      <Link href={`/${variant}/contact#hours`}>
        Hours<small>{now ? (now.closed ? "Closed now" : "Open now") : "08–22"}</small>
      </Link>
      {count > 0 ? (
        <button className="mid" onClick={openCart}>
          Cart · {count}
          <small>{eur(total)}</small>
        </button>
      ) : (
        <Link className="mid" href={`/${variant}/menu`}>
          Order
        </Link>
      )}
      <Link href={`/${variant}/contact`}>
        Find us<small>Pile</small>
      </Link>
    </nav>
  );
}

export function ZipCheck({ title }: { title: string }) {
  const [addr, setAddr] = useState("");
  const [res, setRes] = useState<null | boolean>(null);
  return (
    <div id="delivery" className="zipbox">
      <h2>{title}</h2>
      <p>We bring it to your door anywhere in Dubrovnik 20000. Pay cash or card when it arrives.</p>
      <form
        className="zip"
        onSubmit={(e) => {
          e.preventDefault();
          setRes(addr.trim() ? deliversTo(addr) : null);
        }}
      >
        <label className="sr" htmlFor="zip-addr">
          Your address
        </label>
        <input id="zip-addr" value={addr} onChange={(e) => setAddr(e.target.value)} placeholder="Your address, 20000 Dubrovnik" autoComplete="street-address" />
        <button className="btn gold" type="submit">
          Check
        </button>
      </form>
      <p className={"zipres" + (res === true ? " ok" : res === false ? " no" : "")} aria-live="polite">
        {res === true ? "✓ We deliver here" : res === false ? "Add your street, number and 20000. We deliver only within Dubrovnik 20000." : ""}
      </p>
    </div>
  );
}
