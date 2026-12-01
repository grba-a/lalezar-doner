import type { Metadata } from "next";
import { Row, Tile } from "@/components/Parts";
import { MENU } from "@/lib/data";

export const metadata: Metadata = { title: "Menu", description: "Döner combos, bowls, crispy chicken, burgers, pizza and drinks at Lalezar Doner, Pile, Dubrovnik." };

export default async function Menu({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  const tiles = v === "izlog";
  return (
    <div className={tiles ? "menu-bg" : undefined}>
      <div className="mh in">
        <h1>Menu</h1>
        <p className="lede">Tap a dish to add it to your order.</p>
      </div>
      <nav className="chips" aria-label="Menu categories">
        {MENU.map((c) => (
          <a key={c.id} href={`#c-${c.id}`}>
            {c.name}
          </a>
        ))}
      </nav>
      {MENU.map((c) => (
        <section key={c.id} id={`c-${c.id}`} className="mcat in" aria-labelledby={`h-${c.id}`}>
          <h2 id={`h-${c.id}`}>{c.name}</h2>
          {tiles ? (
            <div className="tiles">
              {c.items.map((i) => (
                <Tile key={i.id} item={i} />
              ))}
            </div>
          ) : (
            <div className="grid2">
              {c.items.map((i) => (
                <Row key={i.id} item={i} />
              ))}
            </div>
          )}
        </section>
      ))}
      <p className="note in">Prices are from our current delivery menu. Items marked “Price soon” come with the full menu.</p>
    </div>
  );
}
