import { Product } from "@/lib/types";
// Shows a real photo if product.images[view] exists, otherwise engraved-style placeholder art.
export default function ProductImage({ p, view, eager = false }: { p: Product; view: number; eager?: boolean }) {
  const src = p.images[view];
  if (src) return <img src={src} loading={eager ? "eager" : "lazy"} decoding="async" alt={`${p.name} — ${view + 1}`} className="absolute inset-0 h-full w-full object-cover" />;
  const bag = p.category === "shoppers", dark = p.tone === "#2a2a29", c = dark ? "#f1f0ec" : "#0c0c0c", cy = bag ? 290 : 230;
  const words = p.phrase.split(" "); const mid = Math.ceil(words.length / 2);
  return (
    <svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-label={p.name}>
      <rect width="400" height="480" fill="#e9e8e4" />
      {bag ? <><path d="M110 150H290L300 440H100Z" fill={p.tone} stroke="#8884" /><path d="M150 150C150 60 250 60 250 150" fill="none" stroke={c} strokeWidth="5" opacity=".6" /></>
        : <path d="M130 40L60 80L20 170L75 195L95 160V440H305V160L325 195L380 170L340 80L270 40Q200 80 130 40Z" fill={p.tone} stroke="#8884" />}
      {view === 0 && <text x={bag ? 200 : 235} y={bag ? 260 : 120} fontSize="9" letterSpacing="2" fontWeight="700" fill={c} textAnchor="middle">AG / WEARS</text>}
      {view === 1 && <g>
        <g fill="none" stroke={c} strokeWidth=".8" opacity=".85">
          {[72, 60, 48, 33, 18].map((r) => <circle key={r} cx="200" cy={cy} r={r} />)}
          {Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12; return <line key={i} x1={200 + Math.cos(a) * 18} y1={cy + Math.sin(a) * 18} x2={200 + Math.cos(a) * 72} y2={cy + Math.sin(a) * 72} />; })}
        </g>
        <text x="200" y={cy + 112} fontSize="6.5" letterSpacing="1.5" fill={c} textAnchor="middle">{words.slice(0, mid).join(" ")}</text>
        <text x="200" y={cy + 122} fontSize="6.5" letterSpacing="1.5" fill={c} textAnchor="middle">{words.slice(mid).join(" ")}</text>
      </g>}
      {view >= 2 && <g stroke={c} opacity=".35">{Array.from({ length: 26 }, (_, i) => <line key={i} x1={120 + i * 6} y1="260" x2={120 + i * 6} y2="400" />)}</g>}
    </svg>
  );
}
