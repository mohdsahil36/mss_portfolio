import { impactMetrics } from "@/app/data/impact";

/* Hero copy. Headline: seven words or fewer, no accented word. 16M+ is from impact.ts. */
export const heroHeadline = "Frontend for products 16 million people use.";
export const heroLine = "Software engineer at Simplify3X, building fast interfaces and the APIs behind them.";

export const heroCtas = {
  contact: { label: "Get in touch", href: "mailto:mohdsahilsiddiqui36@gmail.com" },
  resume: {
    label: "Resume",
    href: "https://drive.google.com/file/d/1UUyN6kmVhCBg6S2zCBR72NMVTvgBuzjO/view?usp=drive_link",
  },
};

export const heroLinks = [
  { label: "GitHub", href: "https://github.com/mohdsahil36" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohd-sahil-siddiqui-021a11201/" },
  { label: "X", href: "https://x.com/LuciFeR8382" },
];

/*
 * The impact record: four entries from impact.ts, each with a short tab name.
 * Every value, line and detail below is read from impact.ts, never written here.
 */
const pick = (label: string) => {
  const m = impactMetrics.find((x) => x.label === label);
  if (!m) throw new Error(`impact.ts has no metric "${label}"`);
  return m;
};

export const heroRecord = [
  { tab: "Scale", metric: pick("Platform users served") },
  { tab: "Frontend", metric: pick("Frontend performance lift") },
  { tab: "API", metric: pick("API response optimization") },
  { tab: "Quality", metric: pick("Issue reduction loop") },
];
