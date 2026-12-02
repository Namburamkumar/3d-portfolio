import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Lagunitas Brewing Product Landing Page",
    category: "Front-End Web Design",
    description:
      "Built a responsive, visually engaging craft beer product landing page featuring smooth scroll animations, flavor profile breakdowns, and packaging showcases.",
    subDescription: [
      "Structured semantic HTML5 and modern CSS3 layouts to showcase product details like ABV, IBU, and packaging options.",
      "Implemented smooth scroll-triggered animations and interactive UI transitions using JavaScript and GSAP.",
      "Designed custom visual sections for flavor profiles, brand storytelling, and recipe highlights.",
      "Optimized responsive design across desktop and mobile viewports for seamless user engagement.",
    ],
    href: "https://developermickey.github.io/Lagunitas-Website-YouTube/",
    logo: "",
    image: "",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "HTML5", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "CSS3", path: "/assets/logos/tailwindcss.svg" },
      { id: 3, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "GSAP", path: "/assets/logos/react.svg" },
    ],
  },
  {
    id: 2,
    title: "OneRep | AI Workout & Nutrition Tracker",
    category: "AI & Full-Stack Web App",
    description:
      "Created an all-in-one fitness and nutrition platform combining workout logging, barcode and photo meal scanning, 12-week progress analytics, and an AI coach.",
    subDescription: [
      "Built unified tracking workflows for strength training sets, macronutrient intake, and 12-week body trend visualizations.",
      "Integrated barcode and photo-based food logging alongside multi-language support and customizable UI themes.",
      "Developed a context-aware AI Coach that tailors workout splits and macro-friendly recipes to available gym equipment.",
      "Engineered cross-platform synchronization across web, iOS, and Android with open-source self-hosting support.",
    ],
    href: "https://onerep.life",
    logo: "",
    image: "",
    accent: "from-royal/40 to-lavender/10",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "AI Integration", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 3,
    title: "Planetoño | Cosmic Food Station Experience",
    category: "Creative Interactive Web",
    description:
      "Designed an immersive, space-themed restaurant concept site featuring interactive spatial audio, quirky character storytelling, and dynamic location maps.",
    subDescription: [
      "Crafted a playful space-themed visual identity with custom mascot storytelling, bold typography, and interactive menu showcases.",
      "Integrated immersive background sound design and responsive audio cues for an engaging user journey.",
      "Implemented custom map markers and coordinate-based location exploration across northern and southern regions.",
      "Deployed on Cloudflare Workers for ultra-fast global edge delivery and smooth asset rendering.",
    ],
    href: "https://planeteno-food-station.sunilnathyogi008.workers.dev/",
    logo: "",
    image: "",
    accent: "from-fuchsia/40 to-royal/10",
    tags: [
      { id: 1, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "CSS3", path: "/assets/logos/tailwindcss.svg" },
      { id: 3, name: "Cloudflare Workers", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Web Audio", path: "/assets/logos/react.svg" },
    ],
  },
];

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };

export const PREVIEW_WINDOW = 1;
