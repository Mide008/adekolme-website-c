// src/scripts/hero3d.ts
// Decorative hero scene: a procedural steel padlock whose shackle lifts as you scroll,
// surrounded by broken rings (echoing the logo) and ember dust.
// Loaded lazily after first paint. Pauses offscreen and when the tab is hidden.
import {
  AdditiveBlending,
  AmbientLight,
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NormalBlending,
  PMREMGenerator,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  Shape,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const prefersReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth = (x: number) => x * x * (3 - 2 * x);

export function initHero3D(canvas: HTMLCanvasElement): void {
  const host = canvas.parentElement as HTMLElement;
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return; // No WebGL: the CSS glow behind the canvas is the fallback.
  }

  const small = matchMedia('(max-width: 760px)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0, 9);

  scene.add(new AmbientLight(0xffffff, 0.25));
  const key = new DirectionalLight(0xfff1e0, 1.6);
  key.position.set(4, 5, 6);
  scene.add(key);
  const glow = new PointLight(0xe06a1b, 30, 22, 1.6);
  glow.position.set(-1.5, -0.5, 3);
  scene.add(glow);

  const world = new Group();
  scene.add(world);

  /* ---- Padlock ---- */
  const steel = new MeshStandardMaterial({ color: 0xcfc9c0, metalness: 1, roughness: 0.24 });
  const darkSteel = new MeshStandardMaterial({ color: 0x2a2621, metalness: 0.9, roughness: 0.4 });
  const emberMat = new MeshStandardMaterial({ color: 0xe06a1b, emissive: 0xe06a1b, emissiveIntensity: 0.8, metalness: 0.4, roughness: 0.35 });

  const lock = new Group();
  const w = 1.9;
  const h = 1.55;
  const r = 0.3;
  const shape = new Shape();
  shape.moveTo(-w / 2 + r, -h / 2);
  shape.lineTo(w / 2 - r, -h / 2);
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  shape.lineTo(w / 2, h / 2 - r);
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  shape.lineTo(-w / 2 + r, h / 2);
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  shape.lineTo(-w / 2, -h / 2 + r);
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const bodyGeo = new ExtrudeGeometry(shape, { depth: 0.7, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 5, curveSegments: 28 });
  bodyGeo.translate(0, 0, -0.35);
  const body = new Mesh(bodyGeo, steel);
  body.position.y = -0.5;
  lock.add(body);

  // Keyway: dark disc, slot and ember ring on the front face
  const front = 0.35 + 0.07;
  const disc = new Mesh(new CylinderGeometry(0.26, 0.26, 0.05, 40), darkSteel);
  disc.rotation.x = Math.PI / 2;
  disc.position.set(0, -0.55, front);
  lock.add(disc);
  const slot = new Mesh(new BoxGeometry(0.07, 0.24, 0.06), new MeshBasicMaterial({ color: 0x050403 }));
  slot.position.set(0, -0.56, front + 0.03);
  lock.add(slot);
  const ring = new Mesh(new TorusGeometry(0.34, 0.025, 12, 64), emberMat);
  ring.position.set(0, -0.55, front + 0.01);
  lock.add(ring);

  // Shackle: arch plus two legs, grouped so it can lift and swing open
  const shackle = new Group();
  const arch = new Mesh(new TorusGeometry(0.56, 0.12, 20, 64, Math.PI), steel);
  arch.position.y = 0.3;
  shackle.add(arch);
  [-0.56, 0.56].forEach((x) => {
    const leg = new Mesh(new CylinderGeometry(0.12, 0.12, 0.5, 24), steel);
    leg.position.set(x, 0.05, 0);
    shackle.add(leg);
  });
  shackle.position.y = 0.2;
  lock.add(shackle);
  world.add(lock);

  /* ---- Rings ---- */
  const rings: Group[] = [];
  const ringMats: MeshStandardMaterial[] = [];
  [1.9, 2.4, 2.95, 3.55].forEach((rad, i) => {
    const mat = new MeshStandardMaterial({ color: 0xe06a1b, emissive: 0xe06a1b, emissiveIntensity: 0.35, metalness: 0.7, roughness: 0.28 });
    ringMats.push(mat);
    const arc = Math.PI * (1.2 + (i % 3) * 0.26);
    const g = new Group();
    g.add(new Mesh(new TorusGeometry(rad, 0.02 + i * 0.004, 16, 220, arc), mat));
    g.rotation.set(0.3 + i * 0.12, -0.25 + i * 0.1, i * 0.9);
    g.userData = { spin: (i % 2 === 0 ? 1 : -1) * (0.1 + i * 0.04), tilt: 0.04 + i * 0.01 };
    rings.push(g);
    world.add(g);
  });

  /* ---- Dust ---- */
  const count = small ? 240 : 560;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const rad = 1.6 + Math.random() * 4.4;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = rad * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th) * 0.8;
    pos[i * 3 + 2] = rad * Math.cos(ph) * 0.8;
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  const dustMat = new PointsMaterial({ color: 0xe8832f, size: 0.028, transparent: true, opacity: 0.7, depthWrite: false, blending: AdditiveBlending });
  const dust = new Points(dustGeo, dustMat);
  world.add(dust);

  const spark = new Mesh(new SphereGeometry(0.06, 16, 16), new MeshBasicMaterial({ color: 0xffb877 }));
  spark.position.set(0, -0.55, front + 0.05);
  lock.add(spark);

  function applyTheme(): void {
    const light = document.documentElement.dataset.theme === 'light';
    const ringC = new Color(light ? 0xc85a12 : 0xe06a1b);
    ringMats.forEach((m) => {
      m.color.copy(ringC);
      m.emissive.copy(ringC);
      m.emissiveIntensity = light ? 0.12 : 0.35;
    });
    steel.color.set(light ? 0xb9b2a8 : 0xcfc9c0);
    dustMat.color.set(light ? 0xb34f0e : 0xe8832f);
    dustMat.blending = light ? NormalBlending : AdditiveBlending;
    dustMat.opacity = light ? 0.55 : 0.7;
    dustMat.needsUpdate = true;
    glow.intensity = light ? 10 : 30;
    key.intensity = light ? 1.9 : 1.6;
    scene.environmentIntensity = light ? 1.1 : 0.8;
  }
  applyTheme();
  window.addEventListener('themechange', () => {
    applyTheme();
    if (!running) draw();
  });

  function resize(): void {
    const wpx = host.clientWidth;
    const hpx = host.clientHeight;
    if (!wpx || !hpx) return;
    renderer.setSize(wpx, hpx, false);
    camera.aspect = wpx / hpx;
    const wide = wpx > 900;
    const halfW = 9 * Math.tan((38 / 2) * (Math.PI / 180)) * camera.aspect;
    world.position.set(wide ? halfW * 0.66 : 0.4, wide ? 0.1 : 2.1, 0);
    world.scale.setScalar(wide ? Math.min(0.85, halfW * 0.17) : 0.5);
    camera.updateProjectionMatrix();
    if (!running) draw();
  }

  const target = { x: 0, y: 0 };
  const cur = { x: 0, y: 0 };
  window.addEventListener(
    'pointermove',
    (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true },
  );

  let running = false;
  let raf = 0;
  let last = performance.now();
  let t = 0;

  function draw(): void {
    const scrollP = Math.min(window.scrollY / Math.max(window.innerHeight * 0.9, 1), 1);
    const open = smooth(scrollP);
    // The shackle lifts and swings open as you leave the hero: access granted.
    shackle.position.y = 0.2 + open * 0.42;
    shackle.rotation.y = open * 0.9;
    shackle.position.x = open * 0.18;
    emberMat.emissiveIntensity = 0.8 + open * 1.6;
    lock.rotation.y = cur.x * 0.45 + Math.sin(t * 0.5) * 0.12;
    lock.rotation.x = cur.y * 0.2 - 0.05;
    world.rotation.y = scrollP * 0.7;
    world.rotation.x = -scrollP * 0.2;
    renderer.render(scene, camera);
  }

  function tick(now: number): void {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;
    cur.x += (target.x - cur.x) * Math.min(dt * 3, 1);
    cur.y += (target.y - cur.y) * Math.min(dt * 3, 1);
    rings.forEach((g) => {
      g.rotation.z += g.userData.spin * dt;
      g.rotation.x += Math.sin(t * 0.4 + g.userData.spin * 8) * g.userData.tilt * dt;
    });
    dust.rotation.y += dt * 0.025;
    spark.scale.setScalar(1 + Math.sin(t * 2.2) * 0.35);
    draw();
    if (running) raf = requestAnimationFrame(tick);
  }

  function start(): void {
    if (running || prefersReduced()) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  function stop(): void {
    running = false;
    cancelAnimationFrame(raf);
  }

  let visible = true;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible && !document.hidden ? start() : stop();
  }).observe(host);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : visible && start()));
  new ResizeObserver(resize).observe(host);

  resize();
  draw();
  canvas.classList.add('is-ready');
  start();
}
