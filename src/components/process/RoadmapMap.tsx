"use client";

import { useEffect, useRef, useState } from "react";
import { FiFlag } from "react-icons/fi";
import { steps as webSteps } from "./processData";
import { seoSteps } from "./seoData";

export type Track = "web" | "seo";

// Road geometry in SVG viewBox units (1000 x 760).
const VB_W = 1000;
const VB_H = 760;
const ROAD =
  "M 20 110 H 850 C 1010 110 1010 380 850 380 H 150 C -10 380 -10 650 150 650 H 975";
const NODES = [
  { x: 150, y: 110 },
  { x: 500, y: 110 },
  { x: 850, y: 110 },
  { x: 850, y: 380 },
  { x: 500, y: 380 },
  { x: 150, y: 380 },
  { x: 150, y: 650 },
  { x: 500, y: 650 },
  { x: 850, y: 650 },
];

export default function RoadmapMap({ track = "web" }: { track?: Track }) {
  const steps = track === "seo" ? seoSteps : webSteps;
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);
  const [progress, setProgress] = useState(0);
  const [thresholds, setThresholds] = useState<number[]>(NODES.map(() => 1));
  const [head, setHead] = useState({ x: 20, y: 110 });

  // Measure the road once, and work out how far along it each step sits.
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    setLen(total);
    const samples = 600;
    const pts = Array.from({ length: samples + 1 }, (_, i) => {
      const p = path.getPointAtLength((total * i) / samples);
      return { x: p.x, y: p.y, t: i / samples };
    });
    setThresholds(
      NODES.map((node) => {
        let best = pts[0];
        let bestD = Infinity;
        for (const p of pts) {
          const d = (p.x - node.x) ** 2 + (p.y - node.y) ** 2;
          if (d < bestD) {
            bestD = d;
            best = p;
          }
        }
        return best.t;
      })
    );
  }, []);

  // Draw the road as the visitor scrolls. Progress only ever moves forward.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.85 - rect.top) / (rect.height * 0.95);
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress((prev) => Math.max(prev, clamped));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the glowing marker at the front of the drawn road.
  useEffect(() => {
    const path = pathRef.current;
    if (!path || !len) return;
    const p = path.getPointAtLength(len * progress);
    setHead({ x: p.x, y: p.y });
  }, [progress, len]);

  const done = progress >= 0.995;

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-5xl" style={{ aspectRatio: `${VB_W} / ${VB_H}` }}>
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <mask id="road-reveal" maskUnits="userSpaceOnUse">
            <path
              d={ROAD}
              fill="none"
              stroke="white"
              strokeWidth={96}
              strokeLinecap="round"
              strokeDasharray={len || 1}
              strokeDashoffset={len ? len * (1 - progress) : 1}
            />
          </mask>
          <linearGradient id="road-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(45,100%,72%)" />
            <stop offset="100%" stopColor="hsl(45,54%,58%)" />
          </linearGradient>
          <filter id="head-glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* Faint guide so visitors can see where the road will go */}
        <path d={ROAD} fill="none" stroke="hsl(0,0%,22%)" strokeOpacity={0.35} strokeWidth={66} strokeLinecap="round" />

        <g mask="url(#road-reveal)">
          {/* Gold edge glow */}
          <path d={ROAD} fill="none" stroke="hsla(45,100%,72%,0.18)" strokeWidth={74} strokeLinecap="round" />
          {/* Asphalt */}
          <path d={ROAD} fill="none" stroke="hsl(0,0%,9%)" strokeWidth={62} strokeLinecap="round" />
          <path d={ROAD} fill="none" stroke="hsl(240,2%,13%)" strokeWidth={54} strokeLinecap="round" />
          {/* Moving center line */}
          <path
            d={ROAD}
            fill="none"
            stroke="url(#road-gold)"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="18 16"
            className="road-dash"
          />
        </g>

        {/* Hidden measuring path */}
        <path ref={pathRef} d={ROAD} fill="none" stroke="none" />

        {/* Glowing marker at the front of the road */}
        {!done && progress > 0.01 && (
          <g>
            <circle cx={head.x} cy={head.y} r={16} fill="hsla(45,100%,72%,0.55)" filter="url(#head-glow)" />
            <circle cx={head.x} cy={head.y} r={6} fill="hsl(45,100%,80%)" />
          </g>
        )}
      </svg>

      {/* Finish flag */}
      <div
        className="absolute"
        style={{ left: `${(975 / VB_W) * 100}%`, top: `${(650 / VB_H) * 100}%`, transform: "translate(-30%, -125%)" }}
      >
        <div className={`transition-all duration-700 ${done ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
          <FiFlag className="h-8 w-8 text-[hsl(45,100%,72%)] drop-shadow-[0_0_12px_hsla(45,100%,72%,0.6)]" />
        </div>
      </div>

      {/* Step nodes */}
      {steps.map((step, i) => {
        const node = NODES[i];
        const active = progress >= thresholds[i] - 0.004;
        const Icon = step.icon;
        return (
          <div
            key={step.n}
            className="absolute"
            style={{
              left: `${(node.x / VB_W) * 100}%`,
              top: `${(node.y / VB_H) * 100}%`,
              width: "7.2%",
              transform: "translate(-50%, -50%)",
            }}
          >
            {/* Day pill */}
            <div
              className={`absolute left-1/2 bottom-full mb-2 -translate-x-1/2 whitespace-nowrap rounded-full border px-3 py-0.5 text-[11px] font-semibold tracking-wide transition-all duration-500 ${
                active
                  ? "border-[hsl(45,100%,72%)]/60 bg-[hsl(240,2%,13%)] text-[hsl(45,100%,72%)]"
                  : "border-[hsl(0,0%,22%)] bg-[hsl(0,0%,7%)] text-[hsla(0,0%,84%,0.4)]"
              }`}
            >
              {step.day}
            </div>

            {/* Node */}
            <div
              className={`relative flex aspect-square w-full items-center justify-center rounded-full border-2 text-xl font-extrabold transition-all duration-500 ${
                active
                  ? "scale-100 border-[hsl(45,100%,72%)] bg-gradient-to-br from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] text-[hsl(240,2%,12%)] shadow-[0_0_30px_hsla(45,100%,72%,0.45)]"
                  : "scale-90 border-[hsl(0,0%,22%)] bg-[hsl(240,2%,13%)] text-[hsla(0,0%,84%,0.35)]"
              }`}
            >
              {step.n}
              {active && <span className="absolute inset-0 rounded-full border-2 border-[hsl(45,100%,72%)] node-ping" />}
              <span
                className={`absolute -right-1.5 -top-1.5 flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-500 ${
                  active
                    ? "border-[hsl(45,100%,72%)]/50 bg-[hsl(240,2%,12%)] text-[hsl(45,100%,72%)]"
                    : "border-[hsl(0,0%,22%)] bg-[hsl(0,0%,7%)] text-[hsla(0,0%,84%,0.35)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* Label */}
            <div
              className={`absolute left-1/2 top-full mt-3 w-[340%] -translate-x-1/2 text-center transition-all duration-700 ${
                active ? "translate-y-0 opacity-100" : "translate-y-1 opacity-40"
              }`}
            >
              <div className="text-[15px] font-bold leading-tight text-[hsl(0,0%,98%)]">{step.title}</div>
              <div className="mt-1 text-xs leading-snug text-[hsla(0,0%,84%,0.65)]">{step.tagline}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
