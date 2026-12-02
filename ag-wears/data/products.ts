import { Product } from "@/lib/types";
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const tee = { category: "t-shirts" as const, sizes: SIZES, material: "100% organic cotton, 240 gsm", fit: "Oversized, dropped shoulder" };
// Add a new T-shirt or shopper by appending an object here. No UI changes needed.
export const products: Product[] = [
  { ...tee, id: "5", name: "MICHAEL FARADAY", slug: "michael-faraday", collection: "icons", number: "01", price: 5900,
    images: ["/products/faraday-front.jpg", "/products/faraday-back.jpg", "/products/faraday-detail.jpg"], colors: ["Black"], stock: 20, tone: "#2a2a29",
    description: "An engraved portrait of the English physicist and chemist on the front. On the back: his discoveries and one line about nature.",
    story: "Nothing is too wonderful to be true, if it be consistent with the laws of nature.", phrase: "MICHAEL FARADAY 1791 — 1867" },
  { ...tee, id: "1", name: "THE UNKNOWN", slug: "the-unknown", collection: "wander", number: "01", price: 5900, images: [], colors: ["Off-white", "Black"], stock: 24, tone: "#dedcd6",
    description: "A map with no destination. The engraving follows a traveller into the fog.",
    story: "Sometimes getting lost is not a mistake. It is the beginning of finding something you were never looking for.", phrase: "SOMETIMES YOU MUST GET LOST TO FIND YOURSELF." },
  { ...tee, id: "2", name: "THE COMPASS", slug: "the-compass", collection: "wander", number: "02", price: 5900, images: [], colors: ["Black"], stock: 18, tone: "#2a2a29",
    description: "A compass that points inward, drawn in the manner of old navigation plates.",
    story: "North is only a direction. Home is the one you carry.", phrase: "NORTH IS A DIRECTION. HOME IS A DECISION." },
  { ...tee, id: "3", name: "THE HORIZON", slug: "the-horizon", collection: "wander", number: "03", price: 5900, images: [], colors: ["Grey"], stock: 12, tone: "#b9b8b3",
    description: "One line, one sun, no end. A quiet print about distance.",
    story: "The horizon never gets closer. That is exactly why you keep walking.", phrase: "THE HORIZON IS A PROMISE, NOT A PLACE." },
  { id: "4", name: "WANDER SHOPPER", slug: "wander-shopper", collection: "wander", category: "shoppers", number: "04", price: 2900, images: [], colors: ["Natural"], sizes: ["One size"], stock: 30, tone: "#e4e0d4",
    material: "100% cotton canvas, 320 gsm", fit: "38 × 42 cm, handle 65 cm",
    description: "A heavy canvas shopper with the WANDER engraving. Minimal outside, roomy inside.", story: "Carry the idea with you.", phrase: "GET LOST." },
];
export const categories = [{ slug: "t-shirts", label: "T-SHIRTS" }, { slug: "shoppers", label: "SHOPPERS" }];
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
