# Lalezar Doner — concept site

Concept site for Lalezar Doner (Brsalje 10, Dubrovnik), built by Digital Lab to show the client.
Direction: their Instagram brand — orange, Noot, stickers, every dish on an orange disc.

Pages: home, menu (16 categories, 65 dishes, each with the 10.09.2026 price), contact.
No cart: online orders will go through the client's DISH Order page. Set `ORDER_URL` in
`lib/data.ts` once the link exists and the "Order now" buttons appear.
The site is `noindex` until the client approves.

```bash
npm install
npm run dev        # http://localhost:4800
npm test           # Playwright, WebKit at 1440 / 360 / 390 / 430
```

Next.js 16, React 19, plain CSS (mobile first). Photos and logo belong to Lalezar Doner.
