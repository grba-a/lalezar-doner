"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { DRINKS, ITEMS, cut, deliversTo, eur } from "@/lib/data";

type Line = { id: string; q: number; drink: string };
type Drawer = null | "cart" | "checkout" | "done";

type Ctx = {
  lines: Line[];
  count: number;
  total: number;
  openItem: (id: string) => void;
  openCart: () => void;
};

const CartCtx = createContext<Ctx | null>(null);
export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
};

const KEY = "lalezar-cart";
const LEGACY_KEY = "lalezar-cart-izlog";
const MAX_Q = 99;

const validLine = (l: unknown): l is Line => {
  if (!l || typeof l !== "object") return false;
  const { id, q, drink } = l as Record<string, unknown>;
  return (
    typeof id === "string" &&
    !!ITEMS[id]?.price &&
    Number.isInteger(q) &&
    (q as number) > 0 &&
    (q as number) <= MAX_Q &&
    typeof drink === "string" &&
    (drink === "" || DRINKS.includes(drink))
  );
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [sheet, setSheet] = useState<string | null>(null);
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // the basket survives a reload for this viewer only; it is a convenience, so storage errors are ignored
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      // carry over a basket saved while the site lived at /izlog
      const raw = JSON.parse(localStorage.getItem(KEY) ?? localStorage.getItem(LEGACY_KEY) ?? "[]");
      if (Array.isArray(raw)) setLines(raw.filter(validLine));
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
      // only after the basket is safe under the new key
      localStorage.removeItem(LEGACY_KEY);
    } catch {}
  }, [lines, loaded]);

  const count = lines.reduce((a, l) => a + l.q, 0);
  const total = lines.reduce((a, l) => a + l.q * (ITEMS[l.id].price ?? 0), 0);

  const close = useCallback(() => {
    setSheet(null);
    setDrawer(null);
  }, []);

  useEffect(() => {
    const open = sheet !== null || drawer !== null;
    document.documentElement.classList.toggle("locked", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet, drawer, close]);

  const add = (id: string, q: number, drink: string) => {
    setLines((ls) => {
      const ex = ls.find((l) => l.id === id && l.drink === drink);
      return ex ? ls.map((l) => (l === ex ? { ...l, q: Math.min(MAX_Q, l.q + q) } : l)) : [...ls, { id, q, drink }];
    });
    setSheet(null);
    setToast("Added · " + ITEMS[id].name);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 1800);
  };

  const value = useMemo<Ctx>(
    () => ({ lines, count, total, openItem: (id) => setSheet(id), openCart: () => setDrawer("cart") }),
    [lines, count, total],
  );

  return (
    <CartCtx.Provider value={value}>
      {children}
      {sheet && <ItemSheet id={sheet} onClose={close} onAdd={add} />}
      {drawer === "cart" && (
        <CartDrawer
          lines={lines}
          total={total}
          setLines={setLines}
          onClose={close}
          onCheckout={() => setDrawer("checkout")}
        />
      )}
      {drawer === "checkout" && (
        <Checkout
          total={total}
          onClose={close}
          onDone={() => {
            setLines([]);
            setDrawer("done");
          }}
        />
      )}
      {drawer === "done" && <Done onClose={close} />}
      <div className="toast" role="status" aria-live="polite">
        {toast && <span>{toast}</span>}
      </div>
    </CartCtx.Provider>
  );
}

function Overlay({ label, side, onClose, children }: { label: string; side?: boolean; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // modal for real: the page behind goes inert, focus moves in, and returns to the opener on close
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    // .nw wraps the page (header, main, footer)
    const page = document.querySelector<HTMLElement>(".nw");
    page?.setAttribute("inert", "");
    ref.current?.focus();
    return () => {
      page?.removeAttribute("inert");
      // the opener only if it is still a real, visible control (Safari may not focus a tapped button, and the
      // phone menu or a resize can hide it); else the basket icon or the Order pill, whichever is showing
      const usable = (el: HTMLElement | null): el is HTMLElement => !!el && el !== document.body && document.contains(el) && el.offsetParent !== null && !el.closest("[inert]");
      const back = usable(opener) ? opener : [...document.querySelectorAll<HTMLElement>(".nh .bag, .nh .ord")].find(usable);
      back?.focus();
    };
  }, []);
  // keep Tab inside the dialog
  const trap = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !ref.current) return;
    const f = [...ref.current.querySelectorAll<HTMLElement>("button, a[href], input, select, textarea")].filter((el) => !el.hasAttribute("disabled"));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  return (
    <div className={"ovx" + (side ? " side" : "")} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sh" role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} ref={ref} onKeyDown={trap}>
        <div className="grab" aria-hidden="true" />
        <button className="x" onClick={onClose} aria-label="Close">
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

function ItemSheet({ id, onClose, onAdd }: { id: string; onClose: () => void; onAdd: (id: string, q: number, drink: string) => void }) {
  const i = ITEMS[id];
  const [q, setQ] = useState(1);
  const [drink, setDrink] = useState(DRINKS[0]);
  return (
    <Overlay label={i.name} onClose={onClose}>
      {i.img && (
        <div className="sh-img">
          <Image src={cut(i.img)} alt={i.name} fill sizes="(min-width: 900px) 520px, 100vw" />
        </div>
      )}
      <div className="bd">
        <h3>{i.name}</h3>
        {i.desc && <p className="d">{i.desc}</p>}
        {i.price ? (
          <>
            <div className="p">{eur(i.price)}</div>
            {i.drink && (
              <fieldset>
                <legend>Your drink (0.33 l)</legend>
                <div className="picks">
                  {DRINKS.map((d) => (
                    <label key={d}>
                      <input type="radio" name="drink" value={d} checked={drink === d} onChange={() => setDrink(d)} />
                      <span>{d}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            <div className="buy">
              <div className="qty">
                <button onClick={() => setQ(Math.max(1, q - 1))} aria-label="One less">
                  −
                </button>
                <b aria-live="polite">{q}</b>
                <button onClick={() => setQ(Math.min(MAX_Q, q + 1))} aria-label="One more">
                  +
                </button>
              </div>
              <button className="btn gold full" onClick={() => onAdd(i.id, q, i.drink ? drink : "")}>
                Add to order · {eur(i.price * q)}
              </button>
            </div>
          </>
        ) : (
          <p className="demo">The price comes with our full menu. Ask us in store or call {"091 613 3468"}.</p>
        )}
      </div>
    </Overlay>
  );
}

function CartDrawer({
  lines,
  total,
  setLines,
  onClose,
  onCheckout,
}: {
  lines: Line[];
  total: number;
  setLines: React.Dispatch<React.SetStateAction<Line[]>>;
  onClose: () => void;
  onCheckout: () => void;
}) {
  const bump = (k: number, d: number) =>
    setLines((ls) => ls.flatMap((l, j) => (j !== k ? [l] : l.q + d < 1 ? [] : [{ ...l, q: Math.min(MAX_Q, l.q + d) }])));
  return (
    <Overlay label="Your order" side onClose={onClose}>
      <div className="bd">
        <h3>Your order</h3>
        {lines.length ? (
          <>
            {lines.map((l, k) => {
              const i = ITEMS[l.id];
              return (
                <div className="line" key={l.id + l.drink}>
                  {i.img ? (
                    <span className="li">
                      <Image src={cut(i.img)} alt="" fill sizes="56px" />
                    </span>
                  ) : (
                    <span />
                  )}
                  <div>
                    <b>{i.name}</b>
                    {l.drink && <small>with {l.drink}</small>}
                    <small>{eur(i.price ?? 0)}</small>
                  </div>
                  <div className="qty">
                    <button onClick={() => bump(k, -1)} aria-label={`One less ${i.name}`}>
                      −
                    </button>
                    <b>{l.q}</b>
                    <button onClick={() => bump(k, 1)} aria-label={`One more ${i.name}`}>
                      +
                    </button>
                  </div>
                </div>
              );
            })}
            <div className="tot">
              <span>Subtotal</span>
              <span>{eur(total)}</span>
            </div>
            <div className="tot m">
              <span>Delivery fee</span>
              <span>set at launch</span>
            </div>
            <button className="btn gold full" onClick={onCheckout}>
              Checkout
            </button>
          </>
        ) : (
          <>
            <p className="d">Your order is empty.</p>
            <a className="btn gold full" href="/menu" onClick={onClose}>
              See the menu
            </a>
          </>
        )}
      </div>
    </Overlay>
  );
}

function Checkout({ total, onClose, onDone }: { total: number; onClose: () => void; onDone: () => void }) {
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").replace(/\D/g, "");
    const addr = String(f.get("addr") ?? "");
    if (!name) return setErr("Please add your name.");
    if (phone.length < 6) return setErr("Please add a phone number.");
    if (mode === "delivery" && !deliversTo(addr)) return setErr("Add your street, number and 20000. We deliver only within Dubrovnik 20000.");
    setErr("");
    onDone();
  };
  return (
    <Overlay label="Checkout" side onClose={onClose}>
      <form className="bd" onSubmit={submit} noValidate>
        <h3>Checkout</h3>
        <div className="tog" role="group" aria-label="Delivery or pick up">
          <button type="button" aria-pressed={mode === "delivery"} onClick={() => setMode("delivery")}>
            Delivery
          </button>
          <button type="button" aria-pressed={mode === "pickup"} onClick={() => setMode("pickup")}>
            Pick up
          </button>
        </div>
        {mode === "delivery" ? (
          <label>
            Address
            <input name="addr" autoComplete="street-address" placeholder="Street and number, 20000 Dubrovnik" />
          </label>
        ) : (
          <p className="d">Pick up at Brsalje 10, by the Pile Gate.</p>
        )}
        <label>
          Name
          <input name="name" autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" inputMode="tel" autoComplete="tel" />
        </label>
        <label>
          Note for the kitchen
          <textarea name="note" rows={2} />
        </label>
        <p className="payline">
          <span>Payment</span>
          <span>{mode === "delivery" ? "Cash on delivery" : "Pay when you pick up"}</span>
        </p>
        <div className="tot">
          <span>Total</span>
          <span>{eur(total)}</span>
        </div>
        <p className="err" aria-live="polite">
          {err}
        </p>
        <button className="btn gold full" type="submit">
          Place order
        </button>
        <p className="demo">Concept site. No order is sent. Online ordering opens with the real system.</p>
      </form>
    </Overlay>
  );
}

function Done({ onClose }: { onClose: () => void }) {
  return (
    <Overlay label="Order placed" onClose={onClose}>
      <div className="done">
        <img src="/brand/lalezar-emblem-bordo.svg" alt="" width={90} height={90} />
        <h3>Thank you</h3>
        <p className="d">In the real site, your order would now reach our kitchen.</p>
        <p className="demo">Concept site. Nothing was sent.</p>
        <button className="btn gold" onClick={onClose}>
          Back to the site
        </button>
      </div>
    </Overlay>
  );
}

export function ItemButton({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
  const { openItem } = useCart();
  return (
    <button type="button" className={className} onClick={() => openItem(id)}>
      {children}
    </button>
  );
}
