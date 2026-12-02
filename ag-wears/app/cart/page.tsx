import type { Metadata } from "next";
import Cart from "@/components/Cart";
export const metadata: Metadata = { title: "Cart", robots: { index: false } };
export default function Page() { return <Cart />; }
