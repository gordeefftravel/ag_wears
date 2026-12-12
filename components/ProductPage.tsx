"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { rub } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { collections } from "@/data/collections";
import ProductImage from "./ProductImage";
export default function ProductPage({ p }: { p: Product }) {
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [err, setErr] = useState(false); const { add } = useCart(); const router = useRouter();
  const col = collections.find((c) => c.slug === p.collection)?.name;
  const acc: [string, string][] = [["Описание", p.description], ["Размер и посадка", `${p.fit}.`], ["Материал", `${p.material}. Стирка при 30°, наизнанку, без сушки в барабане.`], ["Доставка и возврат", "Доставка по России 2–7 дней. Возврат в течение 14 дней, если вещь не носили."]];
  return <section className="grid gap-0.5 lg:grid-cols-[1.3fr_1fr]">
    <div className="grid gap-0.5">{[0, 1, 2].map((i) => <div key={i} className="relative aspect-[4/5] bg-card"><ProductImage p={p} view={i} /></div>)}</div>
    <div className="px-4 py-7 lg:sticky lg:top-[60px] lg:self-start lg:px-9 lg:py-10">
      <div className="label text-mute">{col} / {p.number}</div>
      <h1 className="my-2 mb-3.5 font-display text-[clamp(24px,3.4vw,44px)] uppercase leading-tight">{p.name}</h1>
      <div className="text-lg">{rub(p.price)}</div>
      <p className="my-4 text-mute">{p.description}</p>
      <div className={`label ${err ? "text-red-700" : ""}`}>Размер{err && " — выберите размер"}</div>
      <div className="my-3 mb-6 flex flex-wrap gap-2">{p.sizes.map((z) => <button key={z} onClick={() => { setSize(z); setErr(false); }}
        className={`label min-w-[52px] border p-3 ${size === z ? "border-ink bg-ink text-bg" : "border-line"}`}>{z}</button>)}</div>
      <button className="btn btn-solid w-full" onClick={() => { if (!size) return setErr(true); add(p.slug, size); router.push("/cart"); }}>В корзину</button>
      <div className="mt-8">{acc.map(([t, c], i) => <details key={t} open={i === 0} className="group border-t border-line py-4 last:border-b">
        <summary className="label flex cursor-pointer list-none justify-between">{t}<span className="group-open:hidden">+</span><span className="hidden group-open:inline">–</span></summary>
        <p className="mt-3 text-mute">{c}</p></details>)}</div>
    </div></section>;
}
