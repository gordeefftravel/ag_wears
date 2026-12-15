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

## GitHub Pages
Сайт собирается автоматически (`.github/workflows/pages.yml`). В репозитории: Settings → Pages → Source: GitHub Actions. Домен в `public/CNAME`.
Заказы отправляет форма в функцию Yandex Cloud (адрес в `lib/config.ts`, код в архиве `ag-wears-function`); запасной вариант — Telegram-бот (`ag-wears-bot`).
