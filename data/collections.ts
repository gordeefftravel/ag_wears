import { Collection } from "@/lib/types";
// Add a new collection by appending an entry here — its page appears automatically at /collections/<slug>.
export const collections: Collection[] = [
  { slug: "wander", name: "WANDER", theme: "Путешествия / Философия", tagline: "Коллекция о жизни, свободе и неизвестном.", live: true,
    description: "WANDER — коллекция философских историй о жизни, свободе, путешествиях и поиске себя. Каждый принт — отдельная история." },
  { slug: "science", name: "SCIENCE", theme: "Наука / Космос / Открытия", tagline: "Любопытство как способ жить.", description: "Скоро.", live: false },
  { slug: "icons", name: "ICONS", theme: "Великие умы / Исторические личности / Цитаты", tagline: "Идеи, которые переживают своих авторов.", description: "Гравированные портреты людей, которые изменили взгляд на мир, с их открытиями и словами.", live: true },
  { slug: "magic", name: "MAGIC", theme: "Фэнтези / Тайна / Воображение", tagline: "Воображение — это место.", description: "Скоро.", live: false },
  { slug: "roots", name: "ROOTS", theme: "Русский фольклор / Культура / Наследие", tagline: "Откуда мы родом.", description: "Скоро.", live: false },
];
