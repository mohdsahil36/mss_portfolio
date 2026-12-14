"use client";

import type { CSSProperties } from "react";
import { useSvgId } from "./use-sketch-motion";

// Pencil-sketch building blocks shared by the hero and footer.
// Style rules: soft pencil-grey strokes (never black), stipple for shading,
// shapes filled with the page colour so they occlude what is behind them.

const pencil: CSSProperties = { stroke: "var(--sk-pencil)" };
const paper: CSSProperties = { fill: "var(--sk-page)" };
const dots: CSSProperties = { fill: "url(#sk-dots)" };

const stroke = {
  strokeWidth: 1.15,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/* ------------------------------------------------------------------ Cloud */

const CLOUD_PATH =
  "M14 34 C6 34 3 27 9 23 C8 15 17 10 25 14 C28 5 41 3 47 10 C52 4 63 5 66 13 C74 11 83 17 80 25 C87 27 86 34 79 34 Z";

export function Cloud({
  width = 88,
  className,
  style,
}: {
  width?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const clip = useSvgId("sk-cloud");
  return (
    <svg
      viewBox="0 0 90 38"
      width={width}
      height={(width * 38) / 90}
      className={className}
      style={style}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clip}>
          <path d={CLOUD_PATH} />
        </clipPath>
      </defs>
      <path d={CLOUD_PATH} style={paper} />
      {/* stippled underside */}
      <g clipPath={`url(#${clip})`}>
        <rect x="0" y="25" width="90" height="12" style={dots} />
      </g>
      {/* ghost second line gives the doubled pencil edge */}
      <path
        d={CLOUD_PATH}
        transform="translate(1.6 1.8)"
        fill="none"
        style={pencil}
        strokeOpacity={0.35}
        {...stroke}
      />
      <path d={CLOUD_PATH} fill="none" style={pencil} {...stroke} />
    </svg>
  );
}

/* -------------------------------------------------------------------- Sun */

export function Sun({ size = 72, className }: { size?: number; className?: string }) {
  const clip = useSvgId("sk-sun");
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg
      viewBox="0 0 72 72"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clip}>
          <circle cx="36" cy="36" r="12" />
        </clipPath>
      </defs>
      <g className="sk-spin">
        {rays.map((angle, i) => (
          <line
            key={angle}
            x1="36"
            y1={i % 2 === 0 ? 8 : 12}
            x2="36"
            y2="18"
            transform={`rotate(${angle} 36 36)`}
            style={pencil}
            {...stroke}
          />
        ))}
      </g>
      <circle cx="36" cy="36" r="12" style={paper} />
      {/* crescent of stipple on the lower right */}
      <g clipPath={`url(#${clip})`}>
        <circle cx="36" cy="36" r="12" style={dots} />
        <circle cx="32.5" cy="32.5" r="11.5" style={paper} />
      </g>
      <circle cx="36" cy="36" r="12" fill="none" style={pencil} {...stroke} />
    </svg>
  );
}

/* ------------------------------------------------------------------ Train */

const CARRIAGE_W = 100;
const CARRIAGE_GAP = 6;
const LOCO_W = 130;

function Window({ x, w }: { x: number; w: number }) {
  return (
    <rect x={x} y={15} width={w} height={9} rx={2.5} style={{ ...paper, ...pencil }} {...stroke} />
  );
}

function Bogie({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 3} y={38.5} width={18} height={3} rx={1} style={{ ...paper, ...pencil }} {...stroke} />
      <circle cx={x} cy={43} r={3} style={{ ...paper, ...pencil }} {...stroke} />
      <circle cx={x + 12} cy={43} r={3} style={{ ...paper, ...pencil }} {...stroke} />
    </g>
  );
}

function Carriage({ x, door }: { x: number; door?: boolean }) {
  const body = "M2 12 Q2 6 9 6 L91 6 Q98 6 98 12 L98 36 L2 36 Z";
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={body} style={paper} />
      <rect x="2" y="29" width="96" height="7" style={dots} />
      <path d={body} fill="none" style={pencil} {...stroke} />
      <path d="M6 10 L94 10" style={pencil} strokeOpacity={0.45} {...stroke} />
      {door ? (
        <>
          <Window x={9} w={20} />
          <Window x={33} w={20} />
          <rect x={60} y={13} width={11} height={22} rx={1.5} style={{ ...paper, ...pencil }} {...stroke} />
          <circle cx={68.5} cy={24} r={0.9} style={{ fill: "var(--sk-pencil)" }} />
          <Window x={77} w={15} />
        </>
      ) : (
        <>
          <Window x={9} w={24} />
          <Window x={38} w={24} />
          <Window x={67} w={24} />
        </>
      )}
      <line x1="5" y1="38" x2="95" y2="38" style={pencil} {...stroke} />
      <Bogie x={13} />
      <Bogie x={75} />
    </g>
  );
}

function Locomotive({ x }: { x: number }) {
  const s = { ...paper, ...pencil };
  return (
    <g transform={`translate(${x} 0)`}>
      {/* cab */}
      <path d="M-2 6 L40 6 L40 2.5 L-2 2.5 Z" style={s} {...stroke} />
      <rect x={2} y={6} width={34} height={30} style={s} {...stroke} />
      <rect x={7} y={11} width={10} height={9} rx={1.5} style={s} {...stroke} />
      <rect x={21} y={11} width={10} height={9} rx={1.5} style={s} {...stroke} />
      {/* boiler */}
      <rect x={36} y={15} width={70} height={21} rx={3} style={paper} />
      <rect x={36} y={30} width={70} height={6} style={dots} />
      <rect x={36} y={15} width={70} height={21} rx={3} fill="none" style={pencil} {...stroke} />
      {[56, 76, 96].map((bx) => (
        <line key={bx} x1={bx} y1={15} x2={bx} y2={36} style={pencil} strokeOpacity={0.45} {...stroke} />
      ))}
      {/* dome and sand box */}
      <path d="M60 15 Q60 7 67 7 Q74 7 74 15" style={s} {...stroke} />
      <path d="M80 15 Q80 10 85 10 Q90 10 90 15" style={s} {...stroke} />
      {/* chimney */}
      <path d="M93 15 L93 4 L90 1 L104 1 L101 4 L101 15" style={s} {...stroke} />
      {/* smokebox and lamp */}
      <rect x={104} y={13} width={12} height={23} rx={3} style={s} {...stroke} />
      <rect x={111} y={7} width={7} height={5} rx={1} style={s} {...stroke} />
      {/* running board */}
      <line x1={0} y1={38} x2={122} y2={38} style={pencil} {...stroke} />
      {/* cowcatcher */}
      <path d="M116 36 L128 46 L112 46 Z" style={s} {...stroke} />
      {/* wheels */}
      {[52, 70, 88].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={41} r={6} style={s} {...stroke} />
          <line x1={cx - 4.2} y1={36.8} x2={cx + 4.2} y2={45.2} style={pencil} strokeOpacity={0.5} {...stroke} />
          <line x1={cx - 4.2} y1={45.2} x2={cx + 4.2} y2={36.8} style={pencil} strokeOpacity={0.5} {...stroke} />
        </g>
      ))}
      <line x1={52} y1={42.5} x2={88} y2={42.5} style={pencil} {...stroke} />
      <circle cx={18} cy={43.5} r={3.5} style={s} {...stroke} />
      <circle cx={108} cy={43.5} r={3.5} style={s} {...stroke} />
    </g>
  );
}

// Carriages first, locomotive at the front (right), so it reads as moving right.
export function Train({ carriages = 8 }: { carriages?: number }) {
  const locoX = carriages * (CARRIAGE_W + CARRIAGE_GAP);
  const width = locoX + LOCO_W;
  return (
    <div className="sk-train absolute bottom-0 left-0" style={{ width }}>
      <svg
        viewBox={`0 -14 ${width} 62`}
        width={width}
        height={62}
        overflow="visible"
        aria-hidden="true"
      >
        {Array.from({ length: carriages }, (_, i) => (
          <g key={i}>
            <Carriage x={i * (CARRIAGE_W + CARRIAGE_GAP)} door={i % 3 === 1} />
            <line
              x1={i * (CARRIAGE_W + CARRIAGE_GAP) + 98}
              y1={31}
              x2={(i + 1) * (CARRIAGE_W + CARRIAGE_GAP) + 2}
              y2={31}
              style={pencil}
              {...stroke}
            />
          </g>
        ))}
        <Locomotive x={locoX} />
      </svg>

      {/* smoke from the chimney (chimney top sits at x = locoX + 97, y = 1) */}
      <div className="absolute" style={{ left: locoX + 89, top: 2 }}>
        {[0, 1.05, 2.1].map((delay) => (
          <Cloud
            key={delay}
            width={20}
            className="sk-puff absolute left-0 top-0"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------- Track and viaduct */

// Rails: two close lines plus a fainter ballast line, spanning the full width.
export function Track() {
  return (
    <svg width="100%" height="12" className="block" aria-hidden="true">
      <line x1="0" y1="1" x2="100%" y2="1" style={pencil} {...stroke} />
      <line x1="0" y1="4.5" x2="100%" y2="4.5" style={pencil} {...stroke} />
      <line x1="0" y1="10.5" x2="100%" y2="10.5" style={pencil} strokeOpacity={0.45} {...stroke} />
    </svg>
  );
}

// Stippled viaduct with a repeating row of arches. No viewBox, so the pattern stays 1:1.
export function Viaduct({ height = 96 }: { height?: number }) {
  const arches = useSvgId("sk-arches");
  return (
    <svg width="100%" height={height} className="block" aria-hidden="true">
      <defs>
        <pattern
          id={arches}
          width="176"
          height={height}
          patternUnits="userSpaceOnUse"
          x="-28"
        >
          <rect width="176" height={height} style={dots} />
          <path
            d={`M20 ${height} L20 52 A68 36 0 0 1 156 52 L156 ${height} Z`}
            style={{ ...paper, ...pencil }}
            {...stroke}
          />
          <path
            d={`M27 ${height} L27 55 A61 31 0 0 1 149 55 L149 ${height}`}
            fill="none"
            style={pencil}
            strokeOpacity={0.3}
            {...stroke}
          />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${arches})`} />
      <line x1="0" y1="0.5" x2="100%" y2="0.5" style={pencil} {...stroke} />
      <line x1="0" y1="9" x2="100%" y2="9" style={pencil} strokeOpacity={0.6} {...stroke} />
    </svg>
  );
}
