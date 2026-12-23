"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/#vision", label: "Work" },
  { href: "/#voice", label: "AI agents" },
  { href: "/#memory", label: "Systems" },
  { href: "/#action", label: "Products" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "All projects" },
];

/** Clear at the top of the page, out of the way on the way down, back on the way up. */
export default function Nav() {
  const pathname = usePathname();
  const [state, setState] = useState<"top" | "hidden" | "shown">("top");
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 40) setState("top");
      else if (y > last + 4) setState("hidden");
      else if (y < last - 4) setState("shown");
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="nav" data-state={open ? "shown" : state} data-tone={pathname === "/contact" ? "dark" : "light"}>
      <nav aria-label="Main">
        <Link href="/" className="nav-name" onClick={() => setOpen(false)}>Bhadresh Malankiya</Link>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(value => !value)}>
          {open ? "Close" : "Menu"}
        </button>
        <ul id="nav-links" data-open={open}>
          {LINKS.map(link => (
            <li key={link.href}>
              <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)}>{link.label}</Link>
            </li>
          ))}
          <li><Link href="/contact" className="nav-contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => setOpen(false)}>Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}
