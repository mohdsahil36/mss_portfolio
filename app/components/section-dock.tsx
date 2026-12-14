"use client";
import { scrollToElement } from "./smooth-anchor-scroll";

import {
  impactLogDockItems,
  sectionDockItems,
  workExperienceDockItems,
} from "@/app/data/dock";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export function SectionDock() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dockItems = useMemo(() => {
    if (pathname === "/work-experience") return workExperienceDockItems;
    if (pathname === "/impact-log") return impactLogDockItems;
    if (pathname === "/") return sectionDockItems;
    return [];
  }, [pathname]);
  const [activeHref, setActiveHref] = useState(sectionDockItems[0].href);
  const activeIndex = Math.max(
    dockItems.findIndex((item) => item.href === activeHref),
    0,
  );
  const activeSection = dockItems[activeIndex] ?? dockItems[0];
  const sectionIds = useMemo(
    () => dockItems.map((item) => item.href.replace("#", "")),
    [dockItems],
  );

  const shouldShowDock = dockItems.length > 0;

  useEffect(() => {
    if (!shouldShowDock) return;

    setActiveHref(dockItems[0].href);
  }, [dockItems, shouldShowDock]);

  useEffect(() => {
    if (!shouldShowDock) return;

    let frameId = 0;

    const updateActiveSection = () => {
      const anchorLine = window.innerHeight * 0.34;
      let nextHref = dockItems[0].href;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();

        if (rect.top <= anchorLine) {
          nextHref = `#${id}`;
        } else {
          break;
        }
      }

      setActiveHref((currentHref) =>
        currentHref === nextHref ? currentHref : nextHref,
      );
    };

    const requestUpdate = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [dockItems, sectionIds, shouldShowDock]);

  useEffect(() => {
    if (!isMobileOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileOpen]);

  const navigateTo = (href: string) => {
    const target = document.querySelector(href);

    if (target) {
      scrollToElement(target);
      history.replaceState(null, "", href);
      setActiveHref(href);
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {shouldShowDock && activeSection ? (
        <nav
          aria-label="Section navigation"
          className="dock fixed right-5 top-1/2 z-[65] hidden -translate-y-1/2 md:block"
        >
          <ol className="dock-list">
            {dockItems.map((item, index) => {
              const state =
                index < activeIndex ? "past" : index === activeIndex ? "active" : "future";

              return (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => navigateTo(item.href)}
                    aria-label={`Go to ${item.label}`}
                    aria-current={state === "active" ? "true" : undefined}
                    data-state={state}
                    className="dock-item"
                  >
                    <span className="dock-label">
                      <span className="dock-num">{String(index + 1).padStart(2, "0")}</span>
                      {item.label}
                    </span>
                    <span className="dock-tick" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      ) : null}

      {shouldShowDock && activeSection ? (
        <nav
          aria-label="Mobile section navigation"
          className="dock-m md:hidden"
        >
          <AnimatePresence>
            {isMobileOpen ? (
              <>
                <motion.button
                  key="scrim"
                  type="button"
                  aria-label="Close section navigator"
                  tabIndex={-1}
                  className="dock-m-scrim"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setIsMobileOpen(false)}
                />
                <motion.div
                  key="sheet"
                  role="dialog"
                  aria-label="Sections"
                  className="dock-m-sheet dock-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="dock-m-sheet-head">
                    <p>Sections</p>
                    <span>
                      {activeIndex + 1} / {dockItems.length}
                    </span>
                  </div>
                  <ol className="dock-m-list">
                    {dockItems.map((item, index) => {
                      const isActive = index === activeIndex;

                      return (
                        <li key={item.href}>
                          <button
                            type="button"
                            onClick={() => navigateTo(item.href)}
                            aria-current={isActive ? "true" : undefined}
                            data-active={isActive}
                            className="dock-row"
                          >
                            <span className="dock-row-num">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="dock-row-name">{item.label}</span>
                            {isActive ? <Check aria-hidden="true" className="dock-row-check" /> : null}
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </motion.div>
              </>
            ) : null}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setIsMobileOpen((value) => !value)}
            aria-expanded={isMobileOpen}
            aria-label={isMobileOpen ? "Close section navigator" : "Open section navigator"}
            className="dock-m-bar dock-panel"
          >
            <span className="dock-m-ruler" aria-hidden="true">
              {dockItems.map((item, index) => (
                <span
                  key={item.href}
                  data-state={
                    index < activeIndex ? "past" : index === activeIndex ? "active" : "future"
                  }
                />
              ))}
            </span>
            <span className="dock-m-name">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeSection.href}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14, ease: "easeOut" }}
                  className="block truncate"
                >
                  {activeSection.label}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="dock-m-count">
              {String(activeIndex + 1).padStart(2, "0")}
              <em>/{String(dockItems.length).padStart(2, "0")}</em>
            </span>
            <ChevronUp aria-hidden="true" className="dock-m-chevron" data-open={isMobileOpen} />
          </button>
        </nav>
      ) : null}
    </>
  );
}
