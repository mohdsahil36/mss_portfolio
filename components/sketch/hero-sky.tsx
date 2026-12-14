"use client";

import { useRef } from "react";
import { Cloud, Sun } from "./elements";
import { usePauseOffscreen } from "./use-sketch-motion";

// Sketch accents that live in the hero's side margins. Only shown from lg up,
// where the margins are wide enough that nothing overlaps the content column.
export function HeroSky() {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      <Sun size={84} className="absolute right-[7%] top-14" />
      <Cloud width={110} className="sk-drift absolute left-[4%] top-24" />
      <Cloud
        width={78}
        className="sk-drift absolute right-[4%] top-[220px]"
        style={{ animationDelay: "-6s" }}
      />
      <Cloud
        width={64}
        className="sk-drift absolute left-[9%] top-[360px] hidden xl:block"
        style={{ animationDelay: "-11s" }}
      />
    </div>
  );
}
