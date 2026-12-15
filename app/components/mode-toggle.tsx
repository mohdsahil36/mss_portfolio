"use client";
import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { cn } from "@/lib/utils";

// Icon morph uses only transform + opacity so it stays on the compositor (no path/d morphing, no layout).
const iconBase =
  "absolute inset-0 m-auto size-4 transform-gpu will-change-transform transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <AnimatedThemeToggler
      theme={isDark ? "dark" : "light"}
      onThemeChange={(next) => setTheme(next)}
      duration={600}
      variant="circle"
      aria-label="Toggle theme"
      className="btn btn--ghost btn--icon btn--sm btn--pill relative cursor-pointer overflow-hidden"
    >
      <Sun
        aria-hidden="true"
        className={cn(
          iconBase,
          "rotate-0 scale-100 opacity-100 dark:-rotate-90 dark:scale-0 dark:opacity-0",
        )}
      />
      <Moon
        aria-hidden="true"
        className={cn(
          iconBase,
          "rotate-90 scale-0 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100",
        )}
      />
    </AnimatedThemeToggler>
  );
}
