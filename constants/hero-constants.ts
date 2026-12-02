import { type Stat } from "@/types/portfolio-types";

export const HERO_NAME = "V NAMBURAMKUMAR";

export const HERO_ROLE = "B.Tech CSE (AI & Data Science) @ HITS";

export const HERO_LOCATION = "Chennai, Tamil Nadu, India";

export const HERO_TAGLINE =
  "1st-year AI & Data Science student passionate about turning complex data into intelligent solutions and predictive financial analytics.";

export const FLIP_WORDS = ["Intelligent", "Predictive", "Data-Driven"];

export const STATS: Stat[] = [
  { value: "1st", label: "Year B.Tech AI & DS @ HITS" },
  { value: "3+", label: "Featured ML & FinTech projects" },
  { value: "20+", label: "AI, Data & Web tools" },
  { value: "100%", label: "Focus on continuous growth" },
];

export const MARQUEE = {
  forward: "[--duration:35s] [--gap:1rem]",
  reverse: "[--duration:40s] [--gap:1rem] mt-3",
} as const;

export const SKILL_CHIP_CLASS =
  "whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm text-neutral-200 transition-colors hover:border-white/30 hover:bg-white/[0.08] md:text-base";
