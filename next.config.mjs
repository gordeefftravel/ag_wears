// Статический экспорт: подходит и для Cloudflare Pages, и для GitHub Pages.
// NEXT_PUBLIC_BASE_PATH нужен только для GitHub Pages "проектного" сайта (https://user.github.io/repo) — например "/ag_wears".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};
