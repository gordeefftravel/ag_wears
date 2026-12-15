"use client";
import Link from "next/link";
import { useState, FormEvent } from "react";
import { useCart } from "@/lib/cart";
import { getProduct } from "@/data/products";
import { deliveryProviders, paymentProviders } from "@/lib/providers";
import { orderLink } from "@/lib/order";
import { ORDER_ENDPOINT } from "@/lib/config";
import { rub } from "@/lib/format";
export default function Checkout() {
  const { items, total, clear } = useCart();
  const [delivery, setDelivery] = useState(deliveryProviders[0].id);
  const [payment, setPayment] = useState(paymentProviders[0].id);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const ship = deliveryProviders.find((d) => d.id === delivery)!.price;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("busy");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const body = { ...f, delivery: deliveryProviders.findIndex((d) => d.id === delivery), payment: paymentProviders.findIndex((p) => p.id === payment),
      items: items.map((i) => ({ id: getProduct(i.slug)!.id, size: i.size, qty: i.qty })) };
    try {
      const r = await fetch(ORDER_ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error(String(r.status));
      clear(); setState("done");
    } catch { setState("error"); }
  }
  if (state === "done") return <div className="mx-auto max-w-4xl px-4 py-14 sm:px-7"><h1 className="h-lg">Спасибо!</h1><p className="my-6">Заказ принят. Мы свяжемся с вами и пришлём реквизиты для оплаты по СБП.</p><Link href="/" className="btn">На главную</Link></div>;
  if (!items.length) return <div className="mx-auto max-w-4xl px-4 py-14 sm:px-7"><h1 className="h-lg mb-6">Оформление заказа</h1><Link href="/shop" className="btn">Магазин</Link></div>;
  return <form onSubmit={submit} className="mx-auto max-w-5xl px-4 py-14 sm:px-7"><h1 className="h-lg mb-8">Оформление заказа</h1>
    <div className="grid gap-8 md:grid-cols-2"><div>
      <div className="grid gap-5 sm:grid-cols-2"><input required name="name" placeholder="Имя" className="field" /><input required name="phone" type="tel" placeholder="Телефон" className="field" /></div>
      <input name="email" type="email" placeholder="Email (по желанию)" className="field" />
      <div className="grid gap-5 sm:grid-cols-2"><input required name="city" placeholder="Город" className="field" /><input required name="address" placeholder="Адрес доставки" className="field" /></div>
      <select value={delivery} onChange={(e) => setDelivery(e.target.value)} className="field">{deliveryProviders.map((d) => <option key={d.id} value={d.id}>{d.label} — {rub(d.price)}</option>)}</select>
      <select value={payment} onChange={(e) => setPayment(e.target.value)} className="field">{paymentProviders.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</select>
      <textarea name="comment" rows={3} placeholder="Комментарий к заказу" className="field" />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" /></div>
    <div>{items.map((i) => <div key={i.slug + i.size} className="flex justify-between border-t border-line py-4"><span className="label">{getProduct(i.slug)!.name} · {i.size} × {i.qty}</span><span>{rub(getProduct(i.slug)!.price * i.qty)}</span></div>)}
      <div className="flex justify-between border-t border-line py-4"><span className="label">Доставка</span><span>{rub(ship)}</span></div>
      <div className="flex justify-between border-t border-line py-4"><span className="label">Итого</span><b>{rub(total + ship)}</b></div>
      <button disabled={state === "busy"} className="btn btn-solid mt-4 w-full">{state === "busy" ? "Отправляем…" : "Подтвердить заказ"}</button>
      {state === "error" && <p className="mt-4 text-red-700">Не удалось отправить заказ. Попробуйте ещё раз или оформите через <a className="underline" href={orderLink(items, delivery, payment)} target="_blank" rel="noopener noreferrer">Telegram</a>.</p>}
      <p className="mt-4 text-mute">После подтверждения мы свяжемся с вами и пришлём реквизиты для оплаты по СБП.</p></div></div></form>;
}
