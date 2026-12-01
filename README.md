# Lalezar Doner — concept site

Two design directions for Lalezar Doner (Brsalje 10, Dubrovnik), built by Digital Lab to show the client:

- `/razanj` — Ražanj: cinematic, gold on black, the spit first
- `/izlog` — Izlog: neon sign, colour blocks, menu as tiles

Each has a home page, a menu with a demo cart and checkout (nothing is sent), and a contact page.
Prices are only those on the current delivery menu; other items show "Price soon".
The site is `noindex` until the client approves.

```bash
npm install
npm run dev        # http://localhost:4800
npm test           # Playwright, WebKit at 1440 / 360 / 390 / 430
```

Next.js 16, React 19, plain CSS (mobile first). Photos and logo belong to Lalezar Doner.
