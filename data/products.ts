import { Product } from "@/lib/types";
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const tee = { category: "t-shirts" as const, sizes: SIZES, material: "100% органический хлопок, 240 г/м²", fit: "Оверсайз, спущенное плечо" };
// Add a new T-shirt or shopper by appending an object here. No UI changes needed.
export const products: Product[] = [
  { ...tee, id: "5", name: "MICHAEL FARADAY", slug: "michael-faraday", collection: "icons", number: "01", price: 5900,
    images: ["/products/faraday-front.webp", "/products/faraday-back.webp", "/products/faraday-detail.webp"], colors: ["Чёрный"], stock: 20, tone: "#2a2a29",
    description: "Гравированный портрет английского физика и химика на груди. На спине — его открытия и одна строка о природе.",
    story: "Ничто не бывает слишком чудесным, чтобы быть правдой, если оно согласуется с законами природы.", phrase: "MICHAEL FARADAY 1791 — 1867" },
  { ...tee, id: "6", name: "ALBERT EINSTEIN", slug: "albert-einstein", collection: "icons", number: "02", price: 5900,
    images: ["/products/einstein-front.webp", "/products/einstein-back.webp", "/products/einstein-detail.webp"], colors: ["Чёрный"], stock: 20, tone: "#0c0c0c",
    description: "Гравированный портрет физика-теоретика на груди. На спине — его вклад в науку и главная мысль о воображении.",
    story: "Воображение важнее знания.", phrase: "ALBERT EINSTEIN 1879 — 1955" },
  { ...tee, id: "7", name: "ARCHIMEDES", slug: "archimedes", collection: "icons", number: "03", price: 5900,
    images: ["/products/archimedes-front.webp", "/products/archimedes-back.webp", "/products/archimedes-detail.webp"], colors: ["Чёрный"], stock: 20, tone: "#0c0c0c",
    description: "Гравированный портрет древнегреческого математика и изобретателя. На спине — его открытия и фраза о точке опоры.",
    story: "Дайте мне точку опоры, и я переверну Землю.", phrase: "ARCHIMEDES 287 BC — 212 BC" },
  { ...tee, id: "8", name: "ISAAC NEWTON", slug: "isaac-newton", collection: "icons", number: "04", price: 5900,
    images: ["/products/newton-front.webp", "/products/newton-back.webp", "/products/newton-detail.webp"], colors: ["Чёрный"], stock: 20, tone: "#0c0c0c",
    description: "Гравированный портрет английского математика и физика. На спине — закон тяготения, оптика и законы движения.",
    story: "Если я видел дальше других, то потому, что стоял на плечах гигантов.", phrase: "ISAAC NEWTON 1643 — 1727" },
  { ...tee, id: "9", name: "CONFUCIUS", slug: "confucius", collection: "icons", number: "05", price: 5900,
    images: ["/products/confucius-front.webp", "/products/confucius-back.webp", "/products/confucius-detail.webp"], colors: ["Чёрный"], stock: 20, tone: "#0c0c0c",
    description: "Гравированный портрет китайского философа и учителя. На спине — его идеи о добродетели, гармонии и учении.",
    story: "Учиться и время от времени применять выученное — разве это не радость?", phrase: "CONFUCIUS 551 BC — 479 BC" },
  { ...tee, id: "1", name: "THE UNKNOWN", slug: "the-unknown", collection: "wander", number: "01", price: 5900, images: [], colors: ["Молочный", "Чёрный"], stock: 24, tone: "#dedcd6",
    description: "Карта без пункта назначения. Гравюра ведёт путника в туман.",
    story: "Иногда заблудиться — не ошибка. Это начало поиска того, что ты никогда не искал.", phrase: "SOMETIMES YOU MUST GET LOST TO FIND YOURSELF." },
  { ...tee, id: "2", name: "THE COMPASS", slug: "the-compass", collection: "wander", number: "02", price: 5900, images: [], colors: ["Чёрный"], stock: 18, tone: "#2a2a29",
    description: "Компас, который указывает внутрь, в манере старинных навигационных гравюр.",
    story: "Север — всего лишь направление. Дом — тот, что ты носишь с собой.", phrase: "NORTH IS A DIRECTION. HOME IS A DECISION." },
  { ...tee, id: "3", name: "THE HORIZON", slug: "the-horizon", collection: "wander", number: "03", price: 5900, images: [], colors: ["Серый"], stock: 12, tone: "#b9b8b3",
    description: "Одна линия, одно солнце, без конца. Тихий принт о расстоянии.",
    story: "Горизонт никогда не становится ближе. Именно поэтому ты продолжаешь идти.", phrase: "THE HORIZON IS A PROMISE, NOT A PLACE." },
  { id: "4", name: "WANDER SHOPPER", slug: "wander-shopper", collection: "wander", category: "shoppers", number: "04", price: 2900, images: [], colors: ["Натуральный"], sizes: ["Единый размер"], stock: 30, tone: "#e4e0d4",
    material: "100% хлопковый канвас, 320 г/м²", fit: "38 × 42 см, ручки 65 см",
    description: "Плотный шопер из канваса с гравюрой WANDER. Минимализм снаружи, простор внутри.", story: "Носи идею с собой.", phrase: "GET LOST." },
];
export const categories = [{ slug: "t-shirts", label: "ФУТБОЛКИ" }, { slug: "shoppers", label: "ШОПЕРЫ" }];
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
