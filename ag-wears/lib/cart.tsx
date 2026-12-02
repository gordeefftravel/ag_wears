"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getProduct } from "@/data/products";
export interface CartItem { slug: string; size: string; qty: number }
interface Ctx { items: CartItem[]; count: number; total: number; add: (slug: string, size: string) => void; setQty: (i: number, d: number) => void; remove: (i: number) => void; clear: () => void }
const C = createContext<Ctx>(null!);
export const useCart = () => useContext(C);
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem("agw-cart") || "[]")); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem("agw-cart", JSON.stringify(items)); } catch {} }, [items]);
  const add = (slug: string, size: string) => setItems((c) => c.some((i) => i.slug === slug && i.size === size) ? c.map((i) => i.slug === slug && i.size === size ? { ...i, qty: i.qty + 1 } : i) : [...c, { slug, size, qty: 1 }]);
  const setQty = (x: number, d: number) => setItems((c) => c.map((i, n) => n === x ? { ...i, qty: i.qty + d } : i).filter((i) => i.qty > 0));
  const remove = (x: number) => setItems((c) => c.filter((_, n) => n !== x));
  const total = items.reduce((a, i) => a + (getProduct(i.slug)?.price ?? 0) * i.qty, 0);
  return <C.Provider value={{ items, count: items.reduce((a, i) => a + i.qty, 0), total, add, setQty, remove, clear: () => setItems([]) }}>{children}</C.Provider>;
}
