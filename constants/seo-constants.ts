import { HERO_LOCATION, HERO_NAME, HERO_ROLE } from "./hero-constants";
import { CONTACT_EMAIL, MY_SOCIALS } from "./social-constants";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vercel.app"
).replace(/\/$/, "");

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const SITE_NAME = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_DESCRIPTION =
  "1st-year B.Tech CSE (AI & Data Science) student at Hindustan Institute of Technology and Science (HITS), Chennai. Passionate about machine learning, predictive analytics, and FinTech solutions.";

export const SITE_TAGLINE =
  "Turning complex data into intelligent solutions and predictive financial analytics.";

export const OG_IMAGE = "/og.jpg";
export const OG_IMAGE_ALT = `${HERO_NAME}, ${HERO_ROLE} portfolio`;
export const OG_LOCALE = "en_US";

export const OG_IMAGES = [
  {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

export const SITE_KEYWORDS = [
  HERO_NAME,
  "V Namburamkumar",
  "AI and Data Science",
  "Machine Learning",
  "FinTech",
  "Predictive Analytics",
  "Python Developer",
  "Data Science Portfolio",
  "HITS Chennai",
  HERO_LOCATION,
  "India",
];

export const HOME_TITLE = `${HERO_NAME} | AI, Data Science & FinTech Portfolio`;

export const HOME_DESCRIPTION =
  "1st-year B.Tech CSE (AI & Data Science) student at HITS, Chennai building machine learning, predictive analytics, and FinTech projects.";

export const ADMIN_TITLE = "Contact submissions";

export const ADMIN_DESCRIPTION =
  "Private dashboard for contact form submissions. Not part of the public site.";

export const ADMIN_LOGIN_TITLE = "Sign in";

export const ADMIN_LOGIN_DESCRIPTION =
  "Sign in to the private contact submissions dashboard.";

export const SITE_SECTIONS = [
  {
    name: "Home",
    hash: "#home",
    description: `${HERO_NAME}, ${HERO_ROLE} turning complex data into intelligent solutions.`,
  },
  {
    name: "About",
    hash: "#about",
    description: `Background, AI/ML stack, and interests of ${HERO_NAME}, based in ${HERO_LOCATION}.`,
  },
  {
    name: "Services",
    hash: "#services",
    description:
      "Machine learning modeling, predictive financial analytics, data dashboards, and Python automation.",
  },
  {
    name: "Work",
    hash: "#work",
    description:
      "Featured projects in FinTech, NLP, predictive analytics, and credit risk modeling.",
  },
  {
    name: "Testimonials",
    hash: "#testimonials",
    description: `Feedback and collaborations with ${HERO_NAME}.`,
  },
  {
    name: "Contact",
    hash: "#contact",
    description: `Get in touch with ${HERO_NAME} for AI, Data Science, and FinTech collaborations or internships.`,
  },
] as const;

export const SOCIAL_PROFILES = MY_SOCIALS.map((social) => social.href);

export const CONTACT_POINT_EMAIL = CONTACT_EMAIL;
