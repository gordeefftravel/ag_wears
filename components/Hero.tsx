"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { products } from "@/data/products";
import ProductImage from "./ProductImage";
export default function Hero() {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => { const f = () => r.current && (r.current.style.transform = `translateY(${scrollY * 0.08}px)`); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <section className="grid min-h-[calc(100vh-60px)] border-b border-line md:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col justify-end px-4 py-12 sm:px-7">
        <div className="label mb-auto text-mute">Alex Gordeeff</div>
        <h1 className="h-xl">Wear<br />the story.</h1>
        <p className="my-6 text-mute">Clothing with a thought behind it.</p>
        <div><Link href="/shop" className="btn btn-solid">Смотреть коллекцию</Link></div>
      </div>
      <div className="relative order-first min-h-[60vh] overflow-hidden bg-card md:order-none"><div ref={r} className="absolute inset-0"><ProductImage p={products.find((p) => p.slug === "michael-faraday") ?? products[0]} view={0} eager /></div></div>
    </section>
  );
}
