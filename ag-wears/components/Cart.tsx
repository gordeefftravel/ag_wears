"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { getProduct } from "@/data/products";
import { rub } from "@/lib/format";
import ProductImage from "./ProductImage";
export default function Cart() {
  const { items, total, setQty, remove } = useCart();
  return <div className="mx-auto max-w-4xl px-4 py-14 sm:px-7"><h1 className="h-lg mb-8">Cart</h1>
    {!items.length ? <><p className="mb-6">Your cart is empty.</p><Link href="/shop" className="btn">Continue shopping</Link></> : <>
      {items.map((i, x) => { const p = getProduct(i.slug)!; return <div key={i.slug + i.size} className="grid grid-cols-[90px_1fr_auto] items-center gap-5 border-t border-line py-5">
        <Link href={`/product/${p.slug}`} className="relative block aspect-[4/5]"><ProductImage p={p} view={0} /></Link>
        <div><div className="label">{p.name}</div><div className="text-mute">Size {i.size} · {rub(p.price)}</div>
          <div className="mt-2"><button onClick={() => setQty(x, -1)} aria-label="Less">–</button> <span className="mx-1">{i.qty}</span> <button onClick={() => setQty(x, 1)} aria-label="More">+</button>
            <button className="label ml-4 text-mute" onClick={() => remove(x)}>Remove</button></div></div>
        <div>{rub(p.price * i.qty)}</div></div>; })}
      <div className="flex justify-between border-t border-line py-5"><span className="label">Total</span><b className="text-xl">{rub(total)}</b></div>
      <div className="text-right"><Link href="/checkout" className="btn btn-solid">Checkout</Link></div></>}</div>;
}
