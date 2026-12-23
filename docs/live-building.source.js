import * as THREE from 'three'

const FLOORS = 9, NX = 6, NZ = 4, ZONES = FLOORS * NX * NZ
const $ = id => document.getElementById(id)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------- data: simulated sensors ----------
const temp = new Float32Array(ZONES), shown = new Float32Array(ZONES), latest = new Map()
for (let i = 0; i < ZONES; i++) temp[i] = shown[i] = 22 + Math.sin(i * 1.7) * 1.4
let rate = 400, hot = -1, hotUntil = 0, received = 0, drawn = 0
const history = Array.from({ length: FLOORS }, () => [])

function message() {
  const z = Math.random() * ZONES | 0
  const target = z === hot ? 31 : 22 + Math.sin(z * 1.7) * 1.4
  temp[z] += (target - temp[z]) * 0.25 + (Math.random() - 0.5) * 0.35
  latest.set(z, temp[z])              // a newer reading replaces the older one
  received++
}

// ---------- scene ----------
const canvas = $('c')
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 200)
scene.add(new THREE.HemisphereLight(0xffffff, 0x9fb3b0, 2.1))
const sun = new THREE.DirectionalLight(0xffffff, 1.7); sun.position.set(8, 14, 6); scene.add(sun)

const world = new THREE.Group(); scene.add(world)
const cells = new THREE.InstancedMesh(new THREE.BoxGeometry(0.94, 0.56, 0.94), new THREE.MeshStandardMaterial({ roughness: 0.62 }), ZONES)
const m = new THREE.Matrix4(), col = new THREE.Color()
const pos = z => { const f = z / (NX * NZ) | 0, r = z % (NX * NZ); return [(r % NX) - (NX - 1) / 2, f * 0.86, (r / NX | 0) - (NZ - 1) / 2, f] }
for (let z = 0; z < ZONES; z++) { const [x, y, zz] = pos(z); cells.setMatrixAt(z, m.makeTranslation(x, y, zz)) }
world.add(cells)
const slab = new THREE.InstancedMesh(new THREE.BoxGeometry(NX + 0.2, 0.07, NZ + 0.2), new THREE.MeshStandardMaterial({ color: 0xdfe8e5, roughness: 0.9 }), FLOORS + 1)
for (let f = 0; f <= FLOORS; f++) slab.setMatrixAt(f, m.makeTranslation(0, f * 0.86 - 0.43, 0))
world.add(slab)
const ground = new THREE.Mesh(new THREE.CircleGeometry(5.6, 72), new THREE.MeshStandardMaterial({ color: 0xcfdcd8, roughness: 1 }))
ground.rotation.x = -Math.PI / 2; ground.position.y = -0.5; world.add(ground)
const ring = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(NX + 0.5, 0.86, NZ + 0.5)), new THREE.LineBasicMaterial({ color: 0x0d2f3a }))
world.add(ring)

const stops = [[19, 0x2f7f9e], [22, 0x7fc3b4], [25, 0xf2d27a], [31, 0xd9482b]].map(([t, c]) => [t, new THREE.Color(c)])
function paint(z) {
  const t = shown[z]; let i = 0
  while (i < stops.length - 2 && t > stops[i + 1][0]) i++
  const [a, ca] = stops[i], [b, cb] = stops[i + 1]
  cells.setColorAt(z, col.lerpColors(ca, cb, Math.min(1, Math.max(0, (t - a) / (b - a)))))
}
for (let z = 0; z < ZONES; z++) paint(z)

// ---------- once a second: apply the newest values, repaint only real changes ----------
let floor = 4
function flush() {
  if (hot >= 0 && performance.now() > hotUntil) hot = -1
  let n = 0
  for (const [z, v] of latest) if (Math.abs(v - shown[z]) >= 0.25) { shown[z] = v; paint(z); n++ }
  latest.clear(); drawn = n
  if (n) cells.instanceColor.needsUpdate = true
  $('in').textContent = received.toLocaleString('en'); $('out').textContent = n
  received = 0
  for (let f = 0; f < FLOORS; f++) { let s = 0; for (let i = 0; i < NX * NZ; i++) s += shown[f * NX * NZ + i]; history[f].push(s / (NX * NZ)); if (history[f].length > 40) history[f].shift() }
  panel(); dirty = true
}
function panel() {
  const s = f => shown.subarray(f * NX * NZ, (f + 1) * NX * NZ)
  const v = s(floor), max = Math.max(...v), h = history[floor]
  $('fl').textContent = 'Floor ' + (floor + 1)
  $('avg').textContent = (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) + '\u00b0C'
  $('max').textContent = max.toFixed(1) + '\u00b0C'
  $('st').textContent = max > 27 ? 'One zone is too warm. Check its cooling.' : 'All zones are in range.'
  $('st').className = max > 27 ? 'bad' : ''
  const lo = Math.min(...h) - 0.3, hi = Math.max(...h) + 0.3
  $('line').setAttribute('points', h.map((y, i) => `${(i / 39 * 240).toFixed(1)},${(52 - (y - lo) / (hi - lo) * 44).toFixed(1)}`).join(' '))
  ring.position.y = floor * 0.86
}

// ---------- input ----------
let yaw = 0.62, pitch = 0.42, drag = null, moved = 0, dirty = true, idle = 0
const ray = new THREE.Raycaster(), pt = new THREE.Vector2()
canvas.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; moved = 0; canvas.setPointerCapture(e.pointerId) })
canvas.addEventListener('pointermove', e => {
  if (!drag) return
  const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; moved += Math.abs(dx) + Math.abs(dy)
  yaw -= dx * 0.007; pitch = Math.min(1.1, Math.max(0.08, pitch + dy * 0.005)); drag = [e.clientX, e.clientY]; idle = performance.now(); dirty = true
})
canvas.addEventListener('pointerup', e => {
  drag = null; if (moved > 6) return
  const r = canvas.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1)
  ray.setFromCamera(pt, camera); const hit = ray.intersectObject(cells)[0]
  if (hit) pick(pos(hit.instanceId)[3])
})
// the outer zone on this floor that is nearest to the viewer, so the fault is always in sight
function facing() {
  let best = 0, d = -1e9
  for (let i = 0; i < NX * NZ; i++) { const z = floor * NX * NZ + i, [x, , zz] = pos(z), s = Math.sin(yaw + 0.25) * x + Math.cos(yaw + 0.25) * zz; if (s > d) { d = s; best = z } }
  return best
}
function pick(f) { floor = Math.min(FLOORS - 1, Math.max(0, f)); panel(); dirty = true }
$('up').onclick = () => pick(floor + 1); $('dn').onclick = () => pick(floor - 1)
$('rate').oninput = e => { rate = +e.target.value; $('rv').textContent = rate.toLocaleString('en') + ' a second' }
$('fault').onclick = () => { hot = facing(); hotUntil = performance.now() + 14000; for (let i = 0; i < 14; i++) { temp[hot] += (31 - temp[hot]) * 0.25 } latest.set(hot, temp[hot]) }

function size() {
  const w = canvas.clientWidth, h = canvas.clientHeight
  renderer.setSize(w, h, false); camera.aspect = w / h
  dist = 29 * Math.max(1, 0.9 / camera.aspect); camera.updateProjectionMatrix(); dirty = true
}
let dist = 29; new ResizeObserver(size).observe(canvas); size()

let last = performance.now(), owed = 0
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now
  owed += rate * dt; while (owed >= 1) { message(); owed-- }
  if (!calm && !drag && now - idle > 2500) { yaw += dt * 0.09; dirty = true }
  if (dirty) {
    camera.position.set(Math.sin(yaw) * Math.cos(pitch) * dist, 3.2 + Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist)
    camera.lookAt(0, 3.2, 0); renderer.render(scene, camera); dirty = false
  }
  requestAnimationFrame(frame)
}
setInterval(flush, 1000); flush(); requestAnimationFrame(frame)
