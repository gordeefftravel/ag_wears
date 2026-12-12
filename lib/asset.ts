// Добавляет basePath к путям из /public (нужно для GitHub Pages в подпапке репозитория).
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => (/^(https?:)?\/\//.test(p) ? p : BASE + p);
