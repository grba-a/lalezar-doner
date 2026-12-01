"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "./Cart";

// The /new concept: Lalezar's Instagram brand (orange, Noot, stickers, black menu board), approved by Petar 2026-12-01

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
  ["/new", "Home"],
  ["/new#menu", "Menu"],
  ["/new#find", "Contact"],
];

export function NewHeader() {
  const { count, openCart } = useCart();
  return (
    <header className="nh">
      <Link className="pill" href="/new" aria-label="Lalezar, home">
        LALEZAR
      </Link>
      <nav aria-label="Main">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} aria-current={href === "/new" ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      {count > 0 ? (
        <button type="button" className="ord" onClick={openCart}>
          Cart · {count}
        </button>
      ) : (
        <Link className="ord" href="/new#menu">
          Order
        </Link>
      )}
    </header>
  );
}
