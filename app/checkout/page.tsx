import type { Metadata } from "next";
import Checkout from "@/components/Checkout";
export const metadata: Metadata = { title: "Оформление заказа", robots: { index: false } };
export default function Page() { return <Checkout />; }
