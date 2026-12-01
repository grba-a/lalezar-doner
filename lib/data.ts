// Real facts only. Prices: Glovo delivery menu as seen on 2026-12-01.
// Items with price null wait for the client's full menu; their names are descriptive placeholders.

// base = the price on 10.09.2026 (bazna cijena), shown next to prices from the client's own menu
export type Item = { id: string; name: string; desc?: string; price: number | null; img?: string; drink?: boolean; base?: number };
export type Category = { id: string; name: string; items: Item[] };

export const DRINKS = [
  "Coca-Cola",
  "Coca-Cola Zero",
  "Fanta",
  "Sprite",
  "Cappy Orange",
  "Cappy Apple",
  "Peach Iced Tea",
  "Bitter Lemon",
  "Natural Water",
  "Sparkling Water",
];

// Drink photos: Unsplash / Pexels licence (free, no attribution), cut out locally. Bitter Lemon has none yet.
// Juices and waters are generic glasses/bottles, not the brand.
const DRINK_IMG: Record<string, string | undefined> = {
  "Coca-Cola": "coca-cola",
  "Coca-Cola Zero": "coca-cola-zero",
  Fanta: "fanta",
  Sprite: "sprite",
  "Cappy Orange": "orange-juice",
  "Cappy Apple": "apple-juice",
  "Peach Iced Tea": "peach-tea",
  "Natural Water": "water",
  "Sparkling Water": "sparkling",
};

export const MENU: Category[] = [
  {
    id: "doner",
    name: "Döner",
    items: [
      { id: "dc1", name: "Beef döner combo", desc: "Beef döner wrap 180 g, classic fries, soft drink 0.33 l", price: 19.99, img: "wrap-beef", drink: true },
      { id: "dc2", name: "Chicken döner combo", desc: "Chicken döner wrap 180 g, classic fries, soft drink 0.33 l", price: 18.59, img: "wrap-chicken", drink: true },
      { id: "fal", name: "Falafel wrap", desc: "Falafel, salad and sauce in a warm wrap", price: null, img: "wrap-veg" },
    ],
  },
  {
    id: "bowls",
    name: "Bowls",
    items: [
      { id: "bb", name: "Beef bowl", desc: "Hummus, rice, fries, green salad, tomato, pickles, red cabbage, bell pepper", price: 17.5, img: "bowl-beef" },
      { id: "cb", name: "Chicken bowl", desc: "Hummus, rice, fries, green salad, tomato, pickles, red cabbage, bell pepper", price: 14.5, img: "bowl-chicken" },
      { id: "sb", name: "Shrimp bowl", desc: "Glazed shrimp over salad and pickles", price: null, img: "shrimp-bowl" },
    ],
  },
  {
    id: "chicken",
    name: "Chicken",
    items: [
      { id: "bk", name: "Chicken bucket", desc: "Crispy fried chicken pieces in the striped bucket", price: null, img: "bucket" },
      { id: "cp", name: "Crispy chicken plate", desc: "Fried chicken, fries, brioche bun and gravy", price: null, img: "chicken-plate" },
      { id: "gw", name: "Glazed wings", desc: "Sticky glazed wings with sesame", price: null, img: "wings" },
      { id: "bi", name: "Chicken bites", desc: "Crumbed chicken bites with house sauce", price: null, img: "chicken-bites" },
    ],
  },
  {
    id: "burgers",
    name: "Burgers",
    items: [
      { id: "bu1", name: "Beef burger", desc: "Beef patty, cheese, salad, sesame bun", price: null, img: "burger" },
      { id: "bu2", name: "Crispy chicken burger", desc: "Crispy chicken, salad, sauce, sesame bun", price: null, img: "burger-chicken" },
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    items: [
      { id: "pz1", name: "Tomato and mozzarella pizza", desc: "Olives and basil", price: null, img: "pizza" },
      { id: "pz2", name: "Grilled vegetable pizza", desc: "Aubergine, courgette, peppers", price: null, img: "pizza-veg" },
    ],
  },
  {
    id: "sides",
    name: "Sides",
    items: [
      { id: "f1", name: "Classic fries", price: null, img: "fries-classic" },
      { id: "f2", name: "Loaded fries", desc: "Fries with sauce and cheese", price: null, img: "fries-loaded" },
      { id: "f3", name: "Sweet potato fries", price: null, img: "fries-sweet" },
    ],
  },
  {
    id: "sharing",
    name: "Sharing",
    items: [{ id: "box", name: "Sharing box", desc: "Döner wraps, crispy chicken, wings, burgers and fries in one golden box", price: null, img: "box" }],
  },
  {
    id: "drinks",
    name: "Drinks",
    items: [
      { id: "ay", name: "Homemade ayran", price: 3.9, img: "ayran" },
      { id: "mo", name: "Monster", price: 5.5, img: "monster" },
      ...DRINKS.map((d, i) => ({ id: "d" + i, name: d, desc: "0.33 l", price: 4.1, img: DRINK_IMG[d] })),
    ],
  },
];

// The client's own menu, copied exactly from their Instagram „NOVI MENI“ slides (posted 2026-11-23, grey prices dated 10.09.2026).
// Used by the /new concept only; the live /menu still shows the Glovo prices above.
const WRAP_DESC = "red cabbage pickles, cucumber pickles, tomato, green salad, red onion, spicy mayo and garlic mayo sauce";
const BOWL_DESC = "Steamed rice, red cabbage, tomato, cucumber pickles, red bell pepper, ";
export const IG_MENU: Category[] = [
  {
    id: "ig-doner",
    name: "Doner kebab",
    items: [
      { id: "ig-bdw", name: "Beef doner wrap (180 g)", desc: "Beef kebab, " + WRAP_DESC, price: 14.5, base: 14.99, img: "wrap-beef" },
      { id: "ig-cdw", name: "Chicken doner wrap (180 g)", desc: "Chicken kebab, " + WRAP_DESC, price: 11.5, base: 11.99, img: "wrap-chicken" },
      { id: "ig-bds", name: "Beef doner sandwich (180 g)", desc: "Beef kebab, " + WRAP_DESC, price: 14.5, base: 14.99 },
      { id: "ig-cds", name: "Chicken doner sandwich (180 g)", desc: "Chicken kebab, " + WRAP_DESC, price: 11.5, base: 11.99 },
    ],
  },
  {
    id: "ig-plates",
    name: "Doner plates",
    items: [
      { id: "ig-bdp", name: "Beef doner plate", desc: "Mix salad, lavash bread, french fries, beef panko, beef doner meat 180 g", price: 21, base: 22.99, img: "doner-plate" },
      { id: "ig-cdp", name: "Chicken doner plate", desc: "Mix salad, lavash bread, french fries, chicken panko, chicken doner meat 180 g", price: 18, base: 17.99 },
    ],
  },
  {
    id: "ig-bowls",
    name: "Rice bowls",
    items: [
      { id: "ig-cb", name: "Chicken bowl", desc: BOWL_DESC + "chicken katsu, teriyaki sauce", price: 15, base: 14.5, img: "bowl-chicken" },
      { id: "ig-bb", name: "Beef bowl", desc: BOWL_DESC + "grilled Angus beef, teriyaki sauce", price: 21, base: 21, img: "bowl-beef" },
      { id: "ig-sb", name: "Shrimp bowl", desc: BOWL_DESC + "shrimp, teriyaki sauce", price: 18, base: 18, img: "shrimp-bowl" },
      { id: "ig-slb", name: "Salmon bowl", desc: BOWL_DESC + "fresh grilled salmon, teriyaki sauce", price: 17.5, base: 17.5, img: "salmon-bowl" },
    ],
  },
  {
    id: "ig-bucket",
    name: "Lalezar chicken bucket",
    items: [
      { id: "ig-bk3", name: "Chicken bucket 3 pcs", price: 26, base: 26, img: "bucket" },
      { id: "ig-bk5", name: "Chicken bucket 5 pcs", price: 43, base: 43, img: "bucket" },
      { id: "ig-bk8", name: "Chicken bucket 8 pcs", price: 69, base: 69, img: "bucket" },
      { id: "ig-bk10", name: "Chicken bucket 10 pcs", price: 86, base: 86, img: "bucket" },
    ],
  },
];
export const BASE_DATE = "10.09.2026.";

export const ITEMS: Record<string, Item> = Object.fromEntries([...MENU, ...IG_MENU].flatMap((c) => c.items.map((i) => [i.id, i])));
export const SIGNATURE = ["dc1", "dc2", "bb", "cb"].map((id) => ITEMS[id]);

export const eur = (n: number) => n.toFixed(2).replace(".", ",") + " €";

export const HOURS: [string, string][] = [
  ["Monday", "08–22"],
  ["Tuesday", "Closed"],
  ["Wednesday", "08–22"],
  ["Thursday", "08–22"],
  ["Friday", "08–23"],
  ["Saturday", "08–23"],
  ["Sunday", "08–22"],
];

export const PHONE = "091 613 3468";
export const PHONE_HREF = "tel:+385916133468";
export const EMAIL = "lalezardubrovnik@gmail.com";
export const MAPS = "https://www.google.com/maps/search/?api=1&query=Lalezar+Doner+Brsalje+10+Dubrovnik";
// keyless embed; loaded only after the visitor clicks "Show map"
export const MAPS_EMBED = "https://maps.google.com/maps?q=Lalezar%20Doner%2C%20Brsalje%2010%2C%2020000%20Dubrovnik&z=17&output=embed";

// every dish photo has a background-free cut-out in /public/cutouts
export const cut = (img: string) => `/cutouts/${img}.webp`;
// photos shot so tight that the cut-out has straight edges: shown inside a circle instead
export const ROUND = new Set(["pizza", "bucket"]);

// Delivery only within Dubrovnik 20000: the address needs a street with a number and the postcode 20000, and no other postcode.
export const deliversTo = (addr: string) => {
  const codes = addr.match(/\b\d{5}\b/g) ?? [];
  if (!codes.length || codes.some((c) => c !== "20000")) return false;
  const rest = addr.replace(/\b20000\b/g, " ");
  return /\p{L}{3,}/u.test(rest) && /\b\d{1,4}[a-z]?\b/i.test(rest);
};
