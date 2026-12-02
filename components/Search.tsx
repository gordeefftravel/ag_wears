"use client";
import { useEffect, useState } from "react";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import ProductGrid from "./ProductGrid";
export default function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  useEffect(() => { const f = (e: KeyboardEvent) => e.key === "Escape" && onClose(); addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, [onClose]);
  useEffect(() => { if (!open) setQ(""); }, [open]);
  if (!open) return null;
  const t = q.toLowerCase().trim();
  const res = t ? products.filter((p) => [p.name, p.collection, collections.find((c) => c.slug === p.collection)?.name, ({ "t-shirts": "футболки футболка", shoppers: "шоперы шопер" } as Record<string, string>)[p.category], p.category].join(" ").toLowerCase().includes(t)) : [];
  return <div className="page fixed inset-0 z-50 overflow-auto bg-bg px-4 py-7 sm:px-7" onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()}>
    <div className="label flex justify-between"><span>Поиск</span><button onClick={onClose}>Закрыть</button></div>
    <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="ПОИСК" className="field mt-6 border-ink text-[clamp(28px,6vw,64px)] uppercase" />
    {t && (res.length ? <ProductGrid items={res} /> : <p className="label mt-8">Ничего не найдено</p>)}</div>;
}
