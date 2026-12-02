import type { Metadata } from "next";
import ShopCatalog from "@/components/ShopCatalog";
export const metadata: Metadata = { title: "Магазин", description: "Футболки и шоперы AG / WEARS." };
export default function Shop() {
  return <section className="sec"><h1 className="h-lg">Магазин</h1><ShopCatalog /></section>;
}
