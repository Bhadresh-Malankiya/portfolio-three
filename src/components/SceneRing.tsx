"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "@/app/scene-ring.css";

const query = "(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";
function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

const scenes = [
  { src: "/images/storefront-spices.webp", name: "Tea and spices", href: "/projects/3d-storefronts" },
  { src: "/images/lazyxi-home.webp", name: "LazyXI home", href: "/projects/lazyxi" },
  { src: "/images/storefront-gadgets.webp", name: "Gadgets", href: "/projects/3d-storefronts" },
  { src: "/images/storefront-jewellery.webp", name: "Jewellery", href: "/projects/3d-storefronts" },
  { src: "/images/storefront-sarees.webp", name: "Sarees", href: "/projects/3d-storefronts" },
  { src: "/images/storefront-earbud.webp", name: "Earbuds", href: "/projects/3d-storefronts" },
  { src: "/images/storefront-diwali.webp", name: "Diwali", href: "/projects/3d-storefronts" },
];
const STEP = 25;

/** Recent 3D work on a curved wall that turns past the reader as they scroll. */
export default function SceneRing() {
  const ref = useRef<HTMLElement>(null);
  const pinned = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  const reduced = useReducedMotion();
  const live = pinned && !reduced;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const eased = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: .6 });
  const span = STEP * (scenes.length - 1);
  const rotateY = useTransform(eased, [.12, .88], [-span / 2 - 4, span / 2 + 4]);
  return <section ref={ref} id="scenes" className="ring" data-live={live} aria-labelledby="ring-heading">
    <div className="ring-stage">
      <header className="page-shell ring-head">
        <div>
          <p className="eyebrow">Lately</p>
          <h2 id="ring-heading">Websites you can <em>walk through.</em></h2>
        </div>
        <p>LazyXI, and a growing set of 3D shop designs for sample brands. Design direction, 3D scenes and code by me.</p>
      </header>
      <div className="ring-view" tabIndex={live ? undefined : 0} role="group" aria-label="Recent 3D work">
        <motion.ul className="ring-track" style={live ? { rotateY } : undefined}>
          {scenes.map((scene, i) => <li key={scene.src} style={live ? { transform: `rotateY(${((scenes.length - 1) / 2 - i) * STEP}deg) translateZ(calc(var(--ring-radius) * -1))` } : undefined}>
            <Link href={scene.href} aria-label={`${scene.name}: open the project`}>
              <Image src={scene.src} alt="" width={1440} height={810} sizes="(min-width: 900px) 560px, 82vw" />
              <span>{scene.name}<ArrowUpRight size={15} aria-hidden="true" /></span>
            </Link>
          </li>)}
        </motion.ul>
      </div>
    </div>
  </section>;
}
