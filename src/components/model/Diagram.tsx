type Point = [number, number];
type Part = { id: string; name: string; note?: string; kind?: "db" | "round" | "text"; w: Point; t: Point };
type Line = { a: string; b: string; load?: number; pace?: number; dash?: boolean };

const parts: Record<string, { label: string; wide: Point; tall: Point; nodes: Part[]; lines: Line[] }> = {
  quzo: {
    label: "Learners reach the exam app on its own node. It reads questions from a Redis cache shared with the admin app and writes answers to its own PostgreSQL database. Teachers use the admin app, which has a second database.",
    wide: [1000, 400], tall: [360, 590],
    nodes: [
      { id: "learners", name: "Learners", kind: "text", w: [66, 90], t: [92, 24] },
      { id: "teachers", name: "Teachers", kind: "text", w: [66, 310], t: [268, 24] },
      { id: "exam", name: "Exam app", note: "node one", w: [330, 90], t: [92, 150] },
      { id: "admin", name: "Admin app", note: "node two", w: [330, 310], t: [268, 150] },
      { id: "redis", name: "Redis", note: "shared", kind: "round", w: [600, 200], t: [180, 320] },
      { id: "answers", name: "Answers", note: "PostgreSQL", kind: "db", w: [890, 90], t: [92, 510] },
      { id: "exams", name: "Exams", note: "PostgreSQL", kind: "db", w: [890, 310], t: [268, 510] },
    ],
    lines: [
      { a: "learners", b: "exam", load: 9, pace: 1.7 }, { a: "teachers", b: "admin", load: 1, pace: 3.4 }, { a: "admin", b: "exam", dash: true },
      { a: "exam", b: "redis", load: 5, pace: 1.4 }, { a: "admin", b: "redis", load: 1, pace: 3 }, { a: "exam", b: "answers", load: 5, pace: 2.6 }, { a: "admin", b: "exams", load: 1, pace: 4 },
    ],
  },
  forms: {
    label: "Visitors pass a load balancer and are spread over three servers. Servers read from a Redis cache first, then a database with a standby copy. Emails go through a Kafka queue.",
    wide: [1000, 440], tall: [360, 640],
    nodes: [
      { id: "visitors", name: "Visitors", kind: "text", w: [60, 220], t: [180, 22] },
      { id: "lb", name: "Balancer", w: [240, 220], t: [180, 120] },
      { id: "s1", name: "Server", w: [470, 80], t: [62, 250] }, { id: "s2", name: "Server", w: [470, 220], t: [180, 250] }, { id: "s3", name: "Server", w: [470, 360], t: [298, 250] },
      { id: "redis", name: "Redis", note: "first", kind: "round", w: [690, 150], t: [95, 395] },
      { id: "queue", name: "Kafka", note: "invitations", w: [690, 350], t: [280, 395] },
      { id: "db", name: "Database", note: "RDS", kind: "db", w: [900, 100], t: [95, 550] },
      { id: "copy", name: "Stand-in", note: "in sync", kind: "db", w: [900, 280], t: [270, 550] },
    ],
    lines: [
      { a: "visitors", b: "lb", load: 5, pace: 1.6 }, { a: "lb", b: "s1", load: 2, pace: 1.6 }, { a: "lb", b: "s2", load: 2, pace: 1.6 }, { a: "lb", b: "s3", load: 2, pace: 1.6 },
      { a: "s1", b: "redis", load: 3, pace: 1.4 }, { a: "s2", b: "redis", load: 3, pace: 1.4 }, { a: "s3", b: "queue", load: 2, pace: 2.2 }, { a: "redis", b: "db", load: 1, pace: 1.6 }, { a: "db", b: "copy", dash: true },
    ],
  },
};

const BOX = { w: 132, h: 70 };

function Drawing({ id, view }: { id: string; view: "wide" | "tall" }) {
  const plan = parts[id], [width, height] = plan[view], at = (part: Part) => (view === "wide" ? part.w : part.t);
  const find = (key: string) => at(plan.nodes.find(n => n.id === key)!);
  const wire = (line: Line) => {
    const [x1, y1] = find(line.a), [x2, y2] = find(line.b), flat = Math.abs(x2 - x1) > Math.abs(y2 - y1), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return flat ? `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}` : `M${x1} ${y1}C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
  };
  return (
    <svg className={`plan plan-${view}`} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {plan.lines.map(line => <path key={line.a + line.b} className="wire" d={wire(line)} strokeDasharray={line.dash ? "2 9" : undefined} />)}
      {plan.lines.flatMap(line => Array.from({ length: line.load ?? 0 }, (_, i) => (
        <circle key={line.a + line.b + i} className="pulse" r="5.5"><animateMotion dur={`${line.pace}s`} begin={`${(-(line.pace ?? 1) * (i + ((i * 37) % 10) / 14)) / (line.load ?? 1)}s`} repeatCount="indefinite" path={wire(line)} /></circle>
      )))}
      {plan.nodes.map(node => {
        const [x, y] = at(node), w = node.kind === "db" ? 118 : view === "tall" && node.name === "Server" ? 98 : BOX.w;
        return (
          <g key={node.id} transform={`translate(${x} ${y})`} className={`part part-${node.kind ?? "box"}`}>
            {!node.kind && <rect x={-w / 2} y={-BOX.h / 2} width={w} height={BOX.h} />}
            {node.kind === "round" && <circle r="54" />}
            {node.kind === "db" && <><path d={`M${-w / 2} -34V36A${w / 2} 14 0 0 0 ${w / 2} 36V-34Z`} /><ellipse cx="0" cy="-34" rx={w / 2} ry="14" /></>}
            <text y={node.kind === "db" ? 8 : node.note ? -2 : 6}>{node.name}</text>
            {node.note && <text className="part-note" y={node.kind === "db" ? 28 : 18}>{node.note}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export default function Diagram({ id }: { id: "quzo" | "forms" }) {
  return <div className="diagram" role="img" aria-label={parts[id].label}><Drawing id={id} view="wide" /><Drawing id={id} view="tall" /></div>;
}
