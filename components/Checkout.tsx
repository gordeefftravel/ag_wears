"use client";
import Link from "next/link";
import { useState, FormEvent } from "react";
import { useCart } from "@/lib/cart";
import { getProduct } from "@/data/products";
import { deliveryProviders, paymentProviders } from "@/lib/providers";
import { rub } from "@/lib/format";
import { BASE } from "@/lib/asset";
// Адрес приёма заказов. На Cloudflare Pages работает по умолчанию (/api/order).
// На GitHub Pages бэкенда нет — укажите NEXT_PUBLIC_ORDER_URL = адрес вашего сайта на Cloudflare + /api/order.
const ORDER_URL = process.env.NEXT_PUBLIC_ORDER_URL || `${BASE}/api/order`;
export default function Checkout() {
  const { items, total, clear } = useCart();
  const [delivery, setDelivery] = useState(deliveryProviders[0].id), [done, setDone] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState(false);
  const ship = deliveryProviders.find((d) => d.id === delivery)!.price;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(false);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch(ORDER_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, items, total: total + ship }) });
      if (!r.ok) throw new Error(String(r.status));
      clear(); setDone(true);
    } catch { setErr(true); } finally { setBusy(false); }
  }
  if (done) return <div className="mx-auto max-w-4xl px-4 py-14 sm:px-7"><h1 className="h-lg">Спасибо!</h1><p className="my-6">Заказ принят. Мы свяжемся с вами в ближайшее время.</p><Link href="/" className="btn">На главную</Link></div>;
  if (!items.length) return <div className="mx-auto max-w-4xl px-4 py-14 sm:px-7"><h1 className="h-lg mb-6">Оформление заказа</h1><Link href="/shop" className="btn">Магазин</Link></div>;
  return <form onSubmit={submit} className="mx-auto max-w-5xl px-4 py-14 sm:px-7"><h1 className="h-lg mb-8">Оформление заказа</h1>
    <div className="grid gap-8 md:grid-cols-2"><div>
      <div className="grid gap-5 sm:grid-cols-2"><input required name="name" placeholder="Имя" className="field" /><input required name="phone" type="tel" placeholder="Телефон" className="field" /></div>
      <input required name="email" type="email" placeholder="Email" className="field" />
      <div className="grid gap-5 sm:grid-cols-2"><input required name="city" placeholder="Город" className="field" /><input required name="address" placeholder="Адрес доставки" className="field" /></div>
      <select name="delivery" value={delivery} onChange={(e) => setDelivery(e.target.value)} className="field">{deliveryProviders.map((d) => <option key={d.id} value={d.id}>{d.label} — {rub(d.price)}</option>)}</select>
      <select name="payment" className="field">{paymentProviders.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</select>
      <textarea name="comment" rows={3} placeholder="Комментарий к заказу" className="field" /></div>
    <div>{items.map((i) => <div key={i.slug + i.size} className="flex justify-between border-t border-line py-4"><span className="label">{getProduct(i.slug)!.name} · {i.size} × {i.qty}</span><span>{rub(getProduct(i.slug)!.price * i.qty)}</span></div>)}
      <div className="flex justify-between border-t border-line py-4"><span className="label">Доставка</span><span>{rub(ship)}</span></div>
      <div className="flex justify-between border-t border-line py-4"><span className="label">Итого</span><b>{rub(total + ship)}</b></div>
      {err && <p className="mt-4 text-red-700">Не удалось отправить заказ. Попробуйте ещё раз или напишите нам в Telegram.</p>}
      <button disabled={busy} className="btn btn-solid mt-4 w-full">{busy ? "Отправляем…" : "Подтвердить заказ"}</button></div></div></form>;
}
