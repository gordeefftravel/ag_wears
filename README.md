# AG / WEARS

```
npm install
npm run dev     # http://localhost:3000
npm run build   # статический сайт в папке out/
```

- Товары: `data/products.ts` (фото кладите в `public/products/`). Коллекции: `data/collections.ts`.
- Доставка/оплата: `lib/providers.ts`. Приём заказов: `functions/api/order.js` (Cloudflare → Telegram).

## Cloudflare Pages
Workers & Pages → Create → **Pages** → Connect to Git → выберите репозиторий.
- Framework preset: None (или Next.js static export)
- Build command: `npm run build`
- Build output directory: `out`
- Variable: `NODE_VERSION=20`
- Secrets: `BOT_TOKEN`, `CHAT_ID` (для заказов в Telegram), `NEXT_PUBLIC_SITE_URL` (адрес сайта, для sitemap/SEO)

Важно: создавать именно **Pages**, а не Worker — иначе нужен `wrangler deploy` и папка `out` не подхватится.

## GitHub Pages
1. Settings → Pages → Source: **GitHub Actions**.
2. Пуш в `main` запускает `.github/workflows/deploy.yml` — сайт будет на `https://<user>.github.io/<repo>/`.
3. Заказы: на GitHub Pages нет серверной части. Задайте переменную репозитория
   Settings → Secrets and variables → Actions → **Variables** → `ORDER_URL` = `https://<ваш-сайт>.pages.dev/api/order`
   (функция из `functions/api/order.js` на Cloudflare принимает запросы с других доменов).
   Без этого форма заказа покажет ошибку, а не «Спасибо».
