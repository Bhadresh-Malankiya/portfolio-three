"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** On a big screen each project slides over the last one, which steps back. */
export default function Stack({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const wide = window.matchMedia("(min-width: 1000px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)");
    const panels = [...element.querySelectorAll<HTMLElement>(".project")];
    let frame = 0;
    const draw = () => {
      frame = 0;
      panels.forEach((panel, i) => {
        const next = panels[i + 1];
        const fits = wide.matches && panel.offsetHeight <= innerHeight + 2;
        panel.dataset.held = String(fits);
        const cover = fits && next ? Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / innerHeight)) : 0;
        panel.style.setProperty("--back", cover.toFixed(3));
      });
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); cancelAnimationFrame(frame); };
  }, []);
  return <div className="stack-of-work" ref={root}>{children}</div>;
}
