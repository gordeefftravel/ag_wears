"use client";
import { useState } from "react";
import ProductGrid from "./ProductGrid";
import { products, categories } from "@/data/products";
export default function ShopCatalog() {
  const [c, setC] = useState<string | null>(null);
  const tab = (a: boolean) => `pb-1.5 ${a ? "border-b border-ink" : "text-mute"}`;
  return <><div className="label mt-8 flex gap-6"><button className={tab(!c)} onClick={() => setC(null)}>Все</button>
    {categories.map((x) => <button key={x.slug} className={tab(c === x.slug)} onClick={() => setC(x.slug)}>{x.label}</button>)}</div>
    <ProductGrid items={c ? products.filter((p) => p.category === c) : products} /></>;
}
