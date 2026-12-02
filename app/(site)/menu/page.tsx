import type { Metadata } from "next";
import { Dish } from "@/components/Dish";
import { MENU } from "@/lib/data";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Lalezar menu with prices: fries, salads, burgers, rice bowls, pizzas, fried chicken, combos and desserts.",
};

// The home page's menu board, every category: the dish on an orange disc (photo, or its name), price, the 10.09.2026 price.
// Breakdance: one section per category with a Loop grid, a sticky row of anchor links.
export default function MenuPage() {
  return (
    <>
      <section className="mtop">
        <h1>Menu</h1>
        <p>Tap a dish to add it to your order. Delivery in 20000 Dubrovnik or pick up at Brsalje 10.</p>
      </section>

      <nav className="mchips" aria-label="Menu categories">
        {MENU.map((c) => (
          <a key={c.id} href={"#" + c.id}>
            {c.name}
          </a>
        ))}
      </nav>

      <div className="board mboard">
        {MENU.map((c) => (
          <section key={c.id} id={c.id} className="cat mcat" aria-labelledby={c.id + "-h"}>
            <h2 id={c.id + "-h"}>{c.name}</h2>
            <div className="grid">
              {c.items.map((i) => (
                <Dish key={i.id} item={i} desc />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
