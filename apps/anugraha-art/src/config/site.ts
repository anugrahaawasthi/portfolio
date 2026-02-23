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
  location:     "Philadelphia, PA",
  locationShort:"Philadelphia",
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
  email:     "hello@anugraha.art",
  emailHref: "mailto:hello@anugraha.art",
  printInquiryHref: "mailto:hello@anugraha.art?subject=Print%20inquiry",
} as const;

// ─── Social links ─────────────────────────────────────────────────────────────
type SocialPage = "footer" | "about" | "contact";

export const SOCIALS: ReadonlyArray<{
  readonly label: string;
  readonly href: string;
  readonly show: readonly SocialPage[];
}> = [
  { label: "Instagram", href: "https://instagram.com/anugraha_awasthi", show: ["footer", "about", "contact"] },
  { label: "Flickr",      href: "https://www.flickr.com/people/anugrahaawasthi/",       show: ["footer", "about"] },
  { label: "Email",     href: CONTACT.emailHref,                show: ["about", "contact"] },
];

export type SocialLabel = (typeof SOCIALS)[number]["label"];

// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { href: "/work",    label: "Work"    },
  { href: "/prints",  label: "Prints"  },
  { href: "/about",   label: "About"   },
  { href: "/contact", label: "Contact" },
] as const;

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
  short: `Amateur photographer based in ${PERSON.location}. I shoot what moves me — mostly at night, in the cold, or in the in-between hours when a city hasn't decided yet what it wants to be.`,
  paragraphs: [
    `I started seriously photographing in 2019, mostly on the streets of Philly. The city has been my primary subject ever since — its grit, its contradictions, the way it holds its history and its decay in the same frame without apology.`,
    `By day I work as a Software Engineer. Photography is the counterweight — where engineering asks for precision and repeatability, photography rewards the unrepeatable moment. I'm interested in the image that couldn't have been planned.`,
    `I shoot on Nikon Z-system mirrorless. Most work is done in low light, often at high ISO, without flash. I print occasionally and am developing a fine art prints collection.`,
  ],
  statement: `"I am interested in the interval before the subject settles into performing. The city in the hour before it wakes up. Light that exists for thirty seconds and then is gone."`,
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
  bodyCopy: "A limited collection of archival-quality fine art prints is in development. Each print will be hand-selected, numbered, and signed.",
  ctaLabel: "Notify me when available",
  footerNote: `Or email ${CONTACT.email}`,
} as const;

// ─── Contact page channels ────────────────────────────────────────────────────
export const CONTACT_CHANNELS = [
  {
    label:       "Email",
    value:       CONTACT.email,
    href:        CONTACT.emailHref,
    description: "Commissions, print inquiries, or just a hello.",
  },
  {
    label:       "Instagram",
    value:       "@anugraha_awasthi",
    href:        "https://instagram.com/anugraha_awasthi",
    description: "Latest work and behind-the-scenes.",
  },
] as const;

// ─── Footer copy ──────────────────────────────────────────────────────────────
export const FOOTER = {
  tagline: `© {year} · ${PERSON.name} · All rights reserved`,
} as const;
