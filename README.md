# AG / WEARS
```
npm install
npm run dev     # http://localhost:3000
npm run build
```
- Add products: `data/products.ts` (fill `images` with `/products/xxx.jpg` from `public/products/`).
- Add collections: `data/collections.ts`.
- Delivery/payment providers: `lib/providers.ts`; order handling: `app/api/order/route.ts`.
- Set `NEXT_PUBLIC_SITE_URL` for SEO/sitemap.

## Cloudflare Pages
- Build command: `npm run build` · Output directory: `out` · env: `NODE_VERSION=20`
- Secrets (Settings → Variables and Secrets): `BOT_TOKEN`, `CHAT_ID` (orders go to Telegram via `functions/api/order.js`), `NEXT_PUBLIC_SITE_URL`
