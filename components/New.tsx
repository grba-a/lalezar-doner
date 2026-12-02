"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { OpenNow } from "./Chrome";
import { MAPS, PHONE, PHONE_HREF } from "@/lib/data";
import { useCart } from "./Cart";

// The site: Lalezar's Instagram brand (orange, Noot, stickers, black menu board), approved by Petar 2026-12-01;
// replaced the first design at the root on 2026-12-02

// Wavy orange shape behind a section, redrawn at its real size so the waves keep their length on any screen
// (Breakdance: an SVG shape as the section background)
export function Wavy({ amp = 16 }: { amp?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    const box = svg?.parentElement;
    if (!svg || !box) return;
    const draw = () => {
      const W = box.clientWidth;
      const H = box.clientHeight;
      if (!W || !H) return;
      const a = amp * Math.min(1, W / 500 + 0.4);
      const len = Math.max(70, W / 9);
      const pts: string[] = [];
      const side = (x0: number, y0: number, x1: number, y1: number) => {
        const L = Math.hypot(x1 - x0, y1 - y0);
        const n = Math.max(2, Math.round(L / len));
        const nx = (y1 - y0) / L;
        const ny = -(x1 - x0) / L;
        const steps = n * 12;
        for (let i = 0; i < steps; i++) {
          const t = i / steps;
          const o = a * Math.sin(t * n * Math.PI * 2);
          pts.push(`${(x0 + (x1 - x0) * t + nx * o).toFixed(1)} ${(y0 + (y1 - y0) * t + ny * o).toFixed(1)}`);
        }
      };
      const m = a + 2;
      side(m, m, W - m, m);
      side(W - m, m, W - m, H - m);
      side(W - m, H - m, m, H - m);
      side(m, H - m, m, m);
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.querySelector("path")?.setAttribute("d", "M" + pts.join("L") + "Z");
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(box);
    return () => ro.disconnect();
  }, [amp]);
  return (
    <svg ref={ref} className="wavy" aria-hidden="true" preserveAspectRatio="none">
      <path />
    </svg>
  );
}

const LINKS: [string, string][] = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/contact", "Contact"],
];

export function NewHeader() {
  const { count, openCart } = useCart();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Phone menu open: the page behind is inert and does not scroll, focus goes in, Esc or a wide screen closes it
  useEffect(() => {
    if (!open) return;
    const behind = [document.getElementById("main"), document.querySelector(".nft"), document.querySelector(".nw > .skip")];
    behind.forEach((el) => el?.setAttribute("inert", ""));
    const root = document.documentElement;
    const was = root.style.overflow;
    root.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const close = () => {
      setOpen(false);
      burger.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const wide = matchMedia("(min-width: 900px)");
    const onWide = () => wide.matches && setOpen(false);
    addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      behind.forEach((el) => el?.removeAttribute("inert"));
      root.style.overflow = was;
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={"nh" + (open ? " open" : "")}>
      <Link className="pill" href="/" aria-label="Lalezar, home" onClick={() => setOpen(false)}>
        LALEZAR
      </Link>

      {/* desktop: three links in the middle and the Order / Cart pill */}
      <nav className="dnav" aria-label="Main">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      {count > 0 ? (
        <button type="button" className="ord" onClick={openCart}>
          Cart · {count}
        </button>
      ) : (
        <Link className="ord" href="/menu">
          Order
        </Link>
      )}

      {/* phone: basket icon with the count, then the burger */}
      <button
        type="button"
        className="bag"
        onClick={() => {
          setOpen(false);
          openCart();
        }}
        aria-label={count ? `Your order, ${count} ${count === 1 ? "item" : "items"}` : "Your order, empty"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 8.5h15l-1.3 10.6a2 2 0 0 1-2 1.9H7.8a2 2 0 0 1-2-1.9z" />
          <path d="M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5" />
        </svg>
        {count > 0 && <span className="cnt">{count}</span>}
      </button>
      <button ref={burger} type="button" className="burger" aria-expanded={open} aria-controls="mnav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </button>

      <div id="mnav" className="mnav" ref={panel} inert={!open}>
        <nav aria-label="Main">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={href === path ? "page" : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="b f" href="/menu" onClick={() => setOpen(false)}>
          Order now
        </Link>
        <div className="mi">
          <p>Brsalje 10, by the Pile Gate</p>
          <OpenNow />
          <p>
            <a href={PHONE_HREF}>{PHONE}</a>
            {" · "}
            <a href="https://www.instagram.com/lalezar_dubrovnik_/" rel="noopener">
              Instagram
            </a>
          </p>
        </div>
      </div>
    </header>
  );
}

// Shared by the home page and the 404
export function NewFooter() {
  return (
    <footer className="nft">
      <div className="cta">
        <p>Hungry?</p>
        <Link className="b o" href="/menu">
          Order now
        </Link>
      </div>
      <div className="cols">
        <div>
          <Link className="pill" href="/" aria-label="Lalezar, home">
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
      <p className="copy">© 2026 Lalezar</p>
    </footer>
  );
}
