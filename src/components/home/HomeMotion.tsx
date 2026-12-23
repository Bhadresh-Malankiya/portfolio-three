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

        const glide = wide ? true : 0.3;

        // The name parts as you leave. He and the tie stay where the thread starts.
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: glide } })
          .to(".name-a > span", { x: () => -vw() * 0.1 }, 0)
          .to(".name-b > span", { x: () => vw() * 0.05 }, 0)
          .to(".hero-copy", { y: -60 }, 0);
        if (window.scrollY < 40) {
          gsap.from(".name-a > span, .name-b > span", { yPercent: 105, duration: 1.1, ease: "power4.out", stagger: 0.08, clearProps: "transform" });
          gsap.from(".hero-copy > *", { opacity: 0, y: 18, duration: 0.7, stagger: 0.08, delay: 0.35, ease: "power2.out", clearProps: "opacity,transform" });
        }

        // Exam day: each stage of the drawing lights its line of text.
        const scene = q(".system")[0] as HTMLElement;
        scene.dataset.step = "0";
        ScrollTrigger.create({ trigger: scene, start: "top top", end: "bottom bottom", onUpdate: self => {
          const step = String([0.2, 0.42, 0.66].filter(k => self.progress > k).length);
          if (scene.dataset.step !== step) scene.dataset.step = step;
        } });

        // The wall: walk along the work.
        if (wide) {
          const track = q(".wall-track")[0];
          const distance = () => track.scrollWidth - vw();
          const setHeight = () => { q(".wall")[0].style.height = `${distance() * 0.72 + vh()}px`; };
          setHeight();
          ScrollTrigger.addEventListener("refreshInit", setHeight);
          const walk = gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: ".wall", start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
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
        gsap.timeline({ scrollTrigger: { trigger: ".squeeze", start: "top 78%", end: "top 22%", scrub: glide } })
          .fromTo(".squeeze span", { scaleX: 1.62 }, { scaleX: 1, ease: "none" }, 0)
          .to(count, { v: 1.2, ease: "none", onUpdate: () => { number.textContent = count.v.toFixed(1); } }, 0);

        // Client work: words take ink as they are read.
        const fill = SplitText.create("[data-fill]", { type: "words", tag: "span", wordsClass: "word", aria: "none", ignore: ".inline-shot" });
        gsap.fromTo([...fill.words, ...q(".inline-shot")].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)), { opacity: 0.16 }, {
          opacity: 1, stagger: 0.5, ease: "none",
          scrollTrigger: { trigger: "[data-fill]", start: "top 82%", end: "bottom 62%", scrub: glide },
        });

        // Shop rows pass each other.
        ([[".row-a", 0, -1], [".row-b", -1, 0]] as const).forEach(([name, from, to]) => {
          const rowEl = q(name)[0] as HTMLElement;
          const spare = () => Math.max(0, rowEl.scrollWidth - vw());
          gsap.fromTo(rowEl, { x: () => from * spare() }, { x: () => to * spare(), ease: "none", scrollTrigger: { trigger: rowEl, start: "top bottom", end: "bottom top", scrub: glide, invalidateOnRefresh: true } });
        });

        q("[data-rise]").forEach(heading => {
          SplitText.create(heading, {
            type: "words", mask: "words", aria: "none", autoSplit: true,
            onSplit: self => gsap.from(self.words, { yPercent: 110, stagger: 0.05, duration: 0.8, ease: "power4.out", scrollTrigger: { trigger: heading, start: "top 88%", once: true } }),
          });
        });
        // Pictures in the idea sections drift a little against each other.
        q(".rescue-shots img:nth-child(n + 2), .reels-shots img:nth-child(n + 2)").forEach((shot, i) => {
          gsap.fromTo(shot, { y: () => vh() * (0.05 + (i % 3) * 0.05) }, { y: () => -vh() * (0.02 + (i % 3) * 0.02), ease: "none", scrollTrigger: { trigger: shot.parentElement, start: "top bottom", end: "bottom top", scrub: glide } });
        });

        return () => {
          delete el.dataset.motion;
          q(".wall")[0].style.height = "";
          number.textContent = "1.2";
          scene.dataset.step = "4";
          (context as unknown as { cleanupWall?: () => void }).cleanupWall?.();
        };
      },
    );
    // The thread measures the finished layout, so it starts after the pins and the fonts.
    let gone = false, cut: { (): void; relay: () => void } | undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const thread = async () => {
      const { startThread } = await import("./thread");
      await document.fonts?.ready;
      ScrollTrigger.refresh();
      if (gone) return;
      cut?.();
      cut = startThread(el, Boolean(el.dataset.motion), !still.matches);
    };
    thread();
    const again = () => { thread(); };
    const wideQuery = window.matchMedia("(min-width: 900px)");
    wideQuery.addEventListener("change", again);
    still.addEventListener("change", again);
    const relay = () => cut?.relay();
    ScrollTrigger.addEventListener("refresh", relay);
    return () => {
      gone = true;
      cut?.();
      wideQuery.removeEventListener("change", again);
      still.removeEventListener("change", again);
      ScrollTrigger.removeEventListener("refresh", relay);
      mm.revert();
    };
  }, []);

  return <div ref={root} className="home">{children}</div>;
}
