"use client";

import { useEffect, useSyncExternalStore } from "react";

// Three curated palettes. "paper" is the default and is applied with no attribute.
export const palettes = [
  { id: "paper", label: "Paper", swatch: "#f4f1ea" },
  { id: "sage", label: "Sage", swatch: "#d9e4d3" },
  { id: "dusk", label: "Dusk", swatch: "#dcd3e8" },
] as const;

type PaletteId = (typeof palettes)[number]["id"];

const STORAGE_KEY = "hero-palette";

function applyPalette(id: PaletteId) {
  const root = document.documentElement;
  if (id === "paper") {
    delete root.dataset.palette;
  } else {
    root.dataset.palette = id;
  }
}

// The active palette lives on <html data-palette>. Read it as an external store so the
// buttons always reflect the DOM, including changes made by the restore step below.
function subscribePalette(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-palette"],
  });
  return () => observer.disconnect();
}

function getPaletteSnapshot(): PaletteId {
  const value = document.documentElement.dataset.palette;
  return palettes.some((p) => p.id === value) ? (value as PaletteId) : "paper";
}

const getServerPalette = (): PaletteId => "paper";

export function PalettePicker() {
  const active = useSyncExternalStore(
    subscribePalette,
    getPaletteSnapshot,
    getServerPalette,
  );

  // Restore the viewer's last choice. Storage can be blocked, so every access is guarded.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as PaletteId | null;
      if (saved && palettes.some((p) => p.id === saved)) {
        applyPalette(saved);
      }
    } catch {
      /* storage unavailable: keep the default */
    }
  }, []);

  const choose = (id: PaletteId) => {
    applyPalette(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* storage unavailable: the choice applies for this visit only */
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Colour palette"
      className="flex items-center gap-2"
    >
      {palettes.map((p) => {
        const selected = active === p.id;
        return (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => choose(p.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
              selected
                ? "border-[var(--sk-ink)] text-[var(--sk-ink)]"
                : "border-[var(--sk-line)] text-[var(--sk-muted)] hover:text-[var(--sk-ink)]"
            }`}
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full border border-[var(--sk-line)]"
              style={{ background: p.swatch }}
            />
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
