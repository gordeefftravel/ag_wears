"use client";
import { useEffect, useRef, ReactNode } from "react";
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = r.current!; const io = new IntersectionObserver(([e]) => e.isIntersecting && (el.classList.add("on"), io.disconnect()), { threshold: 0.1 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={r} className={`reveal ${className}`}>{children}</div>;
}
