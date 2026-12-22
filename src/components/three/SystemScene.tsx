"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import {
  BoxGeometry, CatmullRomCurve3, Color, CylinderGeometry, EdgesGeometry, Fog, Group,
  IcosahedronGeometry, InstancedMesh, LineBasicMaterial, LineSegments, MeshStandardMaterial,
  Object3D, PerspectiveCamera, TorusGeometry, Vector3, type BufferGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { journeyChapterAt, journeyChapters, journeyPose, type Vec3 } from "@/lib/system-journey";
import { stationLabels as stations, type Station } from "@/lib/system-stations";

const INK = "#0e131a";
const BRASS = new Color("#d6ad78");
const BRASS_BRIGHT = new Color("#f0cf9f");
const MIST = new Color("#5d6b7c");
const STOPPED = new Color("#e0685a");
const clamp = (v: number) => Math.min(1, Math.max(0, v));

type Route = { points: Vec3[]; count: number; speed: number; spread: number; kind?: "crowd" | "check" | "noise"; size?: number };
const routes: Route[] = [
  { points: [[-34, .5, 0], [-24, .5, 0], [-15, .7, 0], [-12.5, 1, 0], [-9.5, 1.1, 1.8], [-6.9, 1.1, 3]], count: 360, speed: .075, spread: 7, kind: "crowd" },
  { points: [[-34, .5, -2], [-22, .5, -1], [-12.5, .9, -.6], [-9.6, .8, -2.6], [-6.6, .7, -3.4]], count: 22, speed: .07, spread: 2.4, kind: "crowd" },
  { points: [[1.2, 1.3, -.4], [-.8, 2.5, .8], [-3, 2.2, 2.6]], count: 34, speed: .5, spread: .35 },
  { points: [[1.2, 1.3, -.4], [-.8, 2.2, -1.8], [-3.4, 1.2, -3.2]], count: 8, speed: .32, spread: .2 },
  { points: [[-3, 1, 3.4], [.4, 1.1, 4.4], [3, 1.2, 3.7]], count: 40, speed: .3, spread: .3 },
  { points: [[-3.4, .7, -3.6], [0, .9, -4.9], [2.4, .9, -4.4]], count: 8, speed: .2, spread: .15 },
  { points: [[6.4, 1.35, 0], [11, 1.35, 0], [14, 1.35, 0], [17, 1.35, 0], [20, 1.35, 0], [24.4, 1.35, 0]], count: 16, speed: .085, spread: .16, kind: "check", size: 2.7 },
  { points: [[23.6, 1.35, 0], [28.4, 1.35, 0], [32.4, 1.35, 0]], count: 120, speed: .34, spread: 2.5, kind: "noise", size: .9 },
];
const LUT = 64;

// One seeded sequence keeps every visit, and every screenshot, the same.
function seeded(seed: number) {
  let value = seed;
  return () => { value = (value * 16807) % 2147483647; return (value - 1) / 2147483646; };
}

function buildParticles(scale: number) {
  const random = seeded(4177);
  const curves = routes.map(route => {
    const curve = new CatmullRomCurve3(route.points.map(p => new Vector3(...p)), false, "centripetal");
    const lut = new Float32Array((LUT + 1) * 3);
    for (let i = 0; i <= LUT; i += 1) curve.getPoint(i / LUT).toArray(lut, i * 3);
    return lut;
  });
  const items = routes.flatMap((route, index) => Array.from({ length: Math.max(4, Math.round(route.count * (route.kind === "check" ? 1 : scale))) }, (_, n) => ({
    route: index, lut: curves[index], phase: random(), speed: route.speed * (.78 + random() * .44),
    side: (random() - .5) * 2, up: (random() - .5) * 2, size: (.052 + random() * .034) * (route.size ?? 1),
    // One in four AI drafts fails the schema check, so the gate visibly works.
    fails: route.kind === "check" && n % 4 === 1,
  })));
  // Requests in the AI corridor are evenly spaced so the gates read clearly.
  const checks = items.filter(item => routes[item.route].kind === "check");
  checks.forEach((item, i) => { item.phase = i / checks.length; item.speed = routes[item.route].speed; });
  return items;
}

function Traffic({ scale }: { scale: number }) {
  const mesh = useRef<InstancedMesh>(null);
  const items = useMemo(() => buildParticles(scale), [scale]);
  const helper = useMemo(() => new Object3D(), []);
  const color = useMemo(() => new Color(), []);
  const geometry = useMemo(() => new IcosahedronGeometry(1, 1), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(({ clock }) => {
    const target = mesh.current;
    if (!target) return;
    const time = clock.elapsedTime;
    items.forEach((item, i) => {
      const route = routes[item.route];
      const t = (item.phase + time * item.speed) % 1;
      const at = t * LUT;
      const base = Math.min(LUT - 1, Math.floor(at));
      const mix = at - base;
      const j = base * 3;
      let x = item.lut[j] + (item.lut[j + 3] - item.lut[j]) * mix;
      let y = item.lut[j + 1] + (item.lut[j + 4] - item.lut[j + 1]) * mix;
      let z = item.lut[j + 2] + (item.lut[j + 5] - item.lut[j + 2]) * mix;
      let size = item.size * Math.min(1, t * 9, (1 - t) * 12);
      color.copy(BRASS);
      if (route.kind === "crowd") {
        // A loose crowd that narrows to pass through the door.
        const width = route.spread * Math.max(.09, 1 - t * 1.55);
        z += item.side * width;
        y += Math.abs(Math.sin(time * 3.2 + item.phase * 40)) * .14 * (1 - t);
        color.lerpColors(MIST, BRASS_BRIGHT, clamp(t * 1.9 - .5));
      } else if (route.kind === "noise") {
        const width = route.spread * (1 - t) * .62;
        const jitter = Math.sin(time * 7 + item.phase * 60) * .22 * (1 - t);
        z += item.side * width + jitter;
        y += item.up * width * .55;
        color.lerpColors(MIST, BRASS, t);
      } else if (route.kind === "check") {
        const past = clamp((x - 17) / 1.5);
        z += item.side * route.spread;
        if (x < 14) color.lerpColors(MIST, BRASS_BRIGHT, clamp((x - 10) / 4));
        else color.copy(BRASS_BRIGHT);
        if (item.fails && past > 0) {
          // It drops out of the corridor and fades: it never reaches review.
          x = 17 + past * .35;
          y -= past * past * 1.25;
          z += past * .7;
          color.copy(STOPPED);
          size *= 1 - past * past;
        }
      } else {
        z += item.side * route.spread;
        y += item.up * route.spread * .5;
      }
      helper.position.set(x, y, z);
      helper.scale.setScalar(Math.max(.0001, size));
      helper.updateMatrix();
      target.setMatrixAt(i, helper.matrix);
      target.setColorAt(i, color);
    });
    target.instanceMatrix.needsUpdate = true;
    if (target.instanceColor) target.instanceColor.needsUpdate = true;
  });
  return <instancedMesh ref={mesh} args={[geometry, undefined, items.length]} frustumCulled={false}><meshBasicMaterial toneMapped={false} /></instancedMesh>;
}

function stationParts(station: Station): { geometry: BufferGeometry; y: number }[] {
  const [w, h, d] = station.size;
  if (station.shape === "gate") {
    const post = .16;
    return [
      { geometry: new BoxGeometry(w, h, post).translate(0, 0, d / 2), y: h / 2 },
      { geometry: new BoxGeometry(w, h, post).translate(0, 0, -d / 2), y: h / 2 },
      { geometry: new BoxGeometry(w, post, d + post), y: h },
    ];
  }
  if (station.shape === "store") {
    const layer = h / 3;
    return [0, 1, 2].map(i => ({ geometry: new CylinderGeometry(w, w, layer * .84, 40), y: layer * (i + .5) }));
  }
  if (station.shape === "ring") return [0, 1, 2].map(i => ({ geometry: new TorusGeometry(w - i * .06, .1, 10, 56).rotateX(Math.PI / 2), y: (i - 1) * .34 }));
  if (station.shape === "core") return [{ geometry: new IcosahedronGeometry(w, 0), y: 0 }];
  if (station.shape === "door") return [{ geometry: new IcosahedronGeometry(w, 1), y: 0 }];
  if (station.shape === "disc") return [{ geometry: new CylinderGeometry(w, w, h, 48).rotateZ(Math.PI / 2), y: 0 }];
  return [{ geometry: new RoundedBoxGeometry(w, h, d, 3, .12), y: h / 2 }];
}

function lightStation(body: MeshStandardMaterial, edge: LineBasicMaterial, value: number, time: number) {
  body.emissiveIntensity = value * (.13 + Math.sin(time * 2.2) * .025);
  edge.color.lerpColors(MIST, BRASS_BRIGHT, value);
  edge.opacity = .38 + value * .5;
}

function StationModel({ station, lit }: { station: Station; lit: RefObject<string[]> }) {
  const group = useRef<Group>(null);
  const parts = useMemo(() => stationParts(station).map(part => ({ ...part, edges: new EdgesGeometry(part.geometry, station.shape === "ring" || station.shape === "door" ? 1 : 28) })), [station]);
  const body = useMemo(() => new MeshStandardMaterial({ color: "#2a3646", roughness: .55, metalness: .08, transparent: true, opacity: station.shape === "core" || station.shape === "disc" ? .72 : .93, emissive: BRASS, emissiveIntensity: 0 }), [station]);
  const edge = useMemo(() => new LineBasicMaterial({ color: MIST, transparent: true, opacity: .5 }), []);
  useEffect(() => () => { parts.forEach(part => { part.geometry.dispose(); part.edges.dispose(); }); body.dispose(); edge.dispose(); }, [parts, body, edge]);
  const level = useRef(0);
  useFrame(({ clock }, delta) => {
    const goal = lit.current.includes(station.id) ? 1 : 0;
    level.current += (goal - level.current) * Math.min(1, delta * 4);
    const value = level.current;
    lightStation(body, edge, value, clock.elapsedTime);
    if (group.current && (station.shape === "core" || station.shape === "door" || station.shape === "ring")) group.current.rotation.y = clock.elapsedTime * (station.shape === "ring" ? .5 : .32);
    if (group.current && station.shape === "disc") group.current.rotation.x = clock.elapsedTime * .6;
  });
  return <group position={station.at}><group ref={group}>
    {parts.map((part, i) => <group key={i} position={[0, part.y, 0]}>
      <mesh geometry={part.geometry} material={body} />
      <primitive object={new LineSegments(part.edges, edge)} />
    </group>)}
  </group></group>;
}

// Twelve symbols on the watchlist. Each lifts once per second, never more.
function Watchlist() {
  const mesh = useRef<InstancedMesh>(null);
  const helper = useMemo(() => new Object3D(), []);
  const color = useMemo(() => new Color(), []);
  const geometry = useMemo(() => new RoundedBoxGeometry(.86, .14, .78, 2, .05), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    for (let i = 0; i < 12; i += 1) {
      const beat = (clock.elapsedTime + 1 - (i % 3) * .05) % 1;
      const pulse = Math.exp(-beat * 5);
      helper.position.set(37 + (i % 3), .3 + pulse * .16, -1.45 + Math.floor(i / 3) * .97);
      helper.updateMatrix();
      mesh.current.setMatrixAt(i, helper.matrix);
      mesh.current.setColorAt(i, color.lerpColors(MIST, BRASS_BRIGHT, .12 + pulse * .88));
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  });
  return <instancedMesh ref={mesh} args={[geometry, undefined, 12]} frustumCulled={false}><meshStandardMaterial roughness={.4} metalness={.25} /></instancedMesh>;
}

// The batch gate releases one pulse a second toward the watchlist.
function Pulse() {
  const group = useRef<Group>(null);
  const material = useRef<MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime % 1;
    if (group.current) { group.current.position.set(32.7 + t * 3.4, 1.35 - t * t * .95, 0); group.current.scale.setScalar(.35 + (1 - t) * .85); }
    if (material.current) material.current.opacity = Math.min(1, t * 8) * (1 - t);
  });
  return <group ref={group}><mesh rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[.9, .045, 8, 48]} /><meshStandardMaterial ref={material} color="#f0cf9f" emissive="#d6ad78" emissiveIntensity={1} transparent /></mesh></group>;
}

type SceneProps = { progress: MotionValue<number>; labels: RefObject<(HTMLSpanElement | null)[]>; compact: boolean; onReady: () => void };
function World({ progress, labels, compact, onReady }: SceneProps) {
  const lit = useRef<string[]>(journeyChapters[0].lit);
  const pose = useMemo(() => ({ camera: [0, 0, 0] as Vec3, target: [0, 0, 0] as Vec3 }), []);
  const point = useMemo(() => new Vector3(), []);
  const look = useMemo(() => new Vector3(), []);
  const size = useThree(state => state.size);
  const first = useRef(true);

  useFrame(({ camera: active, scene }) => {
    const camera = active as PerspectiveCamera;
    const value = progress.get();
    const chapter = journeyChapterAt(value);
    lit.current = journeyChapters[chapter].lit;
    journeyPose(value, pose);
    look.set(...pose.target);
    camera.position.set(...pose.camera);
    // Narrow screens stand further back so every station stays in frame.
    if (compact) camera.position.sub(look).multiplyScalar(pose.camera[1] > 12 ? 1.45 : 1.85).add(look);
    camera.lookAt(look);
    const wide = pose.camera[1] > 12;
    if (scene.fog instanceof Fog) { const far = clamp((pose.camera[1] - 9.6) / 5.4); scene.fog.near = (compact ? 32 : 20) + far * 44; scene.fog.far = (compact ? 78 : 52) + far * 90; }
    // Shift the picture beside the copy on desktop and above it on phones.
    if (compact) camera.setViewOffset(size.width, size.height, 0, size.height * .12, size.width, size.height);
    else camera.setViewOffset(size.width, size.height, -size.width * (wide ? .16 : .2), -size.height * .02, size.width, size.height);
    camera.updateMatrixWorld();
    stations.forEach((station, i) => {
      const element = labels.current[i];
      if (!element) return;
      const top = station.shape === "ring" || station.shape === "core" || station.shape === "door" || station.shape === "disc" ? station.at[1] + (station.lift ?? 1) : station.size[1] + .42;
      point.set(station.at[0], top, station.at[2]).project(camera);
      const x = (point.x + 1) / 2 * size.width;
      const y = (1 - point.y) / 2 * size.height;
      // Labels show for the lit stations only. The overview has none: it is a picture.
      const shown = !wide && lit.current.includes(station.id) && point.z < 1;
      element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      element.dataset.shown = String(shown);
    });
    if (first.current) { first.current = false; onReady(); }
  });

  return <>
    <fog attach="fog" args={[INK, 16, 46]} />
    <hemisphereLight args={["#c9d6e6", "#10151c", 1.15]} />
    <directionalLight position={[-6, 12, 9]} intensity={1.9} color="#ffe9cc" />
    <directionalLight position={[14, 6, -12]} intensity={.9} color="#7f9ccc" />
    <gridHelper args={[220, 220, "#2b3643", "#19212b"]} position={[8, -.01, 0]} />
    {stations.map(station => <StationModel key={station.id} station={station} lit={lit} />)}
    <Traffic scale={compact ? .5 : 1} />
    <Pulse />
    <Watchlist />
  </>;
}

export default function SystemScene({ visible, ...props }: SceneProps & { visible: boolean }) {
  return <Canvas
    frameloop={visible ? "always" : "never"}
    dpr={[1, props.compact ? 1.5 : 1.75]}
    gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    camera={{ fov: 38, near: .5, far: 220, position: [-30.5, 7.4, 13.5] }}
    onCreated={({ gl }) => { gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production"; }}
  ><World {...props} /></Canvas>;
}
