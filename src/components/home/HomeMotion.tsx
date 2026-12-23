"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * All scroll motion for the home page. The markup reads top to bottom without
 * this file; `data-motion` on the root is what switches on the pinned layouts.
 */
export default function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia(el);
    mm.add(
      { wide: "(min-width: 900px)", narrow: "(max-width: 899px)", moves: "(prefers-reduced-motion: no-preference) and (min-height: 540px)" },
      context => {
        const { wide, moves } = context.conditions as { wide: boolean; moves: boolean };
        if (!moves) return;
        el.dataset.motion = wide ? "wide" : "narrow";
        const q = gsap.utils.selector(el);
        const vw = () => window.innerWidth;
        const vh = () => window.innerHeight;

        // Opening: he stays, everything around him changes.
        const story = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: ".opening", start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
        });
        story
          .to(".name-a", { x: () => -vw() * 0.75, fontStretch: "62%", duration: 0.8, ease: "power2.in" }, 0)
          .to(".name-b", { x: () => vw() * 1.05, fontStretch: "62%", duration: 0.8, ease: "power2.in" }, 0.05)
          .to(".hero-copy", { autoAlpha: 0, y: -40, duration: 0.3 }, 0)
          .to(".stage-wall", { opacity: 1, duration: 0.55 }, 0.25)
          .to(".portrait", wide
            ? { x: () => -vw() * 0.53, scale: 1.02, duration: 0.95, ease: "power1.inOut" }
            : { x: () => vw() * 0.2, y: () => vh() * 0.19, duration: 0.95, ease: "power1.inOut" }, 0.05);
        q(".role").forEach((role, i, all) => {
          const at = 1 + i;
          const last = i === all.length - 1;
          const title = SplitText.create(role.querySelector("h2")!, { type: "words", mask: "words", aria: "none" });
          const shots = role.querySelectorAll(".props img");
          story
            .set(role, { autoAlpha: 1 }, at - 0.08)
            .from(title.words, { yPercent: 110, stagger: 0.025, duration: 0.18, ease: "power3.out" }, at - 0.07)
            .from(role.querySelector("p"), { opacity: 0, y: 24, duration: 0.15 }, at + 0.02);
          if (shots.length) {
            story.from(shots, { x: () => vw() * 0.6, rotateY: -65, stagger: 0.05, duration: 0.36, ease: "power3.out" }, at - 0.05);
            story.to(shots, { y: index => -14 - index * 22, duration: 0.6 }, at + 0.3);
          } else {
            story.from(role.querySelector(".props"), { opacity: 0, duration: 0.14 }, at);
          }
          const branches = role.querySelectorAll(".branch");
          if (branches.length) {
            story.fromTo(branches, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.05, duration: 0.35 }, at + 0.05);
            story.from(role.querySelectorAll(".commit, .release"), { scale: 0, transformOrigin: "50% 50%", stagger: 0.03, duration: 0.08 }, at + 0.36);
          }
          if (!last) {
            story.to(title.words, { yPercent: -110, stagger: 0.015, duration: 0.12, ease: "power2.in" }, at + 0.78);
            story.to([role.querySelector("p"), role.querySelector(".props")], { autoAlpha: 0, y: -30, duration: 0.12 }, at + 0.78);
          }
        });
        story.to({}, { duration: 0.25 });

        // The wall: walk along the work.
        if (wide) {
          const track = q(".wall-track")[0];
          const distance = () => track.scrollWidth - vw();
          const setHeight = () => { q(".wall")[0].style.height = `${distance() * 0.72 + vh()}px`; };
          setHeight();
          ScrollTrigger.addEventListener("refreshInit", setHeight);
          const walk = gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: ".wall", start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true } });
          q(".piece").forEach(piece => {
            const st = { trigger: piece, containerAnimation: walk, start: "left right", end: "right left", scrub: true } as const;
            gsap.fromTo(piece.querySelector("h3"), { x: () => vw() * 0.12 }, { x: () => -vw() * 0.05, ease: "none", scrollTrigger: st });
            const second = piece.querySelector(".piece-shots img:nth-child(2)");
            if (second) gsap.fromTo(second, { x: () => vw() * 0.1 }, { x: () => -vw() * 0.08, ease: "none", scrollTrigger: st });
          });
          context.add("cleanupWall", () => ScrollTrigger.removeEventListener("refreshInit", setHeight));
        }

        // Time gets shorter, and so does the word.
        const number = q("[data-count]")[0];
        const count = { v: 3.2 };
        gsap.timeline({ scrollTrigger: { trigger: ".squeeze", start: "top 78%", end: "top 22%", scrub: 0.5 } })
          .fromTo(".squeeze span", { fontStretch: "125%", scaleX: 1 }, { fontStretch: "62%", scaleX: 0.82, ease: "none" }, 0)
          .to(count, { v: 1.2, ease: "none", onUpdate: () => { number.textContent = count.v.toFixed(1); } }, 0);

        // Client work: words take ink as they are read.
        const fill = SplitText.create("[data-fill]", { type: "words", tag: "span", wordsClass: "word", aria: "none", ignore: ".inline-shot" });
        gsap.fromTo([...fill.words, ...q(".inline-shot")].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)), { opacity: 0.16 }, {
          opacity: 1, stagger: 0.5, ease: "none",
          scrollTrigger: { trigger: "[data-fill]", start: "top 82%", end: "bottom 62%", scrub: 0.4 },
        });

        // Shop rows pass each other.
        ([[".row-a", 0, -1], [".row-b", -1, 0]] as const).forEach(([name, from, to]) => {
          const rowEl = q(name)[0] as HTMLElement;
          const spare = () => Math.max(0, rowEl.scrollWidth - vw());
          gsap.fromTo(rowEl, { x: () => from * spare() }, { x: () => to * spare(), ease: "none", scrollTrigger: { trigger: rowEl, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true } });
        });

        q("[data-rise]").forEach(heading => {
          SplitText.create(heading, {
            type: "words", mask: "words", aria: "none", autoSplit: true,
            onSplit: self => gsap.from(self.words, { yPercent: 110, stagger: 0.05, duration: 0.8, ease: "power4.out", scrollTrigger: { trigger: heading, start: "top 88%", once: true } }),
          });
        });
        gsap.from(".closing-portrait", { y: () => vh() * 0.16, ease: "none", scrollTrigger: { trigger: ".closing", start: "top bottom", end: "bottom bottom", scrub: 0.4 } });

        return () => {
          delete el.dataset.motion;
          q(".wall")[0].style.height = "";
          number.textContent = "1.2";
          (context as unknown as { cleanupWall?: () => void }).cleanupWall?.();
        };
      },
    );
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);

  return <div ref={root} className="home">{children}</div>;
}
