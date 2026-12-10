"use client";

import { useEffect, useRef } from "react";

/**
 * Rotating "network globe": points spread evenly over a sphere, joined to their
 * nearest neighbours, drawn on a canvas at the screen's full pixel density.
 * Gold on dark to match the site theme. Pauses when off screen or in a hidden
 * tab, and stays still for visitors who prefer reduced motion.
 */
export default function HeroGlobe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Points on a sphere (Fibonacci lattice gives an even spread)
    const N = 420;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts: [number, number, number][] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }

    // Link each point to nearby points once
    const links: [number, number][] = [];
    const maxD2 = 0.038;
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = pts[i][0] - pts[j][0];
        const dy = pts[i][1] - pts[j][1];
        const dz = pts[i][2] - pts[j][2];
        if (dx * dx + dy * dy + dz * dz < maxD2) links.push([i, j]);
      }
    }

    // A few brighter "active" nodes that pulse
    const hot = new Set<number>();
    while (hot.size < 14) hot.add(Math.floor(Math.random() * N));

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Gentle pointer parallax
    let tiltX = 0;
    let tiltY = 0;
    let targetX = 0;
    let targetY = 0;
    const onMove = (e: PointerEvent) => {
      targetY = (e.clientX / window.innerWidth - 0.5) * 0.35;
      targetX = (e.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const proj = new Float32Array(N * 3);
    let angle = 0;
    let raf = 0;
    let running = true;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (!reduceMotion) angle += dt * 0.00011;
      tiltX += (targetX - tiltX) * 0.04;
      tiltY += (targetY - tiltY) * 0.04;

      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.46;
      const cx = w / 2;
      const cy = h / 2;
      const ay = angle + tiltY;
      const ax = 0.38 + tiltX;
      const cosY = Math.cos(ay), sinY = Math.sin(ay);
      const cosX = Math.cos(ax), sinX = Math.sin(ax);

      for (let i = 0; i < N; i++) {
        const [x0, y0, z0] = pts[i];
        const x1 = x0 * cosY + z0 * sinY;
        const z1 = -x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;
        const s = 2.6 / (2.6 - z2); // perspective
        proj[i * 3] = cx + x1 * R * s;
        proj[i * 3 + 1] = cy + y2 * R * s;
        proj[i * 3 + 2] = z2; // -1 (back) .. 1 (front)
      }

      // Links
      ctx.lineWidth = 0.7;
      for (const [a, b] of links) {
        const za = proj[a * 3 + 2];
        const zb = proj[b * 3 + 2];
        const depth = (za + zb) / 2;
        const alpha = 0.05 + Math.max(0, depth + 0.35) * 0.16;
        ctx.strokeStyle = `hsla(45, 100%, 72%, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(proj[a * 3], proj[a * 3 + 1]);
        ctx.lineTo(proj[b * 3], proj[b * 3 + 1]);
        ctx.stroke();
      }

      // Points
      const pulse = 0.5 + 0.5 * Math.sin(now * 0.002);
      for (let i = 0; i < N; i++) {
        const z = proj[i * 3 + 2];
        const front = (z + 1) / 2;
        const isHot = hot.has(i);
        const r = isHot ? 1.6 + front * 1.6 + pulse * 0.8 : 0.7 + front * 1.1;
        const alpha = isHot ? 0.55 + front * 0.45 : 0.15 + front * 0.6;
        ctx.fillStyle = isHot
          ? `hsla(45, 100%, 78%, ${alpha.toFixed(3)})`
          : `hsla(45, 70%, 66%, ${alpha.toFixed(3)})`;
        if (isHot && front > 0.45) {
          ctx.shadowColor = "hsla(45, 100%, 72%, 0.9)";
          ctx.shadowBlur = 10;
        }
        ctx.beginPath();
        ctx.arc(proj[i * 3], proj[i * 3 + 1], r, 0, Math.PI * 2);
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

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
