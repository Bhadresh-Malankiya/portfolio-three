import { useEffect, useState, type RefObject } from "react";

/** True while the element is on screen and motion is welcome. */
export function useSeen(ref: RefObject<Element | null>) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.2 });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [ref]);
  return seen;
}
export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
