"use client";

import { useRef } from "react";
import { Cloud, Sun, Track, Train, Viaduct } from "./elements";
import { usePauseOffscreen } from "./use-sketch-motion";

// Full-bleed footer landscape: sky (sun + clouds) behind the content, and a train
// crossing a viaduct along the bottom edge. Decorative only.
export function FooterScene() {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* sky: kept to the right on small screens so it never sits under the text */}
      <Sun size={76} className="absolute right-[8%] top-[150px] sm:left-[62%] sm:right-auto sm:top-8" />
      <Cloud width={104} className="sk-drift absolute left-[50%] top-[92px] hidden sm:block" />
      <Cloud
        width={74}
        className="sk-drift absolute left-[79%] top-12 hidden sm:block"
        style={{ animationDelay: "-5s" }}
      />
      <Cloud
        width={92}
        className="sk-drift absolute right-[2%] top-[128px] hidden md:block"
        style={{ animationDelay: "-9s" }}
      />
      <Cloud
        width={62}
        className="sk-drift absolute bottom-[176px] left-[5%]"
        style={{ animationDelay: "-3s" }}
      />

      {/* ground: train on rails over the viaduct */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="relative h-[64px]">
          <Train carriages={8} />
        </div>
        <Track />
        <Viaduct height={88} />
      </div>
    </div>
  );
}
