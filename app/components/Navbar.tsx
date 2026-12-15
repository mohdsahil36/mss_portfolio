"use client";

import { motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { resumeData } from "@/app/data/hero";
import { CommandPalette } from "./command-palette";
import { ModeToggle } from "./mode-toggle";
import { scrollToY } from "./smooth-anchor-scroll";

export function ScrollToTopOnLoad() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return null;
}

/* 5x5 pixel "S" monogram */
const monogram = ["11111", "10000", "11111", "00001", "11111"];

function Monogram() {
  return (
    <svg viewBox="0 0 5 5" className="h-[18px] w-[18px]" shapeRendering="crispEdges" aria-hidden>
      {monogram.flatMap((row, y) =>
        [...row].map((c, x) => (c === "1" ? <rect key={`${x}${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null)),
      )}
    </svg>
  );
}

/*
 * Navbar: one surface. It sits flat on the page at the top, then condenses into a single
 * hairline pill once you scroll. Inside it there are no boxes: search and theme are ghost
 * controls that share one height, radius and hover, and Resume is the only filled action.
 */
export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const scrollHome = () => {
    if (pathname !== "/") {
      router.push("/");
      return;
    }
    history.replaceState(null, "", window.location.pathname + window.location.search);
    scrollToY(0);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      data-scrolled={scrolled}
      className="nav-pill"
    >
      <button type="button" onClick={scrollHome} className="nav-brand" aria-label="Back to top">
        <Monogram />
        <span>sahilworks</span>
      </button>

      <div className="nav-actions">
        <CommandPalette />
        <ModeToggle />
        <a href={resumeData.href} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm btn--pill hidden sm:inline-flex">
          Resume
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </motion.nav>
  );
}
