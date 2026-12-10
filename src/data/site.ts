/**
 * Site content — edit this file to update everything shown on the site.
 */

export const siteConfig = {
  name: "Roubal Sehgal",
  title: "Roubal Sehgal",
  description:
    "Senior Software Engineer II at MakeMyTrip. Building Android, backend systems, and indie products.",
  location: "Gurgaon, IN",
  timezone: "Asia/Kolkata",
  coordinates: {
    latitude: 28.4595,
    longitude: 77.0266,
  },
  email: "hi@roubalsehgal.com",
  portrait: "/portrait.jpg",
  url: "https://roubalsehgal.com",
  social: {
    x: "https://x.com/roubalsehgal",
    github: "https://github.com/roubalsehgal",
    linkedin: "https://www.linkedin.com/in/roubalsehgal/",
    instagram: "https://www.instagram.com/roubalsehgal/",
  },
} as const;

export type ProfileSocial = {
  id: "x" | "github" | "linkedin" | "instagram" | "email";
  label: string;
  href: string;
  /** Shown after the dash, e.g. "~10k followers" or a handle. */
  meta: string;
};

export type ProductStatus = "live" | "building" | "acquired";

export type Product = {
  id: string;
  name: string;
  href: string;
  /** Domain used for the label and to fetch the icon. */
  domain: string;
  /** Optional local icon in /public; falls back to the site's favicon. */
  icon?: string;
  status: ProductStatus;
};

export const profile = {
  name: siteConfig.name,
  role: "Android & Backend Engineer",
  headline: ["Hi, I’m Roubal"],
  tagline:
    "Software Engineer & Content Creator",
  about: [
    " - Senior Software Engineer II at [[MakeMyTrip]]",
    " - I work at the Intersection of Backend Systems and Infra.",
    " - Experienced in building Android Mobile Apps.",
  ],
  links: {
    MakeMyTrip: "https://www.makemytrip.com",
    LaunchBoard: "https://launchboard.dev",
    "DevRel Jobs": "https://devreljobs.com",
    X: siteConfig.social.x,
    GitHub: siteConfig.social.github,
  } as Record<string, string>,
};

export const profileSocials: ProfileSocial[] = [
  { id: "x", label: "Twitter/X", href: siteConfig.social.x, meta: "@roubalsehgal" },
  { id: "linkedin", label: "LinkedIn", href: siteConfig.social.linkedin, meta: "@roubalsehgal" },
  { id: "github", label: "GitHub", href: siteConfig.social.github, meta: "@roubalsehgal" },
  { id: "instagram", label: "Instagram", href: siteConfig.social.instagram, meta: "@roubalsehgal" },
  { id: "email", label: "Email", href: `mailto:${siteConfig.email}`, meta: siteConfig.email },
];

export const products: Product[] = [
  { id: "launchboard", name: "LaunchBoard", href: "https://launchboard.dev", domain: "launchboard.dev", status: "live" },
  { id: "devrel-jobs", name: "DevRel Jobs", href: "https://devreljobs.com", domain: "devreljobs.com", status: "live" },
  { id: "spendai", name: "SpendAI", href: "https://spendai.in", domain: "spendai.in", status: "live" },
  { id: "dailymacapps", name: "Daily Mac Apps", href: "https://dailymacapps.com", domain: "launchboard.dev", status: "live" },
];

/** Section headings on the homepage. */
export const sectionLabels = {
  about: "About",
  socials: "Socials",
  products: "Products",
  writing: "Writing",
};

/** Optional line under the product list. Set to "" to hide. */
export const productsFootnote = "Older experiments live on GitHub";

export type WritingPlatform = "medium" | "x" | "linkedin" | "substack" | "other";

export type WritingLink = {
  title: string;
  /** Full URL of the post on Medium, X, LinkedIn, etc. */
  href: string;
  platform: WritingPlatform;
  /** Optional, shown in small grey text, e.g. "Mar 2025". */
  date?: string;
};

/**
 * Posts you've published elsewhere. Add one entry per post; newest first.
 * Replace these examples with your real links.
 */
export const writing: WritingLink[] = [
  {
    title: "Adopting Jetpack Compose in a production Android app",
    href: "https://medium.com/",
    platform: "medium",
    date: "Mar 2025",
  },
  {
    title: "What winning a GenAI hackathon taught me about shipping",
    href: siteConfig.social.x,
    platform: "x",
    date: "Nov 2024",
  },
];
