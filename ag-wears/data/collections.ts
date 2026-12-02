import { Collection } from "@/lib/types";
// Add a new collection by appending an entry here — its page appears automatically at /collections/<slug>.
export const collections: Collection[] = [
  { slug: "wander", name: "WANDER", theme: "Travel / Philosophy", tagline: "A collection about life, freedom and the unknown.", live: true,
    description: "WANDER is a collection of philosophical stories about life, freedom, travel and finding yourself. Every print is its own story." },
  { slug: "science", name: "SCIENCE", theme: "Science / Space / Discovery", tagline: "Curiosity as a way of living.", description: "Coming soon.", live: false },
  { slug: "icons", name: "ICONS", theme: "Great minds / Historical figures / Quotes", tagline: "Ideas that outlive their authors.", description: "Engraved portraits of the people who changed how we see the world, with what they discovered and what they said.", live: true },
  { slug: "magic", name: "MAGIC", theme: "Fantasy / Mystery / Imagination", tagline: "Imagination is a place.", description: "Coming soon.", live: false },
  { slug: "roots", name: "ROOTS", theme: "Russian folklore / Culture / Heritage", tagline: "Where we come from.", description: "Coming soon.", live: false },
];
