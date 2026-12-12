import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
export const dynamicParams = false;
export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = collections.find((x) => x.slug === params.slug); return c ? { title: c.name, description: c.tagline } : {};
}
export default function CollectionPage({ params }: { params: { slug: string } }) {
  const c = collections.find((x) => x.slug === params.slug); if (!c) notFound();
  return <section className="sec"><div className="label text-mute">{c.theme}</div><h1 className="h-lg">{c.name}</h1>
    <p className="mt-5 max-w-xl text-mute">{c.tagline} {c.description}</p>
    <ProductGrid items={products.filter((p) => p.collection === c.slug)} /></section>;
}
