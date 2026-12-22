import type { ReactNode } from "react";
import "@/app/scroll-flow.css";

/*
 * Architecture diagrams that can build themselves one step at a time.
 * Every node and arrow carries `at`, the step that reveals it. Pass `step`
 * to show the build up to that point; leave it out for the finished picture.
 */

type Stage = { step?: number };
const ALL = Number.POSITIVE_INFINITY;
const stateOf = (at: number, step: number) => (at > step ? "ghost" : at === step ? "active" : "done");

type BoxProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  lines?: string[];
  align?: "middle" | "start";
  at: number;
  step: number;
};

function Box({ x, y, w, h, name, lines = [], align = "middle", at, step }: BoxProps) {
  const tx = align === "middle" ? x + w / 2 : x + 16;
  return (
    <g className="flow-node" data-state={stateOf(at, step)}>
      <rect x={x} y={y} width={w} height={h} rx="8" />
      <text x={tx} y={y + 24} textAnchor={align} className="flow-node-name">{name}</text>
      {lines.map((line, i) => (
        <text key={line} x={tx} y={y + 44 + i * 16} textAnchor={align} className="flow-node-line">{line}</text>
      ))}
    </g>
  );
}

type Edge = { d: string; at: number };

function Edges({ id, edges, step, animate }: { id: string; edges: Edge[]; step: number; animate: boolean }) {
  return (
    <g className="flow-edges">
      {edges.map(({ d, at }) => {
        const state = stateOf(at, step);
        return (
          <g key={d} className="flow-edge" data-state={state}>
            <path d={d} pathLength={1} markerEnd={`url(#${id}-arrow)`} />
            {animate && state === "active" && (
              <circle r="4" className="flow-packet">
                <animateMotion dur="1.3s" repeatCount="indefinite" path={d} />
              </circle>
            )}
          </g>
        );
      })}
    </g>
  );
}

function Frame({ id, label, height, children }: { id: string; label: string; height: number; children: ReactNode }) {
  return (
    <div className="diagram-scroll">
      <svg viewBox={`0 0 760 ${height}`} role="img" aria-label={label} className="diagram-svg flow-svg" fontFamily="var(--font-plex-sans), system-ui, sans-serif">
        <defs>
          <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" className="flow-arrowhead" />
          </marker>
        </defs>
        {children}
      </svg>
    </div>
  );
}

export function RealtimeFlowDiagram({ step = ALL }: Stage) {
  const W = 120, H = 60, sy = 52, cy = 200;
  const live = Number.isFinite(step);
  const lane = (y: number, label: string, labelX: number, at: number) => (
    <g className="flow-lane" data-state={stateOf(at, step)}>
      <rect x="24" y={y} width="712" height="112" rx="8" />
      <text x={labelX} y={y + 20}>{label}</text>
    </g>
  );
  return (
    <Frame id="rt" label="CompassRT: one market feed in, one update per symbol per second out" height={300}>
      {lane(16, "Node.js server", 40, 0)}
      {lane(164, "React client", 320, 5)}
      <Edges id="rt" step={step} animate={live} edges={[
        { d: "M160 82H178", at: 1 },
        { d: "M300 82H318", at: 2 },
        { d: "M440 82H458", at: 3 },
        { d: "M580 82H598", at: 4 },
        { d: "M660 112V198", at: 5 },
        { d: "M600 230H582", at: 5 },
        { d: "M460 230H442", at: 5 },
        { d: "M100 200V114", at: 6 },
      ]} />
      <Box x={40} y={sy} w={W} h={H} name="Finnhub feed" lines={["shared socket"]} at={0} step={step} />
      <Box x={180} y={sy} w={W} h={H} name="RxJS stream" lines={["event per trade"]} at={1} step={step} />
      <Box x={320} y={sy} w={W} h={H} name="Buffer 1 s" lines={["bufferTime"]} at={2} step={step} />
      <Box x={460} y={sy} w={W} h={H} name="Latest only" lines={["per symbol"]} at={3} step={step} />
      <Box x={600} y={sy} w={W} h={H} name="Socket.IO" lines={["room per symbol"]} at={4} step={step} />
      <Box x={600} y={cy} w={W} h={H} name="Browser" lines={["socket client"]} at={5} step={step} />
      <Box x={460} y={cy} w={W} h={H} name="Buffer 1 s" lines={["bufferTime"]} at={5} step={step} />
      <Box x={320} y={cy} w={W} h={H} name="AG Grid" lines={["row-ID updates"]} at={5} step={step} />
      <Box x={40} y={cy} w={W} h={H} name="Watchlist" lines={["join or leave"]} at={6} step={step} />
      <g className="flow-node" data-state={stateOf(6, step)}>
        <text x="112" y="144" className="flow-node-line">subscribes on first viewer,</text>
        <text x="112" y="158" className="flow-node-line">unsubscribes when room empties</text>
      </g>
    </Frame>
  );
}
