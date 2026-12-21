"use client";

import { useEffect, useRef } from "react";
import { cn } from "./ui";

/**
 * The "neural field": a slowly turning cloud of points joined to their nearest neighbours,
 * a few of them in the accent colour. Three.js is loaded lazily; without WebGL only the soft glow shows,
 * and with Reduce Motion on the field is drawn once and stays still.
 */
export function NeuralField({ className, density = 1, accentShare = 0.08 }: { className?: string; density?: number; accentShare?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;
      const probe = document.createElement("canvas");
      if (!probe.getContext("webgl2") && !probe.getContext("webgl")) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      Object.assign(renderer.domElement.style, { width: "100%", height: "100%", display: "block" });

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      // Points: a soft ball, denser in the middle, a little flattened.
      const small = host.clientWidth < 640;
      const N = Math.round((small ? 520 : 900) * density);
      const pos = new Float32Array(N * 3);
      const col = new Float32Array(N * 3);
      const size = new Float32Array(N);
      const seed = new Float32Array(N);
      const white = new THREE.Color("#ecece8");
      const accent = new THREE.Color("#0ecbf7"); // --accent in globals.css
      for (let i = 0; i < N; i++) {
        const u = Math.random() * 2 - 1;
        const th = Math.random() * Math.PI * 2;
        const r = 3.2 * Math.pow(Math.random(), 0.42);
        const s = Math.sqrt(1 - u * u);
        pos[i * 3] = r * s * Math.cos(th) * 1.15;
        pos[i * 3 + 1] = r * u * 0.92;
        pos[i * 3 + 2] = r * s * Math.sin(th);
        const c = Math.random() < accentShare ? accent : white;
        col.set([c.r, c.g, c.b], i * 3);
        size[i] = Math.random() < 0.12 ? 2.6 + Math.random() * 1.6 : 1.1 + Math.random() * 1.2;
        seed[i] = Math.random() * 100;
      }

      // Lines: each point joins up to two near neighbours.
      const seg: number[] = [];
      const maxD2 = (small ? 0.62 : 0.5) ** 2;
      for (let i = 0; i < N; i++) {
        let a = -1, b = -1, da = maxD2, db = maxD2;
        for (let j = i + 1; j < N; j++) {
          const dx = pos[i * 3] - pos[j * 3], dy = pos[i * 3 + 1] - pos[j * 3 + 1], dz = pos[i * 3 + 2] - pos[j * 3 + 2];
          const d = dx * dx + dy * dy + dz * dz;
          if (d < da) { b = a; db = da; a = j; da = d; }
          else if (d < db) { b = j; db = d; }
        }
        for (const k of [a, b]) if (k >= 0) seg.push(...pos.subarray(i * 3, i * 3 + 3), ...pos.subarray(k * 3, k * 3 + 3));
      }

      const group = new THREE.Group();
      scene.add(group);

      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      pg.setAttribute("color", new THREE.BufferAttribute(col, 3));
      pg.setAttribute("size", new THREE.BufferAttribute(size, 1));
      pg.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
      const pm = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uT: { value: 0 }, uPx: { value: renderer.getPixelRatio() } },
        vertexShader: `
          attribute float size; attribute float seed; attribute vec3 color;
          uniform float uT; uniform float uPx; varying vec3 vC; varying float vA;
          void main(){
            vC = color;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float tw = 0.65 + 0.35 * sin(uT * 1.3 + seed);
            vA = tw * smoothstep(-14.0, -6.0, mv.z);
            gl_PointSize = size * uPx * (9.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          varying vec3 vC; varying float vA;
          void main(){
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            gl_FragColor = vec4(vC, vA * smoothstep(0.5, 0.15, d));
          }`,
      });
      group.add(new THREE.Points(pg, pm));

      const lg = new THREE.BufferGeometry();
      lg.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
      const lm = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, depthWrite: false });
      group.add(new THREE.LineSegments(lg, lm));

      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      const target = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        target.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
        target.y = (e.clientY / window.innerHeight - 0.5) * 0.3;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(host);
      let raf = 0;
      const t0 = performance.now();
      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) return;
        const t = still ? 0 : (performance.now() - t0) / 1000;
        pm.uniforms.uT.value = t;
        group.rotation.y = t * 0.045 + target.x * 0.6;
        group.rotation.x = Math.sin(t * 0.08) * 0.08 + target.y * 0.5;
        renderer.render(scene, camera);
        if (still) cancelAnimationFrame(raf);
      };
      frame();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        pg.dispose();
        lg.dispose();
        pm.dispose();
        lm.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [density, accentShare]);

  return (
    <div className={cn("pointer-events-none", className)} aria-hidden>
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgba(10,140,190,0.3),rgba(6,70,100,0.12)_55%,transparent)]" />
      <div ref={ref} className="absolute inset-0" />
    </div>
  );
}
