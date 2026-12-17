import { SHOW_PLACEHOLDERS } from "@/lib/placeholders";

/**
 * ─────────────────────────────────────────────────────────────────
 *  SITE CONFIG  —  edit this file to update all personal details
 *  across the entire anugraha.art site in one place.
 * ─────────────────────────────────────────────────────────────────
 */

// ─── Identity ─────────────────────────────────────────────────────────────────
export const PERSON = {
  name:         "Anugraha Awasthi",
  firstName:    "Anugraha",
  handle:       "ANUGRAHA",
  location:     "New Jersey",
  locationShort:"New Jersey",
  role:         "Amateur Photographer",
  camera:       "Sony α7CR",
} as const;

// ─── Site metadata ────────────────────────────────────────────────────────────
export const SITE = {
  /** anugraha.art domain — used in OG tags etc. */
  domain:      "anugraha.art",
  name:        "Anugraha.art",
  description: `Capturing moments in ${PERSON.location} and beyond.`,
  /** Your software engineering main-site URL — single source of truth */
  mainSiteUrl: process.env.NEXT_PUBLIC_MAIN_SITE_URL ?? "https://anugrahaawasthi.com",
} as const;

// ─── Contact ──────────────────────────────────────────────────────────────────
export const CONTACT = {
  email:     "hello@yourdomain.com",
  emailHref: "mailto:hello@yourdomain.com",
  printInquiryHref: "mailto:hello@yourdomain.com?subject=Print%20inquiry",
} as const;

// ─── Social links ─────────────────────────────────────────────────────────────
type SocialPage = "footer" | "about" | "contact";

const ALL_SOCIALS: ReadonlyArray<{
  readonly label: string;
  readonly href: string;
  readonly show: readonly SocialPage[];
}> = [
  { label: "Instagram", href: "https://instagram.com/anugraha_awasthi", show: ["footer", "about", "contact"] },
  { label: "Flickr",      href: "https://www.flickr.com/people/anugrahaawasthi/",       show: ["footer", "about"] },
  { label: "Email",     href: CONTACT.emailHref,                show: ["about", "contact"] },
];

/** The template email is a placeholder, so production leaves it out. */
export const SOCIALS = ALL_SOCIALS.filter((s) => SHOW_PLACEHOLDERS || s.label !== "Email");

export type SocialLabel = (typeof ALL_SOCIALS)[number]["label"];

// ─── Navigation ───────────────────────────────────────────────────────────────
const ALL_NAV_LINKS = [
  { href: "/work",    label: "Work"    },
  { href: "/prints",  label: "Prints"  },
  { href: "/about",   label: "About"   },
  { href: "/contact", label: "Contact" },
] as const;

/** About and Prints still hold placeholder copy, so production leaves them out. */
export const NAV_LINKS = ALL_NAV_LINKS.filter(
  (l) => SHOW_PLACEHOLDERS || (l.href !== "/about" && l.href !== "/prints")
);

// ─── Hero copy ────────────────────────────────────────────────────────────────
export const HERO = {
  eyebrow:     `${PERSON.handle} · AWASTHI · PHOTOGRAPHER · ${PERSON.locationShort.toUpperCase()}`,
  titleLine1:  "VISUAL",
  titleLine2:  "STORIES",
  descriptor:  [
    "Software Engineer and Amateur Photographer!",
    "I love building new things and capturing art in the world around me.",
  ],
} as const;

// ─── About / bio ──────────────────────────────────────────────────────────────
export const BIO = {
  short: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.",
  paragraphs: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis.",
  ],
  statement: `"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."`,
} as const;

// ─── Gear ─────────────────────────────────────────────────────────────────────
export const GEAR = [
  { item: "Sony α7CR",                role: "Primary body"},
  { item: "Sony FE 16-35mm f/2.8 GM", role: "Cityscapes, wide-angle"},
  { item: "Sony FE 85mm f/1.4 GM",    role: "Portraits"},
  { item: "Sony α6400",                role: "Previous camera body"},
  { item: "Sigma 16mm f/1.4 DC DN", role: "Previous wide-angle lens"},
  { item: "Sony E 18-135mm f/3.5-5.6",    role: "Previous lens"},
] as const;

// ─── Influences ───────────────────────────────────────────────────────────────
// export const INFLUENCES = [
//   "Daido Moriyama",
//   "Fan Ho",
//   "Vivian Maier",
//   "Sohrab Hura",
//   "Raghu Rai",
//   "Antoine d'Agata",
// ] as const;

// ─── Prints page copy ─────────────────────────────────────────────────────────
export const PRINTS = {
  bodyCopy: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  ctaLabel: "Notify me when available",
  footerNote: `Or email ${CONTACT.email}`,
} as const;

// ─── Contact page channels ────────────────────────────────────────────────────
const ALL_CONTACT_CHANNELS = [
  {
    label:       "Email",
    value:       CONTACT.email,
    href:        CONTACT.emailHref,
    description: "Commissions, print inquiries, or just a hello.",
  },
  {
    label:       "Instagram",
    value:       "@anugraha_awasthi",
    href:        "https://www.instagram.com/anugraha_awasthi",
    description: "Latest work and behind-the-scenes.",
  },
] as const;

export const CONTACT_CHANNELS = ALL_CONTACT_CHANNELS.filter(
  (c) => SHOW_PLACEHOLDERS || c.label !== "Email"
);

// ─── Footer copy ──────────────────────────────────────────────────────────────
export const FOOTER = {
  tagline: `© {year} · ${PERSON.name} · All rights reserved`,
} as const;
