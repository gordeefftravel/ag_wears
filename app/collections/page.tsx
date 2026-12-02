import type { Metadata } from "next";
import CollectionCard from "@/components/CollectionCard";
import { collections } from "@/data/collections";
export const metadata: Metadata = { title: "Коллекции", description: "Коллекции AG / WEARS: WANDER, ICONS и другие." };
export default function Collections() {
  return <section className="sec"><h1 className="h-lg">Коллекции</h1>
    <div className="mt-10 grid grid-cols-1 gap-0.5 min-[520px]:grid-cols-2 lg:grid-cols-3">{collections.map((c) => <CollectionCard key={c.slug} c={c} />)}</div></section>;
}
