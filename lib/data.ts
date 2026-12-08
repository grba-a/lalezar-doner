// Real facts only. Menu and prices: the client's own Instagram menu (2026-11-23).

// base = the price on 10.09.2026 (bazna cijena), shown next to prices from the client's own menu
export type Item = { id: string; name: string; desc?: string; price: number | null; img?: string; ph?: boolean; drink?: boolean; base?: number };
export type Category = { id: string; name: string; items: Item[] };

// The client's own menu, copied exactly from their Instagram highlight „Novi meni“ (9 slides, read 2026-12-02;
// slides kept in ~/Projects/lalezar-doner-web/design/instagram-2026-12-02/novi-meni). base = the grey 10.09.2026 price.
// Order and names as on their slides.
const WRAP_DESC = "red cabbage pickles, cucumber pickles, tomato, green salad, red onion, spicy mayo and garlic mayo sauce";
const BOWL_DESC = "Steamed rice, red cabbage, tomato, cucumber pickles, red bell pepper, ";
const CAESAR = "Iceberg lettuce, Caesar sauce, parmesan cheese, cherry tomatoes, boiled egg, ";
const FRIED = "+ french fries + bread";
const same = (id: string, name: string, price: number, desc?: string, img?: string): Item => ({ id, name, desc, price, base: price, img });
// Categories as on their slides; MENU below puts the mains first (Petar 2026-12-02)
const SLIDES: Category[] = [
  {
    id: "fries",
    name: "French fries",
    items: [
      same("fr-classic", "French fries classic", 3.99, undefined, "fries-classic"),
      same("fr-cheese", "French fries cheese", 5.1, undefined, "fries-loaded"),
      same("fr-spicy", "French fries spicy", 5.1),
      same("fr-sweet", "Sweet potato fries", 5.99, undefined, "fries-sweet"),
    ],
  },
  {
    id: "salads",
    name: "Salads",
    items: [
      same("sa-cc", "Caesar salad with chicken", 12.5, CAESAR + "chicken kebab"),
      same("sa-cb", "Caesar salad with beef", 13.5, CAESAR + "beef kebab"),
      same("sa-gr", "Greek salad", 12.5, "Tomatoes, green bell pepper, red bell pepper, cucumber, red onion, mixed green salad, feta cheese, olives, Greek dressing"),
      same("sa-sl", "Slaw salad", 10.5, "Coleslaw, carrots, red cabbage, parsley, cherry tomatoes, dressing"),
      same("sa-mg", "Mango salad", 11.5, "Diced mango, lettuce, sweet corn, cashew nuts, parsley, carrots, sesame mayo sauce"),
    ],
  },
  {
    id: "falafel",
    name: "Falafel",
    items: [same("fa-1", "Sandwich or falafel wrap", 7.9, "Red cabbage pickles, cucumber pickles, bell pepper, tomato, green salad, red onion, spicy mayo and garlic mayo sauce", "wrap-veg")],
  },
  {
    id: "sides",
    name: "Side dishes",
    items: [
      same("sd-bp", "Beef panko", 9.5, "200 g ground beef, 100 g classic fries, dynamite mayo sauce"),
      same("sd-cp", "Chicken panko", 8, "200 g ground chicken, 100 g classic fries, yum yum mayo sauce"),
      { id: "sd-cs", name: "Chicken strips", desc: "Chicken breast, dynamite mayo sauce", price: 7.5, base: 5.5 },
      same("sd-cw", "Chicken wings", 11.5, "300 g chicken wings, spicy caramelised teriyaki sauce, white sesame seeds", "wings"),
      same("sd-chp", "Cheese panko", 6.5, "Breaded melted cheddar cheese, yum yum mayo sauce"),
      same("sd-ccf", "Crispy chicken fillet", 13.5, "300 g chicken breast, 200 g classic fries, yum yum mayo sauce"),
    ],
  },
  {
    id: "burgers",
    name: "Burgers",
    items: [
      { id: "bu-cs", name: "Classic smash burger", desc: "Double beef patty, lettuce, tomato, cucumber pickles, red onion, yum yum sauce", price: 15.5, base: 16.5 },
      { id: "bu-ch", name: "Cheese smash burger", desc: "Double beef patty, double cheddar cheese, lettuce, tomato, cucumber pickles, red onion, yum yum sauce", price: 16.5, base: 17.5 },
      same("bu-vg", "Veggie burger", 14, "Hash brown, lettuce, tomato, cucumber pickles, red onion, grilled mushrooms, yum yum mayo sauce"),
      same("bu-ck", "Chicken burger", 14.5, "Crispy chicken fillet, tomato, lettuce, red onion, cheddar cheese, spicy mayo and yum yum mayo sauce", "burger-chicken"),
      same("bu-lr", "Lale Rock burger", 17.5, "Triple beef patty, lettuce, tomato, jalapeño pickles, cucumber pickles, double cheddar cheese, red onion, spicy mayo and yum yum mayo sauce"),
    ],
  },
  {
    id: "ig-bowls",
    name: "Rice bowls",
    items: [
      { id: "ig-cb", name: "Chicken bowl", desc: BOWL_DESC + "chicken katsu, teriyaki sauce", price: 15, base: 14.5, img: "bowl-chicken" },
      same("ig-bb", "Beef bowl", 21, BOWL_DESC + "grilled Angus beef, teriyaki sauce", "bowl-beef"),
      same("ig-sb", "Shrimp bowl", 18, BOWL_DESC + "shrimp, teriyaki sauce", "shrimp-bowl"),
      same("ig-slb", "Salmon bowl", 17.5, BOWL_DESC + "fresh grilled salmon, teriyaki sauce", "salmon-bowl"),
    ],
  },
  {
    id: "ig-doner",
    name: "Doner kebab",
    items: [
      { id: "ig-bdw", name: "Beef doner wrap (180 g)", desc: "Beef kebab, " + WRAP_DESC, price: 14.5, base: 14.99, img: "wrap-beef" },
      { id: "ig-bds", name: "Beef doner sandwich (180 g)", desc: "Beef kebab, " + WRAP_DESC, price: 14.5, base: 14.99 },
      { id: "ig-cdw", name: "Chicken doner wrap (180 g)", desc: "Chicken kebab, " + WRAP_DESC, price: 11.5, base: 11.99, img: "wrap-chicken" },
      { id: "ig-cds", name: "Chicken doner sandwich (180 g)", desc: "Chicken kebab, " + WRAP_DESC, price: 11.5, base: 11.99 },
    ],
  },
  {
    id: "pizzas",
    name: "Pizzas",
    items: [
      { id: "pz-mar", name: "Margherita", desc: "Tomato sauce, mozzarella cheese, olives", price: 13, base: 14, img: "pizza" },
      { id: "pz-fun", name: "Funghi", desc: "Tomato sauce, mozzarella cheese, mushrooms, olives", price: 14, base: 15 },
      { id: "pz-4f", name: "Quattro formaggi", desc: "Tomato sauce, mozzarella cheese, gorgonzola, Grana Padano and Edam cheese", price: 17, base: 18 },
      { id: "pz-dal", name: "Dalmatia", desc: "Tomato sauce, mozzarella cheese, fresh tomato, capers, Adriatic salted anchovies, garlic, parsley, extra virgin olive oil", price: 17.5, base: 18.5 },
      same("pz-ton", "Al tonno", 17, "Tomato sauce, mozzarella cheese, tuna, capers, red onion, oregano, extra virgin olive oil"),
      { id: "pz-ver", name: "Verdure", desc: "Tomato sauce, mozzarella cheese, grilled mushrooms, eggplant, zucchini, bell pepper", price: 15, base: 16, img: "pizza-veg" },
      { id: "pz-bre", name: "Bresaola", desc: "Bresaola, rocket, sun-dried tomato, Grana Padano, olive oil, balsamic vinegar", price: 19.5, base: 21 },
      { id: "pz-ruc", name: "Rucola", desc: "Mozzarella cheese, Genovese pesto, rocket, oregano", price: 17, base: 18 },
    ],
  },
  {
    id: "fried",
    name: "Lalezar fried chicken",
    items: [
      same("fc-br", "Chicken breast " + FRIED, 15.5, undefined, "chicken-plate"),
      same("fc-th", "Chicken thigh " + FRIED, 15.5),
      same("fc-wi", "Chicken wings " + FRIED, 15.5),
      same("fc-le", "Chicken leg " + FRIED, 15.5),
    ],
  },
  {
    id: "ig-bucket",
    name: "Lalezar chicken bucket",
    items: [
      same("ig-bk3", "Chicken bucket 3 pcs", 26, undefined, "bucket"),
      same("ig-bk5", "Chicken bucket 5 pcs", 43, undefined, "bucket"),
      same("ig-bk8", "Chicken bucket 8 pcs", 69, undefined, "bucket"),
      same("ig-bk10", "Chicken bucket 10 pcs", 86, undefined, "bucket"),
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
    id: "combos",
    name: "Lale combo meals",
    items: [
      same("cm-s1", "S1", 40, "Classic Smash Burger, 5 pcs chicken wings, cheese french fries, 1 fried chicken, 5 pcs cheese panko"),
      same("cm-s2", "S2", 41.5, "Veggie Burger, french fries, chicken fillet, 5 pcs chicken panko, 1 fried chicken"),
      same("cm-s3", "S3", 39, "Lale Rock Burger, sweet potato fries, 5 pcs chicken strips, 1 fried chicken, 5 pcs beef panko"),
    ],
  },
  {
    id: "appetizer",
    name: "Lale combo appetizer",
    items: [same("ca-1", "Lale combo appetizer", 37.5, "Chicken fillet, french fries, chicken wings, cheese panko, beef panko, sweet potato fries")],
  },
  {
    id: "party",
    name: "Lale party box",
    items: [
      same(
        "pb-1",
        "Lale party box",
        132,
        "Beef Doner Wrap 150 g, Chicken Doner Wrap 150 g, Pizza, 5 pcs fried chicken, 10 pcs chicken wings, chicken fillet 200 g, potato fries 250 g, Classic Burger and Veggie Burger",
        "box"
      ),
    ],
  },
  {
    id: "extras",
    name: "Add-ons & extras",
    items: [
      same("ex-gravy", "Gravy sauce 50 ml", 1),
      same("ex-spicy", "Spicy mayo sauce 50 ml", 0.5),
      same("ex-dyn", "Dynamite mayo sauce 50 ml", 0.5),
      same("ex-garlic", "Garlic mayo sauce 50 ml", 0.5),
      same("ex-cheese", "Cheese mayo sauce 50 ml", 0.5),
      same("ex-yum", "Yum yum mayo sauce 50 ml", 0.5),
      same("ex-buns", "Buns bread", 0.5),
      same("ex-sbread", "Sandwich bread", 1),
      same("ex-beef", "Beef kebab meat 75 g", 3.5),
      same("ex-chick", "Chicken kebab meat 75 g", 2.5),
      same("ex-rice", "Steamed rice 300 g", 3),
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      same("de-pc", "Passion čokolada", 8, "Rich chocolate dessert with exotic passion fruit notes"),
      same("de-vc", "Sweet vanilla cream", 7.5, "Creamy vanilla dessert"),
    ],
  },
];
// The client's own studio photos (Lalezar, 2026-12-07; originals in ~/Desktop/lalezar-slike-1), not cut out:
// squared around the dish in /public/menu/<id>.webp and shown round inside the orange scalloped disc.
// Dishes with an `img` show the uncut original of that old cut-out, /public/menu/<img>.webp (Petar 2026-12-08: all photos whole)
const PHOTOS = new Set(["sd-bp", "ex-beef", "ex-buns", "sa-cb", "sa-cc", "sd-chp", "bu-ch", "sd-cp", "ig-cdp", "ex-chick", "fc-le", "sd-cs", "fc-th", "fc-wi", "bu-cs", "cm-s1", "cm-s2", "cm-s3", "ex-dyn", "fr-spicy", "ex-garlic", "ex-gravy", "sa-gr", "ca-1", "sa-mg", "de-pc", "pz-ton", "pz-bre", "pz-dal", "pz-fun", "pz-4f", "pz-ruc", "ex-sbread", "sa-sl", "ex-spicy", "ex-rice", "de-vc"]);
for (const c of SLIDES) for (const i of c.items) if (PHOTOS.has(i.id)) i.ph = true;
const ORDER = ["ig-bowls", "ig-doner", "ig-plates", "burgers", "ig-bucket", "fried", "pizzas", "falafel", "combos", "party", "appetizer", "salads", "fries", "sides", "extras", "desserts"];
export const MENU: Category[] = ORDER.map((id) => SLIDES.find((c) => c.id === id)!);
export const CAT = Object.fromEntries(MENU.map((c) => [c.id, c])) as Record<string, Category>;

export const BASE_DATE = "10.09.2026.";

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

// Online ordering will be the client's DISH Order page (Petar, 2026-12-02): the site only shows the menu.
// Put the DISH link here once the client has it, and the "Order now" buttons appear and point to it.
export const ORDER_URL: string | null = null;

export const PHONE = "091 613 3468";
export const PHONE_HREF = "tel:+385916133468";
export const EMAIL = "lalezardubrovnik@gmail.com";
export const MAPS = "https://www.google.com/maps/search/?api=1&query=Lalezar+Doner+Brsalje+10+Dubrovnik";

// every dish photo has a background-free cut-out in /public/cutouts
export const cut = (img: string) => `/cutouts/${img}.webp`;
export const photo = (id: string) => `/menu/${id}.webp`;

// Delivery only within Dubrovnik 20000: the address needs a street with a number and the postcode 20000, and no other postcode.
export const deliversTo = (addr: string) => {
  const codes = addr.match(/\b\d{5}\b/g) ?? [];
  if (!codes.length || codes.some((c) => c !== "20000")) return false;
  const rest = addr.replace(/\b20000\b/g, " ");
  return /\p{L}{3,}/u.test(rest) && /\b\d{1,4}[a-z]?\b/i.test(rest);
};

// Keep a number and its unit on one line ("75 g", "50 ml", "3 pcs")
export const nb = (s: string) => s.replace(/(\d) (g|ml|pcs)\b/gi, "$1\u00a0$2");
