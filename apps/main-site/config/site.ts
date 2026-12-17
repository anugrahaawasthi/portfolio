/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG  —  edit this file to update all personal details
 *  across the entire anugrahaawasthi.com site in one place.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─── Identity ─────────────────────────────────────────────────────────────────
export const PERSON = {
  name:      "Anugraha Awasthi",
  firstName: "Anugraha",
  lastName:  "Awasthi",
  initials:  "AA",
  location:  "Philadelphia",
  role:      "Software Engineer",
} as const;

// ─── Site metadata ────────────────────────────────────────────────────────────
export const SITE = {
  domain:      "anugrahaawasthi.com",
  description: `Software Engineer & Visual Storyteller based in ${PERSON.location}.`,
  /** Photography site URL — used in nav, footer, and photography section */
  artSiteUrl:  process.env.NEXT_PUBLIC_ART_SITE_URL ?? "https://anugraha.art",
} as const;

// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { href: "/work",    label: "Work"    },
  { href: "/photo",   label: "Photo"   },
  { href: "/about",   label: "About"   },
  { href: "/contact", label: "Contact" },
] as const;

// ─── Social links ─────────────────────────────────────────────────────────────
export const SOCIALS = [
  { label: "GitHub",       href: "https://github.com/anugrahaawasthi"      },
  { label: "LinkedIn",     href: "https://www.linkedin.com/in/anugraha-awasthi/" },
  { label: "anugraha.art", href: SITE.artSiteUrl                           },
  { label: "Email",        href: "mailto:hello@yourdomain.com"             },
] as const;

/** Subset shown in the mobile menu */
export const MOBILE_MENU_SOCIALS = SOCIALS.filter((s) =>
  ["GitHub", "anugraha.art"].includes(s.label)
);

// ─── Hero copy ────────────────────────────────────────────────────────────────
export const HERO = {
  eyebrow:   `${PERSON.role} · Visual Storyteller · ${PERSON.location}`,
  firstName: PERSON.firstName,
  lastName:  PERSON.lastName,
  tagline:   [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
  ],
} as const;

// ─── Homepage — Selected Work section ─────────────────────────────────────────
export const SELECTED_WORK = {
  heading: "Selected Work",
} as const;

// ─── Homepage — Photography teaser section ────────────────────────────────────
export const PHOTO_TEASER = {
  eyebrow: "Photography",
  heading: "Through the Lens",
} as const;

// ─── Homepage — About strip ───────────────────────────────────────────────────
export const ABOUT_STRIP = {
  /** Plain part of the heading */
  headingPlain:    "Lorem ipsum dolor sit amet, consectetur",
  /** Accented/italic part of the heading */
  headingAccented: "adipiscing elit.",
  body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
} as const;

// ─── Photo page ───────────────────────────────────────────────────────────────
export const PHOTO_PAGE = {
  blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
} as const;

// ─── Work page ────────────────────────────────────────────────────────────────
export const WORK_PAGE = {
  eyebrow:     "Engineering",
  headingMain: "Selected",
  headingAccent: "Work",
  subheading:  "A collection of engineering projects — tools, systems, and interfaces built with care.",
} as const;

// ─── About page ───────────────────────────────────────────────────────────────
export const ABOUT = {
  photoCaption: `${PERSON.location} · 2024`,
  bio: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
  ],
  currently: [
    "Engineering at [Company] · Full-time",
    "Lorem ipsum dolor sit amet",
    "Consectetur adipiscing elit",
  ],
  tools: [
    "TypeScript", "React", "Next.js", "Node.js",
    "PostgreSQL", "Redis", "WebGL", "Figma",
    "Sony α7CR", "Lightroom", "Capture One",
  ],
} as const;

// ─── Contact page ─────────────────────────────────────────────────────────────
export const CONTACT = {
  email:      "hello@yourdomain.com",
  subheading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
  channels: [
    {
      label:       "Email",
      value:       "hello@yourdomain.com",
      href:        "mailto:hello@yourdomain.com",
      description: "Best for project inquiries or general conversation.",
    },
    {
      label:       "LinkedIn",
      value:       "linkedin.com/in/anugraha-awasthi",
      href:        "https://www.linkedin.com/in/anugraha-awasthi/",
      description: "Professional background and experience.",
    },
    {
      label:       "GitHub",
      value:       "github.com/anugrahaawasthi",
      href:        "https://github.com/anugrahaawasthi",
      description: "Open-source work and side projects.",
    },
  ],
} as const;

// ─── Footer ───────────────────────────────────────────────────────────────────
export const FOOTER = {
  tagline: `© {year} · ${PERSON.name} · Built with Next.js`,
} as const;
