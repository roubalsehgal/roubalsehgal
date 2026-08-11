/**
 * Site content — edit this file (and `src/data/posts.ts` for blog posts)
 * to update everything shown on the site.
 */

export type SummaryItem = {
  id: string;
  parts: Array<
    | { type: "text"; value: string }
    | { type: "link"; value: string; href: string; favicon?: string }
  >;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  href: string;
  favicon: string;
};

export type SocialLink = {
  id: "email" | "x" | "instagram" | "github" | "linkedin";
  label: string;
  href: string;
};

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
  email: "hello@roubalsehgal.com",
  portrait: "/portrait.jpg",
  url: "https://roubalsehgal.com",
  social: {
    x: "https://x.com/roubalsehgal",
    github: "https://github.com/roubalsehgal",
    linkedin: "https://www.linkedin.com/in/roubalsehgal/",
    instagram: "https://www.instagram.com/roubalsehgal/",
  },
  blog: {
    title: "Blog",
    description:
      "Notes on shipping products, Android, backend systems, and building on the side. Dummy posts for now — real ones coming later.",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
] as const;

export const intro =
  "hey, i'm Roubal. I build products that ship — from Android apps used by millions of travelers to distributed systems and indie tools for founders and teams.";

export const summaryItems: SummaryItem[] = [
  {
    id: "mmt",
    parts: [
      { type: "text", value: "Senior Software Engineer II at " },
      {
        type: "link",
        value: "MakeMyTrip",
        href: "https://www.makemytrip.com",
        favicon: "makemytrip.com",
      },
    ],
  },
  {
    id: "stack",
    parts: [
      {
        type: "text",
        value:
          "Ship Android apps and distributed systems for travel at scale, and build indie tools for founders and teams.",
      },
    ],
  },
  {
    id: "indie",
    parts: [
      { type: "text", value: "Building " },
      {
        type: "link",
        value: "LaunchBoard",
        href: "https://launchboard.dev",
        favicon: "launchboard.dev",
      },
      { type: "text", value: ", " },
      {
        type: "link",
        value: "DevRel Jobs",
        href: "https://devreljobs.com",
        favicon: "devreljobs.com",
      },
      { type: "text", value: ", and " },
      {
        type: "link",
        value: "SEO Rabbit",
        href: "https://tryseorabbit.com",
        favicon: "tryseorabbit.com",
      },
      { type: "text", value: " on the side" },
    ],
  },
  {
    id: "focus",
    parts: [
      {
        type: "text",
        value:
          "Care about clean architecture, product taste, and tools that create real leverage",
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "launchboard",
    name: "LaunchBoard",
    description:
      "Launch and grow SaaS products with streaks, support, and launch credits.",
    href: "https://launchboard.dev",
    favicon: "launchboard.dev",
  },
  {
    id: "devrel-jobs",
    name: "DevRel Jobs",
    description:
      "A focused job board for DevRel, advocacy, and developer marketing roles.",
    href: "https://devreljobs.com",
    favicon: "devreljobs.com",
  },
  {
    id: "seo-rabbit",
    name: "SEO Rabbit",
    description:
      "Lightweight SEO workflows for founders who want clearer organic growth.",
    href: "https://tryseorabbit.com",
    favicon: "tryseorabbit.com",
  },
  {
    id: "spendai",
    name: "SpendAI",
    description:
      "Android expense tracking with a clean, product-first mobile experience.",
    href: "https://spendai.in",
    favicon: "spendai.in",
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    href: `mailto:${siteConfig.email}`,
  },
  {
    id: "x",
    label: "X",
    href: siteConfig.social.x,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: siteConfig.social.instagram,
  },
  {
    id: "github",
    label: "GitHub",
    href: siteConfig.social.github,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
  },
];

export const footerLinks = [
  { label: "Email", href: `mailto:${siteConfig.email}`, external: false },
  { label: "X", href: siteConfig.social.x, external: true },
  { label: "GitHub", href: siteConfig.social.github, external: true },
  { label: "LinkedIn", href: siteConfig.social.linkedin, external: true },
  { label: "Blog", href: "/blog", external: false },
] as const;
