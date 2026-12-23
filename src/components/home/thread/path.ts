import type { Point } from "./cord";

export type Chain = { points: Point[]; from?: number };
export type Plan = { chains: Chain[]; dark: [number, number, number, number]; end: number; prints: { el: HTMLElement; at: number }[]; weave: [number, number] };

/** Where the tie ends in the portrait, as a share of its width and height */
const TIE = { x: 0.483, y: 0.562 };

/**
 * One thread, from the tie to the last section. Every bend is worked out from where things really
 * are on the page, so edited copy or another screen size still fits.
 */
export function plan(root: HTMLElement, held: boolean, shift: readonly [number, number]): Plan {
  const $ = (q: string) => root.querySelector<HTMLElement>(q)!;
  const all = (q: string) => [...root.querySelectorAll<HTMLElement>(q)];
  const origin = root.getBoundingClientRect();
  const top = -origin.top;
  const box = (el: Element, moved = 0) => { const r = el.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top + top - moved, b: r.bottom + top - moved, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 + top - moved }; };
  /** Layout position, ignoring any swing or slide in progress */
  const still = (el: HTMLElement) => { let l = 0, t = 0; for (let e: HTMLElement | null = el; e && e !== root; e = e.offsetParent as HTMLElement | null) { l += e.offsetLeft; t += e.offsetTop; } return { l, t, w: el.offsetWidth, h: el.offsetHeight, r: l + el.offsetWidth, b: t + el.offsetHeight, cx: l + el.offsetWidth / 2, cy: t + el.offsetHeight / 2 }; };
  const W = root.clientWidth, vh = window.innerHeight, small = W < 900;
  const u = small ? 0.62 : Math.min(1.25, Math.max(0.8, W / 1440));
  const main = 6.6 * u, thin = 4.1 * u;
  const right = small ? W - 10 : W - 25 * u, left = small ? 10 : 25 * u;
  const p = (x: number, y: number, w = main, more: Partial<Point> = {}): Point => ({ x, y, w, ...more });
  const chains: Chain[] = [];

  // 1. Off the tie, over the letters of the name, out to the left and into the first section
  const hero = still($(".hero")), man = still($(".portrait")), name = still($(".name-b"));
  const tie = { x: man.l + man.w * TIE.x, y: man.t + man.h * TIE.y };
  const full = still($(".full")), prints = all(".prints li"), say = still($(".full-copy"));
  const a: Point[] = [p(tie.x + 3, tie.y - 84 * u, 0.5), p(tie.x - 3, tie.y - 44 * u, 2.6 * u), p(tie.x + 2, tie.y - 6 * u, 5 * u), p(tie.x + 2, tie.y + 30 * u, main)];
  if (small) a.push(p(tie.x + 34, name.t + name.h * 0.36), p(tie.x - 6, name.t + name.h * 0.74), p(W * 0.24, name.t + name.h * 0.5), p(left + 4, name.b + 4), p(left, name.b + 70), p(left, hero.b));
  else a.push(p(tie.x + 62 * u, name.t + name.h * 0.52), p(tie.x - 10, name.t + name.h * 0.72), p(tie.x - 160 * u, name.t + name.h * 0.42), p(name.l + name.w * 0.32, name.t + name.h * 0.63), p(name.l + 20, name.t + name.h * 0.46), p(left + 34 * u, name.t + name.h * 0.7), p(left, hero.b));

  // 2. The screens hang from it
  a.push(p(left, full.t + (small ? 60 : 90)), p(left, say.b));
  prints.forEach((el, i) => {
    const b = still(el), hang = b.t + (small ? 4 : 8 * u);
    if (small) a.push(p(b.cx, hang, main, {}));
    else {
      if (i === 0) a.push(p(left + 20 * u, b.t - 70 * u));
      a.push(p(b.l + b.w * 0.2, hang), p(b.l + b.w * 0.8, hang + 2 * u));
    }
  });
  a.push(p(right, full.b - (small ? 110 : 190)), p(right, full.b - 40), p(right, full.b));

  // 3. The work hangs on the same line
  const wall = still($(".wall"));
  const held1 = held && !small;
  let next: Point[];
  if (held1) {
    const y = wall.t + vh * 0.272, d = wall.h - vh;
    chains.push({ points: a });
    chains.push({ points: [p(right, wall.t - 6, main, { t: 1 }), p(right, wall.t + 30, main, { t: 1 }), p(right - 40 * u, y - 60 * u, main, { t: 1 }), p(W * 0.88, y - 6 * u, main, { t: 1 }), p(W * 0.62, y + 3, main, { t: 1 }), p(W * 0.3, y - 2, main, { t: 1 }), p(-30, y - 4 * u, main, { t: 1 })] });
    chains.push({ points: [p(-30, wall.t + vh * 0.93, main, { t: 1, at: wall.t + d * 0.9 }), p(left + 10 * u, wall.t + vh * 0.955, main, { t: 1, at: wall.t + d * 0.95 }), p(left, wall.t + vh - 4, main, { t: 1, at: wall.t + d }), p(left, wall.t + vh + 6, main, { t: 1, at: wall.t + d + 2 })] });
    next = [p(left, wall.b - 6), p(left, wall.b + 30)];
  } else { a.push(p(right, wall.b)); chains.push({ points: a }); next = [p(right, wall.b - 6), p(right, wall.b + 30)]; }

  // 4. Agents: it becomes a voice, then walks through the accounting agent
  const agents = still($(".agents")), wave = still($(".wave")), checks = all(".ledger-steps li").map(still);
  next.push(p(left, agents.t + (small ? 40 : 60)), p(left, wave.t - 10), p(left + 26 * u, wave.cy));
  const beats = small ? 13 : 30, inset = left + (small ? 34 : 90 * u);
  for (let i = 0; i <= beats; i++) {
    const k = i / beats, loud = Math.sin(k * Math.PI) ** 0.7 * (0.42 + 0.58 * Math.abs(Math.sin(k * 8.3 + 0.6)));
    next.push(p(inset + (right - inset - 40 * u) * k, wave.cy + (i % 2 ? 1 : -1) * wave.h * 0.47 * loud, thin * 1.05));
  }
  next.push(p(right, wave.cy + 50 * u), p(right, wave.b + 60));
  const rail = checks[0].l + (small ? 9 : 14 * u), first = checks[0].t, last = checks[checks.length - 1];
  if (small) next.push(p(right, first - 90), p(rail, first - 20));
  else next.push(p(right, first - 230 * u), p(right - 70 * u, first - 120 * u), p(rail + 60 * u, first - 100 * u), p(rail, first - 20));
  checks.forEach((step, i) => next.push(p(rail, step.t + 14 * u), ...(i < checks.length - 1 ? [p(rail + (i % 2 ? -7 : 7) * u, (step.t + checks[i + 1].t) / 2 + 14 * u)] : [])));
  next.push(p(rail, last.b), p(right - 90 * u, last.b + 60 * u), p(right, last.b + 150 * u), p(right, agents.b - 60), p(right, agents.b));
  chains.push({ points: next });

  // 5. Exam day: ten learners, two apps, one cache, two databases
  const system = still($(".system")), planBox = box($(".plan"), shift[1]), d2 = Math.max(1, system.h - vh);
  const T = held ? 2 : 0, foot = system.t + (held ? vh : system.h);
  const when = (k: number) => (held ? { t: T, at: system.t + d2 * k } : {});
  const at = (b: ReturnType<typeof box>) => (x: number, y: number, w: number, more: Partial<Point>) => (small ? p(b.l + b.w * y, b.t + b.h * x, w, more) : p(b.l + b.w * x, b.t + b.h * y, w, more));
  const rush = at(planBox), q = (x: number, y: number, w: number, k: number) => rush(x, y, w, when(k));
  const strand = thin * (small ? 0.8 : 1);
  const fork = q(small ? -0.07 : -0.05, 0.31, strand, 0.08);
  chains.push({ points: small
    ? [p(right, system.t - 6, main, when(0)), p(right, planBox.t - 78, main, when(0.03)), p(planBox.l + planBox.w * 0.5, planBox.t - 52, main, when(0.05)), p(fork.x, fork.y, main, when(0.08))]
    : [p(right, system.t - 6, main, when(0)), p(right - 20 * u, system.t + 34 * u, main, when(0.01)), p(W * 0.7, system.t + 42 * u, main, when(0.03)), p(fork.x + 80 * u, system.t + 60 * u, main, when(0.05)), p(fork.x, system.t + 150 * u, main, when(0.06)), p(fork.x, fork.y, main, when(0.08))] });
  for (let i = 0; i < 10; i++) {
    const v = 0.045 + i * 0.0585, lag = (i % 3) * 0.012;
    const lead = [p(fork.x, fork.y, strand, when(0.08)), q(0.06, v, strand, 0.13 + lag), q(0.16, v, strand, 0.18 + lag), q(0.3, v, strand, 0.32 + lag)];
    if (i < 4) chains.push({ points: [...lead, q(0.44, v, strand, 0.66 + lag), q(0.66, v, strand, 0.74 + lag), q(0.9, v, strand, 0.84 + lag)] });
    else {
      const turn = 0.592 + (i % 2) * 0.008;
      chains.push({ points: [...lead, q(0.43, v, strand, 0.44 + lag), q(turn - 0.03, v, strand, 0.5 + lag), q(turn, v + 0.013, strand, 0.52 + lag), q(turn - 0.03, v + 0.026, strand, 0.54 + lag), q(0.43, v + 0.026, strand, 0.6 + lag), q(0.35, v + 0.026, strand, 0.63 + lag)] });
    }
  }
  // Teachers: the same cache, their own database, and the pass between the two apps
  chains.push({ points: [q(0.03, 0.76, strand, 0.2), q(0.16, 0.76, strand, 0.25), q(0.3, 0.76, strand, 0.34), q(0.44, 0.73, strand, 0.48), q(0.64, 0.73, strand, 0.56)] });
  chains.push({ points: [q(0.03, 0.9, strand, 0.22), q(0.16, 0.9, strand, 0.27), q(0.3, 0.9, strand, 0.36), q(0.5, 0.92, strand, 0.68), q(0.72, 0.92, strand, 0.78), q(0.9, 0.92, strand, 0.86)] });
  chains.push({ points: [q(0.34, 0.8, strand, 0.7), q(0.34, 0.66, strand, 0.76), q(0.34, 0.5, strand, 0.82)] });
  const steady = still($(".steady")), plan2 = still($(".plan2"));
  chains.push({ points: small
    ? [q(0.95, 0.14, main, 0.86), q(1.03, 0.14, main, 0.9), p(left, planBox.b + 40, main, when(0.94)), p(left, foot + 6, main, when(1))]
    : [q(0.94, 0.13, main, 0.86), p(right - 6 * u, planBox.t + planBox.h * 0.2, main, when(0.9)), p(right, planBox.t + planBox.h * 0.42, main, when(0.93)), p(right, foot + 6, main, when(1))] });

  // 6. All day, every day: an even flow over three servers
  const b2 = { ...plan2, cx: plan2.cx, cy: plan2.cy }, flow = at(b2), begin = plan2.t - vh * 0.74, room = small ? vh * 0.62 : vh * 0.52;
  const e = (x: number, y: number, w: number, k: number) => flow(x, y, w, { at: begin + room * k });
  const gate = e(small ? -0.06 : -0.045, 0.5, strand, 0);
  chains.push({ points: small
    ? [p(left, steady.t - 6), p(left, steady.t + 60), p(left, plan2.t - 90), p(gate.x, gate.y - 14, main, { at: begin - 60 }), p(gate.x, gate.y, main, { at: begin })]
    : [p(right, steady.t - 6), p(right, steady.t + 60), p(right, plan2.t - 230 * u), p(right - 90 * u, plan2.t - 90 * u, main, {}), p(W * 0.4, plan2.t - 62 * u, main, {}), p(gate.x + 40 * u, plan2.t - 30 * u, main, { at: begin - 80 }), p(gate.x, plan2.t + 60 * u, main, { at: begin - 40 }), p(gate.x, gate.y, main, { at: begin })] });
  const servers = [0.13, 0.5, 0.87];
  for (let i = 0; i < 10; i++) {
    const v = 0.14 + i * 0.08, s = i < 4 ? 0 : i < 7 ? 1 : 2, y = servers[s] - 0.075 + (i - [0, 4, 7][s]) * (s ? 0.075 : 0.05), lag = (i % 4) * 0.02;
    const lead = [p(gate.x, gate.y, strand, { at: begin }), e(0.05, v, strand, 0.1 + lag), e(0.13, 0.32 + i * 0.04, strand, 0.2 + lag), e(0.2, 0.32 + i * 0.04, strand, 0.26 + lag), e(0.32, y, strand, 0.4 + lag), e(0.45, y, strand, 0.52 + lag)];
    const c = 0.1 + i * 0.054;
    if ([1, 4, 7].includes(i)) { const j = [1, 4, 7].indexOf(i); chains.push({ points: [...lead, e(0.6, c, strand, 0.62 + lag), e(0.7, c, strand, 0.72 + lag), e(0.8, 0.14 + j * 0.07, strand, 0.84 + lag), e(0.92, 0.14 + j * 0.07, strand, 0.9 + lag)] }); }
    else chains.push({ points: [...lead, e(0.555, c, strand, 0.62 + lag), e(0.588, c, strand, 0.64 + lag), e(0.598, c + 0.012, strand, 0.66 + lag), e(0.588, c + 0.024, strand, 0.68 + lag), e(0.555, c + 0.024, strand, 0.7 + lag), e(0.46, y + 0.012, strand, 0.78 + lag), e(0.4, y + 0.012, strand, 0.8 + lag)] });
  }
  chains.push({ points: [e(0.4, 0.93, strand, 0.7), e(0.52, 0.92, strand, 0.76), e(0.68, 0.88, strand, 0.84)] });
  chains.push({ points: [e(0.92, 0.2, strand, 0.9), e(0.92, 0.45, strand, 0.96), e(0.92, 0.7, strand, 1.02)] });

  // 7. On from the queue, under the number
  const speed = still($(".speed")), number = still($(".squeeze")), line = number.b + (small ? 8 : 14 * u);
  const c: Point[] = small
    ? [e(0.66, 0.88, main, 0.9), p(right, plan2.t + plan2.h * 0.78, main, {}), p(right, plan2.b), p(right, speed.t + 40)]
    : [e(0.68, 0.9, main, 0.88), p(plan2.l + plan2.w * 0.84, plan2.b + 26 * u, main, {}), p(right - 50 * u, plan2.b + 50 * u, main, {}), p(right, plan2.b + 150 * u), p(right, speed.t + 40)];
  c.push(p(right, number.t + number.h * 0.4), p(right - 30 * u, line - 6 * u), p(W * 0.72, line), p(W * 0.4, line + 5 * u), p(W * 0.12, line), p(left + 12 * u, line + 26 * u), p(left, line + 110 * u), p(left, speed.b));

  // 8. The reel crew works along it, then it drops past the food rescue to hang the rent bill
  const typed = still($(".reels-line")), crew = all(".reels-crew li").map(still), rescue = still($(".rescue")), rent = still($(".rent")), bill = still($(".bill"));
  c.push(p(left, typed.t - 60 * u), p(left + 10 * u, typed.b - 10));
  if (small) c.push(p(left, typed.b + 30), ...crew.flatMap(m => [p(m.l + 9, m.t + 12)]), p(left, crew[3].b + 60));
  else c.push(p(W * 0.16, typed.b + 14 * u), p(W * 0.6, typed.b + 8 * u), p(W * 0.9, typed.b + 22 * u), p(right - 10 * u, typed.b + 60 * u), p(W * 0.86, crew[0].t - 34 * u), p(W * 0.6, crew[0].t - 20 * u), p(W * 0.25, crew[0].t - 26 * u), p(left + 24 * u, crew[0].t - 8 * u), p(left, crew[0].t + 90 * u));
  c.push(p(left, rescue.t), p(left, rescue.b), p(left, rent.t + 40));
  if (small) c.push(p(left, bill.t - 70), p(bill.cx, bill.t + 8), p(right, bill.t + 90), p(right, rent.b));
  else c.push(p(left + 40 * u, rent.t + 90 * u), p(W * 0.35, rent.t + 66 * u), p(bill.l + 30 * u, bill.t - 60 * u), p(bill.cx, bill.t + 14 * u), p(bill.r - 20 * u, bill.t - 40 * u), p(right, bill.t + 60 * u), p(right, rent.b));

  // 9. Departments: five strands, one rope
  const lead = still($(".lead")), duties = still($(".duties")), rows = all(".duties li").map(still);
  const split = { x: duties.cx, y: duties.t - 6 };
  if (small) c.push(p(right, duties.t - 90), p(W * 0.7, duties.t - 40), p(split.x, split.y));
  else c.push(p(right, lead.t + 60), p(right, duties.t - 130 * u), p(right - 70 * u, duties.t - 44 * u), p(split.x, split.y));
  chains.push({ points: c });
  const calm = Math.max(...rows.map(r => r.b)) + 30 * u, tight = calm + (small ? 90 : 130 * u), done = duties.b - 40 * u, turns = (done - tight) / (small ? 190 : 250 * u);
  for (let i = 0; i < 5; i++) {
    const x = rows[i].l - (small ? 9 : 14 * u), phase = (i / 5) * Math.PI * 2;
    const s: Point[] = [p(split.x, split.y, thin), p((split.x + x * 2) / 3, split.y + 26 * u, thin), p(x, duties.t + 74 * u, thin * 1.1), p(x, duties.t + 130 * u, thin * 1.1), p(x, (duties.t + 130 * u + calm) / 2, thin * 1.1), p(x, calm - 20, thin * 1.1)];
    const n = Math.max(8, Math.round(turns * 10));
    for (let j = 0; j <= n; j++) {
      const k = j / n, angle = phase + k * turns * Math.PI * 2;
      s.push(p(duties.cx + Math.sin(angle) * (small ? 15 : 27 * u), tight + (done - tight) * k, thin * (1.34 + Math.cos(angle) * 0.42)));
    }
    s.push(p(duties.cx, done + 34 * u, thin));
    chains.push({ points: s });
  }

  // 10. Down the client work, between the shop shelves, along the years
  const clients = still($(".clients")), rowA = still($(".row-a")), rowB = still($(".row-b")), career = still($(".career")), jobs = all(".jobs li").map(still);
  const f: Point[] = [p(duties.cx, done + 30 * u, thin * 1.4), p(duties.cx, lead.b - 10), p(right - 60 * u, clients.t + 46 * u), p(right, clients.t + 130 * u), p(right, clients.b)];
  const shelf = held ? rowA.b + (small ? 10 : 6) : rowB.t;
  f.push(p(right, rowA.t), p(right, rowA.b - 90 * u), p(right - 70 * u, shelf + 4), p(W * 0.72, shelf + 26 * u), p(W * 0.48, shelf + 2 * u), p(W * 0.24, shelf + 28 * u), p(left + 40 * u, shelf + 10 * u), p(left, shelf + 100 * u), p(left, rowB.b), p(left, career.t + 60));
  if (!small) jobs.forEach(job => f.push(p(left, job.t - 60 * u), p(left + 8 * u, job.b + 6 * u), p(W * 0.2, job.b + 26 * u), p(W * 0.42, job.b + 20 * u), p(W * 0.3, job.b + 34 * u), p(left + 6 * u, job.b + 44 * u)));
  const closing = still($(".closing")), woven = still($(".woven"));
  f.push(p(left, career.b - 60), p(left, closing.t + 20));
  // 11. Wound back into a portrait
  const x0 = woven.l + woven.w * 0.3, x1 = woven.l + woven.w * 0.66;
  const crown = woven.t + woven.h * 0.03;
  if (small) f.push(p(left, woven.t - 60)); else f.push(p(left, crown - 40 * u));
  f.push(p(x0, crown + 6, thin * 1.3), p((x0 + x1) / 2, crown - 6, thin), p(x1, crown + 16, 1.4));
  chains.push({ points: f });

  return {
    chains,
    dark: [agents.t, agents.b, closing.t, closing.b + 400],
    end: closing.b - vh,
    prints: prints.map(el => ({ el, at: still(el).t - vh * 0.72 })),
    weave: [woven.t + woven.h * 0.05 - vh * 0.72, Math.min(closing.b - vh, woven.b - vh * 0.9)],
  };
}
