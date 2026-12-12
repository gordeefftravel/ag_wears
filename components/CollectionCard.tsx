import Link from "next/link";
import { Collection } from "@/lib/types";
import Reveal from "./Reveal";
export default function CollectionCard({ c }: { c: Collection }) {
  return <Reveal><Link href={`/collections/${c.slug}`} className="flex aspect-[3/4] flex-col justify-end bg-card p-6 transition hover:bg-line">
    <span className="label text-mute">{c.theme}</span><b className="font-display text-2xl">{c.name}</b></Link></Reveal>;
}
