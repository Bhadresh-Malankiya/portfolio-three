"use client";

import { useEffect, useRef } from "react";
import { fragment, vertex } from "./water";

type Key = { at: number; depth: number; x: number; y: number; size: number; show: number };

/**
 * Draws the sea and reads the page for its state:
 * [data-depth] sets how deep the water is at that point, [data-diver="x,y,size"] where the diver swims beside it,
 * [data-cross="down|up"] a tall section in which the waterline travels past.
 */
export default function Sea({ fixed }: { fixed?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const gauge = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const gl = el.getContext("webgl", { antialias: false, powerPreference: "high-performance" });
    if (!gl) { document.documentElement.dataset.flat = "true"; return; }
    const make = (type: number, source: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, source); gl.compileShader(s); return s; };
    const program = gl.createProgram()!;
    gl.attachShader(program, make(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, make(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const spot = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(spot);
    gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(["r", "t", "D", "L", "M", "bed", "V", "lamp", "tap"].map(name => [name, gl.getUniformLocation(program, name)]));

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(max-width: 899px)").matches;
    let keys: Key[] = [], down = { top: -1, end: 0 }, up = { top: Infinity, end: Infinity }, w = 1, h = 1, scale = phone ? 0.8 : 1;
    const taps = [[0.1, -0.12, 1.2], [-0.62, 0.2, 2.6], [0.7, 0.3, 3.4], [0, 9, 90]];
    let next = 3, frame = 0, clock = 0, last = 0, slow = 0, drawn = 0;
    const pointer = { x: 0.4, y: -0.3, live: 0 }, lamp = { x: 0.6, y: -0.3 }, now = { depth: -1, x: 0.8, y: 0, size: 1, show: 0 };

    const measure = () => {
      w = window.innerWidth; h = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, phone ? 1.25 : 1) * scale;
      el.width = Math.round(w * ratio); el.height = Math.round(h * ratio);
      gl.viewport(0, 0, el.width, el.height);
      const y = window.scrollY;
      const place = (node: Element) => { const r = node.getBoundingClientRect(); return { top: r.top + y, end: r.bottom + y }; };
      keys = [...document.querySelectorAll<HTMLElement>("[data-depth]")].map(node => {
        const p = place(node), [x, dy, size] = ((phone && node.dataset.diverPhone) || node.dataset.diver || "").split(",").map(Number);
        return { at: p.top, depth: Number(node.dataset.depth), x: x || 0, y: dy || 0, size: size || 1, show: Number.isFinite(x) && (node.dataset.diver || node.dataset.diverPhone) && !(phone && !node.dataset.diverPhone) ? 1 : 0 };
      });
      const a = document.querySelector("[data-cross='down']"), b = document.querySelector("[data-cross='up']");
      if (a) { const p = place(a); down = { top: p.top, end: p.end - h }; }
      if (b) { const p = place(b); up = { top: p.top - h * 0.55, end: p.end - h * 1.25 }; }
      drawn = 0;
    };

    const smooth = (v: number) => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); };
    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      if (document.hidden) return;
      const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
      last = time;
      if (calm && drawn > 2 && Math.abs(window.scrollY - (now as { sy?: number }).sy!) < 1) return;
      clock += calm ? 0 : dt;
      // A slow machine gets fewer pixels instead of fewer frames.
      if (drawn > 20 && dt > 0.028) { if (++slow > 24 && scale > 0.4) { scale *= 0.75; slow = 0; measure(); } } else if (slow > 0) slow -= 0.5;
      drawn++;
      const y = window.scrollY, mid = y + h * 0.55;
      (now as { sy?: number }).sy = y;
      let L = 1.3, M = 0, depth = fixed ?? 0;
      if (fixed !== undefined) depth = fixed + Math.min(0.5, (y / Math.max(1, document.documentElement.scrollHeight - h)) * 0.4);
      else {
        let i = 0;
        while (i < keys.length - 1 && keys[i + 1].at <= mid) i++;
        const a = keys[i], b = keys[i + 1] ?? a;
        const k = smooth((mid - a.at) / Math.max(1, b.at - a.at));
        depth = a.depth + (b.depth - a.depth) * k;
        // The diver holds its place beside a section and swims to the next one near the end of it.
        const g = smooth(((mid - a.at) / Math.max(1, b.at - a.at) - 0.72) / 0.28);
        const mix = (p: number, q: number) => p + (q - p) * g;
        const soft = 1 - Math.exp(-dt * 3.2);
        const goal = { x: mix(a.x, b.x), y: mix(a.y, b.y), size: mix(a.size, b.size), show: mix(a.show, b.show) };
        now.x += (goal.x - now.x) * soft; now.y += (goal.y - now.y) * soft; now.size += (goal.size - now.size) * soft; now.show += (goal.show - now.show) * soft;
        if (y < down.end) L = -0.12 + smooth((y - down.top - h * 0.12) / Math.max(1, down.end - down.top - h * 0.12)) * 1.4;
        if (y > up.top) { const k2 = smooth((y - up.top) / Math.max(1, up.end - up.top)); L = 1.3 - smooth((k2 - 0.52) / 0.48) * 1.45; M = 1; depth *= 1 - smooth(k2 * 1.75); now.show *= 1 - k2; }
      }
      now.depth = now.depth < 0 || calm ? depth : now.depth + (depth - now.depth) * (1 - Math.exp(-dt * 6));
      const ax = w / h, px = now.x * ax * 0.5, py = now.y * 0.5;
      const aim = pointer.live > 0 ? { x: pointer.x, y: pointer.y } : { x: px + (now.x > 0 ? -0.7 : 0.7), y: py - 0.28 };
      const lag = 1 - Math.exp(-dt * 2.4);
      lamp.x += (aim.x - lamp.x) * lag; lamp.y += (aim.y - lamp.y) * lag;
      for (const tap of taps) tap[2] += calm ? 0 : dt;
      gl.uniform2f(u.r, el.width, el.height);
      gl.uniform1f(u.t, clock + 4); gl.uniform1f(u.D, now.depth); gl.uniform1f(u.L, L); gl.uniform1f(u.M, M);
      gl.uniform1f(u.bed, smooth((now.depth - 0.86) / 0.12));
      gl.uniform4f(u.V, px, py + (calm ? 0 : Math.sin(clock * 0.5) * 0.012), now.size * (phone ? 0.62 : 1), now.show);
      gl.uniform2f(u.lamp, lamp.x, lamp.y);
      gl.uniform3fv(u.tap, taps.flat());
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (gauge.current) {
        const metres = L < 0.2 ? 0 : Math.round((now.depth * now.depth * 1400 + now.depth * 600) / 5) * 5;
        const text = `${metres.toLocaleString("en-US")} m`;
        if (gauge.current.textContent !== text) gauge.current.textContent = text;
        document.documentElement.style.setProperty("--deep", now.depth.toFixed(3));
      }
      document.documentElement.dataset.air = L < 0.55 && y > up.top ? "morning" : L < 0.93 ? "dusk" : "water";
    };

    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; pointer.live = 1; pointer.x = (e.clientX - w / 2) / h; pointer.y = -(e.clientY / h - 0.5); };
    const press = (e: PointerEvent) => { taps[next] = [(e.clientX - w / 2) / h, -(e.clientY / h - 0.5), 0]; next = (next + 1) % 4; };
    measure();
    document.fonts.ready.then(measure);
    el.dataset.on = "";
    frame = requestAnimationFrame(draw);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", press); delete document.documentElement.dataset.air; };
  }, [fixed]);

  return (
    <>
      <canvas ref={canvas} className="sea" aria-hidden="true" />
      {fixed === undefined && <p className="gauge" aria-hidden="true"><i /><span ref={gauge}>0 m</span></p>}
    </>
  );
}
