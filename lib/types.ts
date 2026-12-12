export type Category = "t-shirts" | "shoppers" | "hoodies" | "sweatshirts" | "accessories";
export interface Product {
  id: string; name: string; slug: string; collection: string; category: Category; number: string;
  price: number; description: string; story: string; phrase: string;
  images: string[]; // add real photo URLs here (e.g. "/products/the-unknown-1.jpg"); empty = placeholder art
  colors: string[]; sizes: string[]; material: string; fit: string; stock: number; tone: string;
}
export interface Collection { slug: string; name: string; theme: string; tagline: string; description: string; live: boolean }
