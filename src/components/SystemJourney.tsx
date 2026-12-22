"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Component, useCallback, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { journeyChapterAt, journeyChapters, journeyStop } from "@/lib/system-journey";
import { stationLabels } from "@/lib/system-stations";
import { scrollToPosition } from "@/components/SmoothScroll";
import "@/app/system-journey.css";

const SystemScene = dynamic(() => import("@/components/three/SystemScene"), { ssr: false });

const liveQuery = "(min-height: 560px) and (prefers-reduced-motion: no-preference)";
const compactQuery = "(max-width: 899px)";
const watch = (query: string) => (callback: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const watchLive = watch(liveQuery);
const watchCompact = watch(compactQuery);
const off = () => false;

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

/**
 * One scroll through the systems behind the products. The 3D view pins and the
 * camera follows real traffic from station to station. Without WebGL, without
 * JavaScript or with reduced motion, the same chapters read as a plain list.
 */
export default function SystemJourney() {
  const ref = useRef<HTMLElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const allowed = useSyncExternalStore(watchLive, () => window.matchMedia(liveQuery).matches, off);
  const compact = useSyncExternalStore(watchCompact, () => window.matchMedia(compactQuery).matches, off);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const live = allowed && !failed;
  const near = useInView(ref, { margin: "900px 0px", once: true });
  const visible = useInView(ref, { margin: "60px 0px" });
  const [chapter, setChapter] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: .6 });
  useMotionValueEvent(scrollYProgress, "change", value => {
    const next = journeyChapterAt(value);
    setChapter(current => current === next ? current : next);
  });
  const onReady = useCallback(() => setReady(true), []);
  const onError = useCallback(() => setFailed(true), []);
  function goTo(index: number) {
    if (!ref.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY;
    scrollToPosition(top + (ref.current.offsetHeight - window.innerHeight) * journeyStop(index));
  }

  return <section ref={ref} id="system-design" className="journey" data-live={live} data-ready={ready} aria-labelledby="journey-heading">
    <div className="journey-stage">
      {live && near && <div className="journey-canvas" aria-hidden="true">
        <SceneBoundary onError={onError}>
          <SystemScene progress={progress} labels={labels} compact={compact} visible={visible} onReady={onReady} />
        </SceneBoundary>
        <div className="journey-labels">{stationLabels.map((station, i) => <span key={station.id} ref={element => { labels.current[i] = element; }} data-shown="false"><b>{station.label}</b>{station.note && <small>{station.note}</small>}</span>)}</div>
      </div>}
      <div className="journey-shade" aria-hidden="true" />
      <div className="page-shell journey-inner">
        <header className="journey-head">
          <p className="eyebrow">04 / How I build</p>
          <h2 id="journey-heading">Follow one request <em>through my systems.</em></h2>
        </header>
        <ol className="journey-chapters">
          {journeyChapters.map((item, i) => <li key={item.id} data-active={i === chapter} inert={live && i !== chapter}>
            <p className="journey-product"><span>{String(i + 1).padStart(2, "0")}</span>{item.product}</p>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <p className="journey-why">{item.why}</p>
            {item.link && <Link href={item.link.href} className="pattern-proof">{item.link.label} <ArrowUpRight size={14} /></Link>}
          </li>)}
        </ol>
        {live && <nav className="journey-rail" aria-label="System story chapters">
          {journeyChapters.map((item, i) => <button key={item.id} type="button" onClick={() => goTo(i)} aria-current={i === chapter ? "step" : undefined} aria-label={`${i + 1}. ${item.title}`}><i /></button>)}
          <motion.span aria-hidden="true" style={{ scaleX: progress }} />
        </nav>}
      </div>
    </div>
  </section>;
}
