"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import Search from "./Search";
import { asset } from "@/lib/asset";
const nav = [["МАГАЗИН", "/shop"], ["КОЛЛЕКЦИИ", "/collections"], ["О БРЕНДЕ", "/about"], ["КОНТАКТЫ", "/about#contact"]];
export default function Header() {
  const [menu, setMenu] = useState(false), [search, setSearch] = useState(false); const { count } = useCart();
  return <>
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-bg/90 px-4 py-4 backdrop-blur sm:px-7 sm:py-[18px]">
      <Link href="/" aria-label="AG / WEARS"><img src={asset("/logo-stacked.png")} alt="AG / WEARS" className="h-9 w-auto" /></Link>
      <nav className={`${menu ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col border-b border-line bg-bg md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent`}>
        {nav.map(([n, h]) => <Link key={n} href={h} onClick={() => setMenu(false)} className="label border-t border-line p-[18px] md:border-0 md:p-0">{n}</Link>)}</nav>
      <div className="label flex gap-5">
        <button className="hidden sm:block" onClick={() => setSearch(true)}>Поиск</button>
        <button className="hidden sm:block" onClick={() => alert("Аккаунт — скоро")}>Аккаунт</button>
        <Link href="/cart">Корзина ({count})</Link>
        <button className="md:hidden" onClick={() => setMenu(!menu)}>Меню</button></div>
    </header><Search open={search} onClose={() => setSearch(false)} /></>;
}
