/**
 * Site-wide configuration. Components read from here instead of hardcoding
 * copy, links, or nav structure, so the whole app stays consistent when the
 * IA changes.
 */

export const siteConfig = {
  name: "ThePath",
  tagline: "Your Journey Begins Here.",
  description:
    "ThePath is an AI-powered discovery platform for colleges, universities, skill centres, scholarships, and career opportunities.",
  url: "https://thepath.example.com",
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const primaryNav: NavItem[] = [
  {
    label: "Explore",
    href: "/explore",
    children: [
      { label: "Institutes", href: "/explore/institutes" },
      { label: "Courses", href: "/courses" },
      { label: "Scholarships", href: "/scholarships" },
    ],
  },
  { label: "Career Guidance", href: "/career-guidance" },
  { label: "Compare", href: "/compare" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Discover",
    items: [
      { label: "Explore Institutes", href: "/explore/institutes" },
      { label: "Courses", href: "/courses" },
      { label: "Scholarships", href: "/scholarships" },
      { label: "Career Guidance", href: "/career-guidance" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
