"use client";

import { useEffect, useState } from "react";
import { HOURS, deliversTo } from "@/lib/data";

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

// The week, today marked (contact page)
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
