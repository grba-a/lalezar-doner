import type { Metadata } from "next";
import { MenuChips } from "@/components/Chrome";
import { Card, PageHero } from "@/components/Parts";
import { MENU } from "@/lib/data";

export const metadata: Metadata = { title: "Menu", description: "Döner combos, bowls, crispy chicken, burgers, pizza and drinks at Lalezar Doner, Pile, Dubrovnik." };

export default function Menu() {
  return (
    <>
      <PageHero title="Menu" lede="Tap a dish to add it to your order." img="bowl-beef" />
      <MenuChips cats={MENU.map(({ id, name }) => ({ id, name }))} />
      {MENU.map((c) => (
        <section key={c.id} id={`c-${c.id}`} className="mcat in" aria-labelledby={`h-${c.id}`}>
          <h2 id={`h-${c.id}`}>{c.name}</h2>
          <div className="cards">
            {c.items.map((i) => (
              <Card key={i.id} item={i} />
            ))}
          </div>
        </section>
      ))}
      <p className="note in">Prices are from our current delivery menu. Items marked “Price soon” come with the full menu.</p>
    </>
  );
}
