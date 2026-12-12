import Link from "next/link";
import Newsletter from "./Newsletter";
import { asset } from "@/lib/asset";
const nav = [["МАГАЗИН", "/shop"], ["КОЛЛЕКЦИИ", "/collections"], ["О БРЕНДЕ", "/about"], ["КОНТАКТЫ", "/about#contact"]];
export default function Footer() {
  return <footer className="grid gap-8 border-t border-line px-4 pb-8 pt-16 sm:px-7 md:grid-cols-[2fr_1fr_1fr_2fr]">
    <div><img src={asset("/logo-full.png")} alt="AG / WEARS — Alex Gordeeff" className="h-20 w-auto" /></div>
    <div><h4 className="label mb-3 text-mute">НАВИГАЦИЯ</h4>{nav.map(([n, h]) => <Link key={n} href={h} className="label mb-1.5 block">{n}</Link>)}</div>
    <div><h4 className="label mb-3 text-mute">СОЦСЕТИ</h4><a className="label mb-1.5 block" href="https://instagram.com">Instagram</a><a className="label block" href="https://t.me">Telegram</a></div>
    <Newsletter />
    <div className="label col-span-full border-t border-line pt-6 text-mute">© AG / WEARS</div></footer>;
}
