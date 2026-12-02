import Link from "next/link";
import Reveal from "./Reveal";
import StoryBlock from "./StoryBlock";
export default function About() {
  return <><section className="sec"><div className="label text-mute">О бренде AG / WEARS</div>
    <Reveal><h1 className="h-lg mt-5 !text-[clamp(24px,5vw,72px)]">Мы не просто шьём одежду.<br />Мы создаём истории, которые можно носить.</h1></Reveal></section>
    <StoryBlock label="Wear the idea." quote="Every collection is a theme. Every print is a story. Every piece is a way to say what you believe in." />
    <section id="contact" className="sec border-t border-line"><div className="label text-mute">Контакты</div><p className="mt-4 text-xl">hello@agwears.example</p>
      <p className="mt-2 text-mute">Instagram · Telegram</p><Link href="/shop" className="btn mt-8">Магазин</Link></section></>;
}
