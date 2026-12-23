"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Gives each [data-p] element its progress through the window as --p, 0 to 1. The stylesheet decides what moves. */
export default function Drift({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const parts = [...el.querySelectorAll<HTMLElement>("[data-p]")].map(node => ({ node, near: false, last: -1 }));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { const part = parts.find(p => p.node === entry.target); if (part) part.near = entry.isIntersecting; }), { rootMargin: "10% 0px" });
    parts.forEach(part => observer.observe(part.node));
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      const vh = window.innerHeight;
      for (const part of parts) {
        if (!part.near) continue;
        const r = part.node.getBoundingClientRect(), p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
        if (Math.abs(p - part.last) < 0.0005) continue;
        part.last = p;
        part.node.style.setProperty("--p", p.toFixed(4));
      }
    };
    tick();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, []);
  return <div ref={root} className="home">{children}</div>;
}
