export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
const base = process.env.NEXT_PUBLIC_SITE_URL || "https://agwears.example";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...["", "/shop", "/collections", "/about"], ...collections.map((c) => `/collections/${c.slug}`), ...products.map((p) => `/product/${p.slug}`)].map((u) => ({ url: base + u }));
}
