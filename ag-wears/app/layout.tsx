import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Michroma, Inter } from "next/font/google";
const display = Michroma({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-body", display: "swap" });
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const url = process.env.NEXT_PUBLIC_SITE_URL || "https://agwears.example";
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: "AG / WEARS — Wear the story", template: "%s — AG / WEARS" },
  description: "AG / WEARS by Alex Gordeeff. Clothing with a thought behind it.",
  openGraph: { title: "AG / WEARS", description: "Wear the story.", siteName: "AG / WEARS", type: "website" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body><CartProvider><Header /><main className="min-h-[80vh]">{children}</main><Footer /></CartProvider></body></html>;
}
