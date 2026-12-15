import { CartItem } from "./cart";
import { getProduct } from "@/data/products";
import { deliveryProviders, paymentProviders } from "./providers";
import { BOT_USERNAME } from "./config";
// Код заказа для ссылки на бота: "<доставка><оплата>-<id>s<размер>q<кол-во>-..." (Telegram разрешает до 64 символов).
export function orderLink(items: CartItem[], delivery: string, payment: string) {
  const d = Math.max(0, deliveryProviders.findIndex((x) => x.id === delivery));
  const p = Math.max(0, paymentProviders.findIndex((x) => x.id === payment));
  const parts = items.map((i) => { const pr = getProduct(i.slug)!; return `${pr.id}s${Math.max(0, pr.sizes.indexOf(i.size))}q${i.qty}`; });
  return `https://t.me/${BOT_USERNAME}?start=${d}${p}-${parts.join("-")}`;
}
