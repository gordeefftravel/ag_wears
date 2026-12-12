import type { Metadata } from "next";
import Cart from "@/components/Cart";
export const metadata: Metadata = { title: "Корзина", robots: { index: false } };
export default function Page() { return <Cart />; }
