"use client";

import { useEffect, useRef } from "react";

/**
 * Page-wide animated background: a gold network globe with travelling
 * "meteor" arcs from Davao City to client cities, location pings where they
 * land, a soft atmosphere, faint stars and the odd shooting star.
 *
 * The canvas is fixed to the viewport, so the globe stays with the visitor
 * all the way to the footer. At the top of the page it wraps the hero photo
 * (the element with id "hero-globe-anchor"); as the visitor scrolls it glides
 * to the side, grows and dims so it sits behind the content. Scrolling also
 * spins it a little.
 *
 * Drawn at the screen's pixel density for sharp lines. Pauses in hidden tabs
 * and stays still for visitors who prefer reduced motion.
 */

type V3 = [number, number, number];

const GOLD = "45, 100%, 72%";
const GOLD_SOFT = "45, 70%, 66%";

// [lat, lon] in degrees
const HOME: [number, number] = [7.07, 125.61]; // Davao City
const CITIES: [number, number][] = [
  [34.05, -118.24], // Los Angeles
  [40.71, -74.0], // New York
  [43.65, -79.38], // Toronto
  [41.88, -87.63], // Chicago
  [51.5, -0.12], // London
  [52.52, 13.4], // Berlin
  [48.86, 2.35], // Paris
  [-33.87, 151.2], // Sydney
  [-37.81, 144.96], // Melbourne
  [-27.47, 153.03], // Brisbane
  [-36.85, 174.76], // Auckland
  [1.35, 103.82], // Singapore
  [35.68, 139.69], // Tokyo
  [25.2, 55.27], // Dubai
];

const toVec = ([lat, lon]: [number, number]): V3 => {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
};

const slerp = (a: V3, b: V3, t: number): V3 => {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const om = Math.acos(dot);
  if (om < 1e-4) return a;
  const so = Math.sin(om);
  const k1 = Math.sin((1 - t) * om) / so;
  const k2 = Math.sin(t * om) / so;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Arc = { a: V3; b: V3; h: number; start: number; dur: number; landed: boolean };
type Ping = { p: V3; start: number; dur: number };
type Meteor = { x: number; y: number; dx: number; dy: number; len: number; speed: number; start: number; dur: number };

export default function SiteGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 640;

    // Points spread evenly over a sphere (Fibonacci lattice)
    const N = small ? 380 : 620;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts: V3[] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }

    // Join each point to its near neighbours
    const links: number[] = [];
    const maxD2 = 15.9 / N;
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = pts[i][0] - pts[j][0];
        const dy = pts[i][1] - pts[j][1];
        const dz = pts[i][2] - pts[j][2];
        if (dx * dx + dy * dy + dz * dz < maxD2) links.push(i, j);
      }
    }

    // A few brighter nodes that breathe
    const hot = new Map<number, number>();
    while (hot.size < 18) hot.set(Math.floor(Math.random() * N), Math.random() * Math.PI * 2);

    const home = toVec(HOME);
    const cities = CITIES.map(toVec);

    // Faint background stars
    const stars = Array.from({ length: small ? 70 : 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.3 + Math.random() * 0.9,
      ph: Math.random() * Math.PI * 2,
      sp: 0.0006 + Math.random() * 0.0012,
    }));

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Gentle pointer parallax
    let tiltX = 0, tiltY = 0, targetX = 0, targetY = 0;
    const onMove = (e: PointerEvent) => {
      targetY = (e.clientX / window.innerWidth - 0.5) * 0.3;
      targetX = (e.clientY / window.innerHeight - 0.5) * 0.2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Scrolling spins the globe a little
    let lastScroll = window.scrollY;
    let spin = 0;
    const onScroll = () => {
      const y = window.scrollY;
      spin += (y - lastScroll) * 0.0000045;
      lastScroll = y;
      if (reduceMotion) requestAnimationFrame(draw);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const arcs: Arc[] = [];
    const pings: Ping[] = [];
    const meteors: Meteor[] = [];
    let nextArc = performance.now() + 600;
    let nextMeteor = performance.now() + 2500;

    const spawnArc = (now: number) => {
      const b = cities[Math.floor(Math.random() * cities.length)];
      let a = home;
      if (Math.random() < 0.3) {
        a = cities[Math.floor(Math.random() * cities.length)];
        if (a === b) a = home;
      }
      const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const ang = Math.acos(Math.min(1, Math.max(-1, dot)));
      arcs.push({ a, b, h: 0.08 + (ang / Math.PI) * 0.32, start: now, dur: 1600 + ang * 900, landed: false });
    };

    const spawnMeteor = (now: number) => {
      const ang = ((200 + Math.random() * 18) * Math.PI) / 180; // heading down-left
      meteors.push({
        x: w * (0.3 + Math.random() * 0.8),
        y: h * (-0.05 + Math.random() * 0.35),
        dx: Math.cos(ang),
        dy: -Math.sin(ang),
        len: 120 + Math.random() * 140,
        speed: 0.75 + Math.random() * 0.5,
        start: now,
        dur: 900 + Math.random() * 500,
      });
    };

    const proj = new Float32Array(N * 3);
    let angle = ((HOME[1] - 90) * Math.PI) / 180 - 0.5; // start with Davao turning into view
    let raf = 0;
    let running = true;
    let last = performance.now();

    // Rotation state shared with project()
    let cosY = 1, sinY = 0, cosX = 1, sinX = 0, cx = 0, cy = 0, R = 1;
    const project = (v: V3, alt = 1, out: number[]) => {
      const x0 = v[0] * alt, y0 = v[1] * alt, z0 = v[2] * alt;
      const x1 = x0 * cosY + z0 * sinY;
      const z1 = -x0 * sinY + z0 * cosY;
      const y2 = y0 * cosX - z1 * sinX;
      const z2 = y0 * sinX + z1 * cosX;
      const s = 2.8 / (2.8 - z2);
      out[0] = cx + x1 * R * s;
      out[1] = cy - y2 * R * s;
      out[2] = z2;
      out[3] = x1;
      out[4] = y2;
      return out;
    };
    const tmp = [0, 0, 0, 0, 0];
    const tmp2 = [0, 0, 0, 0, 0];

    // Expanding ring lying flat on the globe's surface
    const ring = (v: V3, r: number, alpha: number) => {
      project(v, 1, tmp);
      const nz = tmp[2];
      if (nz < 0.08 || alpha <= 0) return;
      const rot = Math.atan2(-tmp[4], tmp[3]);
      ctx.strokeStyle = `hsla(${GOLD}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(tmp[0], tmp[1], Math.max(0.5, r * nz), r, rot, 0, Math.PI * 2);
      ctx.stroke();
    };

    const draw = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (!reduceMotion) angle += dt * 0.0001 + spin * dt;
      spin *= 0.92;
      tiltX += (targetX - tiltX) * 0.04;
      tiltY += (targetY - tiltY) * 0.04;

      // Where the globe sits: around the hero photo at the top, then off to the side
      const desktop = w >= 1024;
      const bgX = desktop ? w * 0.76 : w * 0.5;
      const bgY = desktop ? h * 0.56 : h * 0.52;
      const bgR = desktop ? Math.min(w * 0.27, h * 0.44) : Math.min(w, h) * 0.6;
      const bgA = desktop ? 0.95 : 0.6;

      const anchor = document.getElementById("hero-globe-anchor");
      let p = 1;
      let hx = bgX, hy = bgY, hr = bgR;
      if (anchor) {
        const rect = anchor.getBoundingClientRect();
        hx = rect.left + rect.width / 2;
        hy = rect.top + rect.height / 2;
        hr = (rect.width / 2) * 1.68;
        p = smooth(clamp01(window.scrollY / (h * 0.85)));
      }
      cx = lerp(hx, bgX, p);
      cy = lerp(hy, bgY, p);
      R = lerp(hr, bgR, p);
      const ga = lerp(1, bgA, p);

      const ay = angle + tiltY;
      const ax = 0.36 + tiltX;
      cosY = Math.cos(ay); sinY = Math.sin(ay);
      cosX = Math.cos(ax); sinX = Math.sin(ax);

      ctx.clearRect(0, 0, w, h);

      // Stars, drifting gently with the scroll
      for (const st of stars) {
        const sx = st.x * w;
        const sy = (((st.y * h - window.scrollY * 0.03) % h) + h) % h;
        const a = (0.12 + 0.28 * (0.5 + 0.5 * Math.sin(now * st.sp + st.ph))) * (reduceMotion ? 0.7 : 1);
        ctx.fillStyle = `hsla(45, 60%, 85%, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shooting stars
      if (!reduceMotion) {
        if (now > nextMeteor) {
          spawnMeteor(now);
          nextMeteor = now + 3500 + Math.random() * 5000;
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          const u = (now - m.start) / m.dur;
          if (u >= 1) { meteors.splice(i, 1); continue; }
          const travel = (now - m.start) * m.speed;
          const x = m.x + m.dx * travel;
          const y = m.y + m.dy * travel;
          const a = Math.sin(u * Math.PI) * 0.8;
          const g = ctx.createLinearGradient(x, y, x - m.dx * m.len, y - m.dy * m.len);
          g.addColorStop(0, `hsla(45, 100%, 92%, ${a.toFixed(3)})`);
          g.addColorStop(0.25, `hsla(${GOLD}, ${(a * 0.5).toFixed(3)})`);
          g.addColorStop(1, `hsla(${GOLD}, 0)`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.3;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - m.dx * m.len, y - m.dy * m.len);
          ctx.stroke();
          ctx.fillStyle = `hsla(45, 100%, 95%, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Atmosphere: a soft gold halo hugging the globe
      const halo = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.35);
      halo.addColorStop(0, `hsla(${GOLD}, 0)`);
      halo.addColorStop(0.3, `hsla(${GOLD}, ${(0.07 * ga).toFixed(3)})`);
      halo.addColorStop(1, `hsla(${GOLD}, 0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Project the lattice
      for (let i = 0; i < N; i++) {
        project(pts[i], 1, tmp);
        proj[i * 3] = tmp[0];
        proj[i * 3 + 1] = tmp[1];
        proj[i * 3 + 2] = tmp[2];
      }

      // Links, batched into depth bands for speed
      const BANDS = 8;
      const paths: Path2D[] = Array.from({ length: BANDS }, () => new Path2D());
      for (let k = 0; k < links.length; k += 2) {
        const a = links[k], b = links[k + 1];
        const depth = (proj[a * 3 + 2] + proj[b * 3 + 2]) / 2; // -1 back .. 1 front
        const band = Math.min(BANDS - 1, Math.max(0, Math.floor(((depth + 1) / 2) * BANDS)));
        const path = paths[band];
        path.moveTo(proj[a * 3], proj[a * 3 + 1]);
        path.lineTo(proj[b * 3], proj[b * 3 + 1]);
      }
      ctx.lineWidth = 0.6;
      for (let band = 0; band < BANDS; band++) {
        const depth = ((band + 0.5) / BANDS) * 2 - 1;
        const alpha = (0.04 + Math.max(0, depth + 0.4) * 0.15) * ga;
        ctx.strokeStyle = `hsla(${GOLD}, ${alpha.toFixed(3)})`;
        ctx.stroke(paths[band]);
      }

      // Points
      for (let i = 0; i < N; i++) {
        const z = proj[i * 3 + 2];
        const front = (z + 1) / 2;
        const ph = hot.get(i);
        if (ph !== undefined) {
          const pulse = 0.5 + 0.5 * Math.sin(now * 0.0022 + ph);
          const r = 1.3 + front * 1.5 + pulse * 0.9;
          const alpha = (0.45 + front * 0.5) * ga;
          if (front > 0.5) {
            ctx.shadowColor = `hsla(${GOLD}, 0.9)`;
            ctx.shadowBlur = 12;
          }
          ctx.fillStyle = `hsla(45, 100%, 80%, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(proj[i * 3], proj[i * 3 + 1], r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          const alpha = (0.12 + front * 0.55) * ga;
          ctx.fillStyle = `hsla(${GOLD_SOFT}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(proj[i * 3], proj[i * 3 + 1], 0.6 + front * 1.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // City markers
      for (const c of cities) {
        project(c, 1, tmp);
        if (tmp[2] < 0) continue;
        ctx.fillStyle = `hsla(45, 100%, 85%, ${((0.35 + tmp[2] * 0.5) * ga).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(tmp[0], tmp[1], 1.6 + tmp[2], 0, Math.PI * 2);
        ctx.fill();
      }

      // Meteor arcs travelling between cities
      if (!reduceMotion && now > nextArc) {
        if (arcs.length < (small ? 3 : 5)) spawnArc(now);
        nextArc = now + 700 + Math.random() * 900;
      }
      const SEG = 36;
      ctx.lineCap = "round";
      for (let i = arcs.length - 1; i >= 0; i--) {
        const arc = arcs[i];
        const u = (now - arc.start) / arc.dur;
        if (u >= 1.5) { arcs.splice(i, 1); continue; }
        const head = Math.min(1, u);
        const tail = Math.max(0, u - 0.5);
        if (u >= 1 && !arc.landed) {
          arc.landed = true;
          pings.push({ p: arc.b, start: now, dur: 1800 });
        }
        // Faint full path, then a bright tail running to the head
        for (let sIdx = 0; sIdx < SEG; sIdx++) {
          const t0 = sIdx / SEG;
          const t1 = (sIdx + 1) / SEG;
          project(slerp(arc.a, arc.b, t0), 1 + arc.h * Math.sin(Math.PI * t0), tmp);
          project(slerp(arc.a, arc.b, t1), 1 + arc.h * Math.sin(Math.PI * t1), tmp2);
          const depth = clamp01(((tmp[2] + tmp2[2]) / 2 + 0.6) / 1.2);
          let a = 0.05 * Math.min(1, u * 3) * (1 - clamp01((u - 1) / 0.5));
          let lw = 0.8;
          if (t1 > tail && t0 < head) {
            const k = clamp01((t1 - tail) / Math.max(0.001, head - tail));
            a = 0.08 + k * k * 0.85;
            lw = 0.8 + k * 1.4;
          }
          ctx.strokeStyle = `hsla(45, 100%, 76%, ${(a * (0.2 + depth * 0.8) * ga).toFixed(3)})`;
          ctx.lineWidth = lw;
          ctx.beginPath();
          ctx.moveTo(tmp[0], tmp[1]);
          ctx.lineTo(tmp2[0], tmp2[1]);
          ctx.stroke();
        }
        // Glowing head
        if (u < 1) {
          project(slerp(arc.a, arc.b, head), 1 + arc.h * Math.sin(Math.PI * head), tmp);
          const depth = clamp01((tmp[2] + 0.6) / 1.2);
          ctx.shadowColor = `hsla(${GOLD}, 1)`;
          ctx.shadowBlur = 14;
          ctx.fillStyle = `hsla(45, 100%, 92%, ${((0.3 + depth * 0.7) * ga).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(tmp[0], tmp[1], 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Landing pings
      for (let i = pings.length - 1; i >= 0; i--) {
        const pg = pings[i];
        const u = (now - pg.start) / pg.dur;
        if (u >= 1) { pings.splice(i, 1); continue; }
        ring(pg.p, 2 + u * 18, (1 - u) * 0.9 * ga);
        const u2 = u - 0.25;
        if (u2 > 0) ring(pg.p, 2 + u2 * 18, (1 - u2) * 0.6 * ga);
      }

      // Home beacon: Davao City
      project(home, 1, tmp);
      if (tmp[2] > 0) {
        const bx = tmp[0], by = tmp[1];
        const beat = reduceMotion ? 0.4 : (now % 2400) / 2400;
        ring(home, 3 + beat * 22, (1 - beat) * 0.8 * ga);
        const beat2 = reduceMotion ? 0.8 : ((now + 1200) % 2400) / 2400;
        ring(home, 3 + beat2 * 22, (1 - beat2) * 0.5 * ga);
        ctx.shadowColor = `hsla(${GOLD}, 1)`;
        ctx.shadowBlur = 16;
        ctx.fillStyle = `hsla(45, 100%, 90%, ${((0.5 + tmp[2] * 0.5) * ga).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(bx, by, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (running && !reduceMotion) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    raf = requestAnimationFrame(draw);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const onResizeRedraw = () => reduceMotion && requestAnimationFrame(draw);
    window.addEventListener("resize", onResizeRedraw);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", onResizeRedraw);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
