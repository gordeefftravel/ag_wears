import type { Metadata } from "next";
import About from "@/components/About";
export const metadata: Metadata = { title: "О бренде", description: "Мы создаём истории, которые можно носить." };
export default function Page() { return <About />; }
