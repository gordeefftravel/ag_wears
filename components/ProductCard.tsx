"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { collections } from "@/data/collections";
import { rub } from "@/lib/format";
import { useCart } from "@/lib/cart";
import ProductImage from "./ProductImage";
import Reveal from "./Reveal";
export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart(); const router = useRouter();
  const col = collections.find((c) => c.slug === p.collection)?.name;
  const quick = () => (p.sizes.length === 1 ? add(p.slug, p.sizes[0]) : router.push(`/product/${p.slug}`));
  return (
    <Reveal>
      <div className="group">
        <Link href={`/product/${p.slug}`} className="block">
          <div className="relative aspect-[4/5] overflow-hidden bg-card">
            <ProductImage p={p} view={0} />
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"><ProductImage p={p} view={1} /></div>
          </div>
          <div className="flex justify-between gap-3 px-1 pt-4">
            <div><span className="label">{p.name}</span><small className="block text-mute">{col} / {p.number}</small>
              <div className="mt-1 text-[11px] text-mute">{p.sizes.join(" ")} · {p.colors.join(", ")}</div></div>
            <div>{rub(p.price)}</div>
          </div>
        </Link>
        <div className="px-1 pb-7 pt-3"><button onClick={quick} className="label border-b border-ink">Add to Cart</button></div>
      </div>
    </Reveal>
  );
}
