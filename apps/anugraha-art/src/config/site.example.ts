/**
 * ─────────────────────────────────────────────────────────────────
 *  SITE CONFIG EXAMPLE  —  copy to site.ts and fill in your values
 *
 *  Every personal string on the site flows from this file.
 *  After filling it in, run `npm run sync` to pull your photos
 *  from Cloudinary and generate src/data/projects.ts.
 * ─────────────────────────────────────────────────────────────────
 */

// ─── Identity ─────────────────────────────────────────────────────────────────
export const PERSON = {
  name:          "Your Name",           // shown in footer, page titles, meta descriptions
  firstName:     "First",               // used in greetings / hero copy if needed
  handle:        "YOURHANDLE",          // ALL-CAPS version shown in marquee eyebrow
  location:      "Your City, State",    // shown in bio and image overlays
  locationShort: "Your City",           // shorter form used in the eyebrow ticker
  role:          "Amateur Photographer",
  camera:        "Your Camera Body",    // shown in gear list header (optional flavour)
} as const;

// ─── Site metadata ────────────────────────────────────────────────────────────
export const SITE = {
  domain:      "yourdomain.art",        // used in OG tags, footer, header links
  name:        "YourDomain.art",        // tab / OG title
  description: `Capturing moments in ${PERSON.location} and beyond.`,
  /** Your software engineering site — shown in the header as "Engineering →" */
  mainSiteUrl: process.env.NEXT_PUBLIC_MAIN_SITE_URL ?? "https://yourdomain.com",
} as const;

// ─── Contact ──────────────────────────────────────────────────────────────────
export const CONTACT = {
  email:            "hello@yourdomain.com",
  emailHref:        "mailto:hello@yourdomain.com",
  printInquiryHref: "mailto:hello@yourdomain.com?subject=Print%20inquiry",
} as const;

// ─── Social links ─────────────────────────────────────────────────────────────
// show: which pages display this link ("footer", "about", "contact")
type SocialPage = "footer" | "about" | "contact";

export const SOCIALS: ReadonlyArray<{
  readonly label: string;
  readonly href: string;
  readonly show: readonly SocialPage[];
}> = [
  { label: "Instagram", href: "https://instagram.com/yourhandle",   show: ["footer", "about", "contact"] },
  { label: "Flickr",    href: "https://flickr.com/photos/yourname", show: ["footer", "about"] },
  { label: "Email",     href: CONTACT.emailHref,                    show: ["about", "contact"] },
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
  eyebrow:    `${PERSON.handle} · PHOTOGRAPHER · ${PERSON.locationShort.toUpperCase()}`,
  titleLine1: "VISUAL",                 // first line of the hero title (white)
  titleLine2: "STORIES",               // second line (shimmer effect) — keep short
  descriptor: [
    "Your one-line description here.",
    "A second line if needed.",
  ],
} as const;

// ─── About / bio ──────────────────────────────────────────────────────────────
export const BIO = {
  /** Opening sentence — the first sentence is combined with role + location from PERSON. */
  short: "Your short bio intro sentence here.",
  paragraphs: [
    "First longer bio paragraph.",
    "Second paragraph.",
    "Third paragraph (optional — remove if not needed).",
  ],
  /** Large pull-quote shown on the homepage. Include the quotes in the string. */
  statement: `"Your memorable pull-quote about your photography here."`,
} as const;

// ─── Gear ─────────────────────────────────────────────────────────────────────
// Shown in the About page sidebar. Add or remove rows as needed.
export const GEAR = [
  { item: "Your Camera Body",  role: "Primary body"   },
  { item: "Your Wide Lens",    role: "Wide angle"     },
  { item: "Your Portrait Lens", role: "Portraits"     },
] as const;

// ─── Prints page copy ─────────────────────────────────────────────────────────
export const PRINTS = {
  bodyCopy:  "Your prints page description. Explain what you offer, turnaround times, materials, etc.",
  ctaLabel:  "Notify me when available",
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
    value:       "@yourhandle",
    href:        "https://instagram.com/yourhandle",
    description: "Latest work and behind-the-scenes.",
  },
] as const;

// ─── Footer copy ──────────────────────────────────────────────────────────────
export const FOOTER = {
  tagline: `© {year} · ${PERSON.name} · All rights reserved`,
} as const;
