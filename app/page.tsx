import Link from "next/link";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import StoryBlock from "@/components/StoryBlock";
import { products } from "@/data/products";
export default function Home() {
  return <><Hero />
    <section className="sec"><div className="label text-mute">Новинки</div><h2 className="h-lg">Новая коллекция</h2>
      <ProductGrid items={products.filter((p) => p.category === "t-shirts").slice(0, 3)} />
      <div className="mt-8"><Link href="/shop" className="btn">Весь магазин</Link></div></section>
    <StoryBlock label="Wear the idea." quote="Каждая коллекция — отдельная тема. Каждый принт — отдельная история. Каждая вещь — способ выразить то, во что ты веришь." /></>;
}
