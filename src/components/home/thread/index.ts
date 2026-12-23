import { createCord, ribbon, sample } from "./cord";
import { plan, type Plan } from "./path";

const NS = "http://www.w3.org/2000/svg";

/** Starts the thread and returns a function that removes it again. */
export function startThread(root: HTMLElement, held: boolean, moving: boolean) {
  let map: Plan | undefined;
  let alive = true;
  let relay: () => void = () => {};
  const wallScene = root.querySelector<HTMLElement>(".wall")!, systemScene = root.querySelector<HTMLElement>(".system")!, woven = root.querySelector<HTMLElement>(".woven")!;
  const travelled = (el: HTMLElement) => Math.min(Math.max(0, -el.getBoundingClientRect().top), Math.max(0, el.offsetHeight - window.innerHeight));
  const shifts = (): [number, number] => (held ? [window.innerWidth >= 900 ? travelled(wallScene) : 0, travelled(systemScene)] : [0, 0]);

  // Less motion, or no WebGL2: the finished thread as a plain drawing.
  const svg = document.createElementNS(NS, "svg");
  function drawing() {
    map = plan(root, held, shifts());
    svg.replaceChildren();
    svg.setAttribute("class", "thread-flat");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", String(root.clientWidth));
    svg.setAttribute("height", String(root.offsetHeight));
    for (const chain of map.chains) {
      if (held && chain.points[0].t) continue;
      const points = sample(chain.points, 0);
      const dark = map.dark, isPale = (y: number) => (y > dark[0] && y < dark[1]) || y > dark[2];
      for (let i = 0; i < points.length; ) {
        const pale = isPale(points[i].y);
        let j = i;
        while (j < points.length && isPale(points[j].y) === pale) j++;
        const line = document.createElementNS(NS, "polyline");
        line.setAttribute("points", points.slice(i, j + 1).map(q => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" "));
        line.setAttribute("stroke-width", (points[Math.floor((i + j) / 2)].w * 2).toFixed(1));
        if (pale) line.setAttribute("class", "pale");
        svg.append(line);
        i = j;
      }
    }
    if (!svg.isConnected) root.append(svg);
  }

  const canvas = document.createElement("canvas");
  canvas.className = "thread";
  canvas.setAttribute("aria-hidden", "true");
  let cord: ReturnType<typeof createCord> = null;
  if (moving) try { cord = createCord(canvas); } catch { cord = null; }

  let timer = 0, w0 = 0, h0 = 0;
  const watch = new ResizeObserver(() => {
    if (root.clientWidth === w0 && Math.abs(root.offsetHeight - h0) < 2) return;
    w0 = root.clientWidth; h0 = root.offsetHeight;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { if (alive) relay(); }, 120);
  });

  if (!cord) {
    const relayFlat = () => drawing();
    drawing();
    relay = relayFlat;
    watch.observe(root);
    return Object.assign(() => { alive = false; watch.disconnect(); window.clearTimeout(timer); svg.remove(); }, { relay });
  }

  const pen = cord;
  root.append(canvas);
  const extra = 110;
  const page = () => window.scrollY - (root.getBoundingClientRect().top + window.scrollY);
  let H = 0, ratio = 1, W = 0, reached = page() > 40 ? page() : -window.innerHeight * 0.8, key = "", was = 0, frameId = 0;
  const swung = new WeakSet<HTMLElement>();

  function lay() {
    const small = window.innerWidth < 900, h = window.innerHeight + extra * 2;
    W = root.clientWidth;
    ratio = small ? Math.min(window.devicePixelRatio, 2) : Math.min(window.devicePixelRatio, 1.75, Math.max(1, Math.sqrt(3.1e6 / (W * h))));
    map = plan(root, held, shifts());
    const data: number[] = [];
    const reach = window.innerHeight * 0.8;
    map.chains.forEach((chain, i) => ribbon(data, sample(chain.points, reach, i ? -1e9 : -reach)));
    pen.path(data);
    if (h !== H || canvas.width !== Math.round(W * ratio)) {
      H = h;
      pen.size(W, H, ratio);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    }
    key = "";
  }

  function tick(now: number) {
    if (!alive) return;
    frameId = requestAnimationFrame(tick);
    if (!map || document.hidden || pen.lost()) return;
    const dt = Math.min(0.05, (now - was) / 1000);
    was = now;
    const y = page(), vh = window.innerHeight;
    // It arrives a little after you do, and it never climbs back up.
    let to = y + vh * 0.25 * (1 - Math.min(1, Math.max(0, y / (vh * 0.7))));
    if (y >= map.end - 4) to = map.end + vh;
    if (to > reached) {
      reached = Math.max(reached, to - vh * 1.6);
      reached += (to - reached) * (1 - Math.exp(-dt * (reached < 0 ? 1.7 : 5)));
      if (to - reached < 0.4) reached = to;
    }
    for (const print of map.prints) if (reached > print.at && !swung.has(print.el)) { swung.add(print.el); print.el.dataset.hung = "true"; }
    const k = Math.min(1, Math.max(0, (reached - map.weave[0]) / Math.max(1, map.weave[1] - map.weave[0])));
    const shift = shifts();
    const next = `${y.toFixed(1)} ${reached.toFixed(1)} ${shift[0].toFixed(1)} ${shift[1].toFixed(1)}`;
    if (next === key) return;
    key = next;
    woven.style.setProperty("--woven", `${(100 - k * 100).toFixed(2)}%`);
    canvas.style.transform = `translate3d(0,${y - extra}px,0)`;
    pen.draw(y - extra, reached, shift, map.dark, W < 900 ? 0.6 : 1);
  }

  relay = lay;
  lay();
  watch.observe(root);
  frameId = requestAnimationFrame(now => { was = now; tick(now); });
  return Object.assign(() => {
    alive = false;
    cancelAnimationFrame(frameId);
    watch.disconnect();
    window.clearTimeout(timer);
    canvas.remove();
    pen.end();
    woven.style.removeProperty("--woven");
  }, { relay });
}

