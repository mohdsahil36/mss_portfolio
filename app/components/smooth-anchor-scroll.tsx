"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
 * One scroll engine for the whole page:
 * - mouse wheel / trackpad: eased with a lerp, so scrolling glides instead of jumping
 * - in-page anchor links: a slower eased tween to the target section
 * Keyboard, scrollbar drag and touch stay native; the engine re-syncs after them.
 * Everything is disabled when the user prefers reduced motion.
 */

const SCROLL_OFFSET = 82; // sticky header height + breathing room
const WHEEL_LERP = 0.085; // lower = smoother and slower to settle
const WHEEL_MULTIPLIER = 0.9; // < 1 makes each wheel notch travel a little less
const ANCHOR_DURATION = 1300; // ms

const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
const clamp = (v: number) => Math.min(Math.max(v, 0), maxScroll());

const setScroll = (y: number) => window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });

/* Let nested scrollable areas (command palette, code blocks, carousels) scroll natively. */
function canScrollInside(start: EventTarget | null, deltaY: number) {
  let el = start instanceof Element ? start : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = getComputedStyle(el);
    if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight) {
      if (deltaY > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
    }
    el = el.parentElement;
  }
  return false;
}

const state = {
  current: 0,
  target: 0,
  raf: 0,
  tween: null as null | { from: number; to: number; start: number; hash?: string },
};

function frame(now: number) {
  if (state.tween) {
    const { from, to, start, hash } = state.tween;
    const p = Math.min((now - start) / ANCHOR_DURATION, 1);
    state.current = state.target = from + (to - from) * easeInOutQuart(p);
    setScroll(state.current);
    if (p < 1) {
      state.raf = requestAnimationFrame(frame);
    } else {
      state.tween = null;
      state.raf = 0;
      if (hash) history.replaceState(null, "", hash);
    }
    return;
  }

  state.current += (state.target - state.current) * WHEEL_LERP;
  if (Math.abs(state.target - state.current) < 0.5) state.current = state.target;
  setScroll(state.current);
  state.raf = state.current === state.target ? 0 : requestAnimationFrame(frame);
}

const run = () => {
  if (!state.raf) state.raf = requestAnimationFrame(frame);
};

export function scrollToElement(target: Element, hash?: string) {
  scrollToY(target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET, hash);
}

export function scrollToY(y: number, hash?: string) {
  const to = clamp(y);
  if (reducedMotion()) {
    setScroll(to);
    state.current = state.target = to;
    if (hash) history.replaceState(null, "", hash);
    return;
  }
  state.tween = { from: window.scrollY, to, start: performance.now(), hash };
  run();
}

export function SmoothAnchorScroll() {
  const pathname = usePathname();

  useEffect(() => {
    state.current = state.target = window.scrollY;

    const onWheel = (e: WheelEvent) => {
      if (reducedMotion() || e.ctrlKey || e.defaultPrevented) return; // ctrl = pinch zoom
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // horizontal gestures stay native
      if (canScrollInside(e.target, e.deltaY)) return;

      e.preventDefault();
      if (state.tween) {
        state.tween = null; // user takes over from an anchor scroll
        state.current = state.target = window.scrollY;
      }
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      state.target = clamp(state.target + e.deltaY * unit * WHEEL_MULTIPLIER);
      run();
    };

    // Re-sync after native scrolling (keyboard, scrollbar, touch, find-in-page).
    const onScroll = () => {
      if (!state.raf) state.current = state.target = window.scrollY;
    };

    // Capture phase so this runs before Next <Link> handles the click.
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const anchor = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      if (!anchor) return;
      const url = new URL(anchor.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      e.preventDefault();
      e.stopPropagation();
      history.pushState(null, "", url.hash);
      scrollToElement(target);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      cancelAnimationFrame(state.raf);
      state.raf = 0;
      state.tween = null;
    };
  }, []);

  // Arriving on a page with a hash (e.g. /#work from another route).
  useEffect(() => {
    state.current = state.target = window.scrollY;
    if (!location.hash) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) scrollToElement(target, location.hash);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
