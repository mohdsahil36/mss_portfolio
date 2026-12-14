"use client";

import { useEffect, useId, useSyncExternalStore, type RefObject } from "react";

// A DOM-safe id for SVG references like url(#id). React ids can contain characters
// that break url() references, so strip everything but letters, digits, _ and -.
export function useSvgId(prefix: string) {
  const id = useId();
  return `${prefix}-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const mql = window.matchMedia(REDUCED_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

// SVG SMIL animations (animateMotion) ignore CSS media queries, so components
// check this before rendering them.
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => true, // server: render the still version first
  );
}

// Pause every CSS animation inside `ref` while it is off screen.
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("sk-anim-paused", !entry.isIntersecting);
      },
      { rootMargin: "120px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}
