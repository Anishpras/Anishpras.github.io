import { USER } from "@/data/user";
import type { NavItem } from "@/types/nav";

export const SITE_INFO = {
  name: USER.displayName,
  // Production sets APP_URL; the apex domain 308-redirects to www.
  url: process.env.APP_URL || "https://www.anishprashun.me",
  // ≤ 60 characters so it isn't truncated in search results.
  defaultTitle: `${USER.displayName} – Freelance Full-Stack & AI Engineer`,
  ogImage: USER.ogImage,
  // Meta description (about 160 characters); USER.bio stays the on-page tagline.
  description:
    "Anish Prashun, freelance full-stack and AI engineer with 7+ years' experience: AI voice agents, Next.js apps, MCP servers and AI security. Available to hire.",
  keywords: USER.keywords,
};

/** Google Analytics 4 measurement ID (G-XXXXXXX). Empty = GA4 not loaded. */
export const GA4_MEASUREMENT_ID = "G-52687CKTFD";

/** Google Search Console HTML-tag verification token. Empty = no meta tag. */
export const GSC_VERIFICATION = "";

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
};

export const MAIN_NAV: NavItem[] = [
  {
    title: "Prasfolio",
    href: "/",
  },
  {
    title: "Research",
    href: "/research",
  },
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Hire me",
    href: "/hire",
  },
];

export const SOURCE_CODE_GITHUB_URL =
  "https://github.com/Anishpras/Anishpras.github.io";

export const UTM_PARAMS = {
  utm_source: "anishprashun.me",
  utm_medium: "portfolio_website",
  utm_campaign: "referral",
};
