import { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
export default function ProductGrid({ items }: { items: Product[] }) {
  if (!items.length) return <p className="label mt-12">Coming soon</p>;
  return <div className="mt-10 grid grid-cols-1 gap-0.5 min-[520px]:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>;
}
