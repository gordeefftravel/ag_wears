import Link from "next/link";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import StoryBlock from "@/components/StoryBlock";
import { products } from "@/data/products";
export default function Home() {
  return <><Hero />
    <section className="sec"><div className="label text-mute">Latest</div><h2 className="h-lg">New pieces</h2>
      <ProductGrid items={products.filter((p) => p.category === "t-shirts").slice(0, 3)} />
      <div className="mt-8"><Link href="/shop" className="btn">Shop all</Link></div></section>
    <StoryBlock label="Wear the idea." quote="Every collection is a theme. Every print is a story. Every piece is a way to say what you believe in." /></>;
}
