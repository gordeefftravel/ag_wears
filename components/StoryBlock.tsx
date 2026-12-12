import Reveal from "./Reveal";
export default function StoryBlock({ label, quote, note }: { label: string; quote: string; note?: string }) {
  return <section className="grid gap-6 border-t border-line px-4 py-14 sm:px-7 md:grid-cols-[1fr_2fr] md:gap-12 md:py-24"><div className="label">{label}</div>
    <Reveal><q className="text-[clamp(26px,4vw,56px)] font-semibold leading-[1.08] tracking-tight [quotes:none]">{quote}</q>{note && <p className="mt-7 max-w-md text-mute">{note}</p>}</Reveal></section>;
}
