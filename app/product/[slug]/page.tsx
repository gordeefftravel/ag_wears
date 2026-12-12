import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/ProductPage";
import StoryBlock from "@/components/StoryBlock";
import ProductGrid from "@/components/ProductGrid";
import { getProduct, products } from "@/data/products";
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug); if (!p) return {};
  return { title: p.name, description: p.description, alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: `${p.name} — AG / WEARS`, description: p.description, images: p.images.slice(0, 1) } };
}
export default function Page({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug); if (!p) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, image: p.images, brand: { "@type": "Brand", name: "AG / WEARS" },
    material: p.material, offers: { "@type": "Offer", priceCurrency: "RUB", price: p.price, availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <ProductPage p={p} />
    <StoryBlock label="История принта" quote={`“${p.story}”`} note={p.phrase} />
    <section className="sec border-t border-line"><div className="label">Ещё из коллекции</div>
      <ProductGrid items={products.filter((x) => x.collection === p.collection && x.id !== p.id).slice(0, 3)} /></section></>;
}
