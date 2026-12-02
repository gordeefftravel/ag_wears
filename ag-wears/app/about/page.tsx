import type { Metadata } from "next";
import About from "@/components/About";
export const metadata: Metadata = { title: "About", description: "We create stories you can wear." };
export default function Page() { return <About />; }
