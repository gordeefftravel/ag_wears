import type { Metadata } from "next";
import ShopCatalog from "@/components/ShopCatalog";
export const metadata: Metadata = { title: "Shop", description: "T-shirts and shoppers by AG / WEARS." };
export default function Shop() {
  return <section className="sec"><h1 className="h-lg">Shop</h1><ShopCatalog /></section>;
}
