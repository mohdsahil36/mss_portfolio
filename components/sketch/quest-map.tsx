"use client";

import type { CSSProperties } from "react";
import { usePrefersReducedMotion, useSvgId } from "./use-sketch-motion";

// Pencil-sketch quest map between home and base.
// Abstract terrain (contour lines) rather than a real outline, so nothing is
// geographically wrong; only the relative direction (home is north of base) is kept.

const pencil: CSSProperties = { stroke: "var(--sk-pencil)" };
const paper: CSSProperties = { fill: "var(--sk-page)" };
const surface: CSSProperties = { fill: "var(--sk-surface)" };

// Deterministic wobbly closed contour around (cx, cy).
function contour(cx: number, cy: number, rx: number, ry: number, k: number) {
  const n = 14;
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const r = 1 + 0.09 * Math.sin(3 * t + k) + 0.05 * Math.cos(5 * t + 2 * k);
    return [cx + Math.cos(t) * rx * r, cy + Math.sin(t) * ry * r] as const;
  });
  const mid = (a: readonly number[], b: readonly number[]) =>
    [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as const;
  const start = mid(pts[n - 1], pts[0]);
  let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const m = mid(p, pts[(i + 1) % n]);
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

const HILLS = [
  { cx: 92, cy: 78, rx: 70, ry: 44, rings: 3, k: 0.4 },
  { cx: 470, cy: 198, rx: 86, ry: 50, rings: 4, k: 1.7 },
];

const BASE = { x: 166, y: 200 }; // current base (south)
const HOME = { x: 396, y: 74 }; // home town (north)
const ROUTE = `M${BASE.x} ${BASE.y - 6} C 214 112, 318 196, ${HOME.x} ${HOME.y + 4}`;

function Pin({ x, y, label, note, align }: {
  x: number;
  y: number;
  label: string;
  note: string;
  align: "left" | "right";
}) {
  const cardW = Math.max(label.length, note.length) * 6.4 + 20;
  const cardX = align === "right" ? x + 16 : x - 16 - cardW;
  return (
    <g>
      {/* marker */}
      <path
        transform={`translate(${x} ${y})`}
        d="M0 0 C-5 -7 -8 -11 -8 -15 A8 8 0 1 1 8 -15 C8 -11 5 -7 0 0 Z"
        style={{ fill: "var(--sk-ink)" }}
      />
      <circle cx={x} cy={y - 15} r={2.8} style={paper} />
      <ellipse cx={x} cy={y + 1} rx={6} ry={2} style={{ fill: "url(#sk-dots)" }} />
      {/* label card */}
      <rect
        x={cardX}
        y={y - 32}
        width={cardW}
        height={30}
        rx={4}
        style={{ ...surface, stroke: "var(--sk-line)" }}
        strokeWidth={1}
      />
      <text
        x={cardX + 10}
        y={y - 19}
        className="font-mono"
        fontSize={9.5}
        letterSpacing="0.12em"
        style={{ fill: "var(--sk-ink)" }}
      >
        {label.toUpperCase()}
      </text>
      <text
        x={cardX + 10}
        y={y - 8}
        className="font-mono"
        fontSize={8.5}
        style={{ fill: "var(--sk-muted)" }}
      >
        {note}
      </text>
    </g>
  );
}

export function QuestMap({
  base,
  home,
}: {
  base: string;
  home: string;
}) {
  const reduced = usePrefersReducedMotion();
  const mask = useSvgId("sk-route-mask");
  const routeId = useSvgId("sk-route");

  return (
    <svg
      viewBox="0 0 560 260"
      role="img"
      aria-label={`Sketch map of the route between ${base}, my current base, and ${home}, my home town`}
      className="block h-auto w-full"
    >
      <defs>
        <path id={routeId} d={ROUTE} />
        <mask id={mask} maskUnits="userSpaceOnUse">
          <path
            d={ROUTE}
            pathLength={1}
            className="sk-draw"
            fill="none"
            stroke="#fff"
            strokeWidth={8}
            strokeLinecap="round"
          />
        </mask>
      </defs>

      {/* survey grid */}
      {Array.from({ length: 13 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={i * 44 + 16}
          y1={0}
          x2={i * 44 + 16}
          y2={260}
          style={{ stroke: "var(--sk-line)" }}
          strokeWidth={1}
          strokeDasharray="2 5"
        />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={i * 44 + 20}
          x2={560}
          y2={i * 44 + 20}
          style={{ stroke: "var(--sk-line)" }}
          strokeWidth={1}
          strokeDasharray="2 5"
        />
      ))}

      {/* terrain: contour rings, innermost ring hatched */}
      {HILLS.map((h) =>
        Array.from({ length: h.rings }, (_, r) => {
          const f = 1 - r * 0.24;
          const inner = r === h.rings - 1;
          return (
            <path
              key={`${h.cx}-${r}`}
              d={contour(h.cx, h.cy, h.rx * f, h.ry * f, h.k + r * 0.6)}
              style={{
                ...pencil,
                fill: inner ? "url(#sk-hatch)" : "none",
              }}
              strokeOpacity={0.55 - r * 0.06}
              strokeWidth={1}
            />
          );
        }),
      )}

      {/* a river line */}
      <path
        d="M0 150 C 60 140, 90 170, 150 162 S 250 120, 300 138 S 380 170, 430 150"
        fill="none"
        style={pencil}
        strokeOpacity={0.5}
        strokeWidth={1}
      />
      <path
        d="M0 155 C 60 145, 90 175, 150 167 S 250 125, 300 143 S 380 175, 430 155"
        fill="none"
        style={pencil}
        strokeOpacity={0.25}
        strokeWidth={1}
      />

      {/* route: dotted, revealed by the animated mask */}
      <g mask={`url(#${mask})`}>
        <use
          href={`#${routeId}`}
          fill="none"
          style={{ stroke: "var(--sk-ink)" }}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeDasharray="0 7"
        />
      </g>

      {/* traveller moving along the route */}
      {!reduced ? (
        <circle r={3.6} style={{ fill: "var(--sk-ink)" }}>
          <animateMotion
            dur="7s"
            begin="2.6s"
            repeatCount="indefinite"
            keyPoints="0;1"
            keyTimes="0;1"
            calcMode="spline"
            keySplines="0.45 0 0.55 1"
          >
            <mpath href={`#${routeId}`} />
          </animateMotion>
        </circle>
      ) : null}

      {/* pulse at the current base */}
      <circle
        cx={BASE.x}
        cy={BASE.y - 15}
        r={16}
        className="sk-pulse"
        style={{ fill: "var(--sk-accent)" }}
      />

      <Pin x={BASE.x} y={BASE.y} label={base} note="current base" align="left" />
      <Pin x={HOME.x} y={HOME.y} label={home} note="home town" align="right" />

      {/* compass */}
      <g transform="translate(520 44)">
        <circle r={15} style={{ ...paper, ...pencil }} strokeWidth={1} />
        <circle r={11} fill="none" style={pencil} strokeOpacity={0.35} strokeWidth={1} />
        <path d="M0 -10 L3.5 0 L0 10 L-3.5 0 Z" style={{ fill: "url(#sk-dots)", ...pencil }} strokeWidth={1} />
        <path d="M0 -10 L3.5 0 L-3.5 0 Z" style={{ fill: "var(--sk-ink)" }} />
        <text
          y={-20}
          textAnchor="middle"
          className="font-mono"
          fontSize={9}
          style={{ fill: "var(--sk-muted)" }}
        >
          N
        </text>
      </g>

      {/* scale note */}
      <g transform="translate(24 238)">
        <line x1={0} y1={0} x2={64} y2={0} style={pencil} strokeWidth={1} />
        {[0, 32, 64].map((tx) => (
          <line key={tx} x1={tx} y1={-3} x2={tx} y2={3} style={pencil} strokeWidth={1} />
        ))}
        <text
          x={74}
          y={3}
          className="font-mono"
          fontSize={8.5}
          letterSpacing="0.1em"
          style={{ fill: "var(--sk-muted)" }}
        >
          NOT TO SCALE
        </text>
      </g>
    </svg>
  );
}
