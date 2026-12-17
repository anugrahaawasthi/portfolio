/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG EXAMPLE  —  copy to config/site.ts and fill in your values.
 *
 *  Every personal string on the site flows from this file.
 *  Once filled in, the site will reflect your identity everywhere with no
 *  changes to page components.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─── Identity ─────────────────────────────────────────────────────────────────
export const PERSON = {
  name:      "Your Name",          // shown in footer, meta titles, about page
  firstName: "First",
  lastName:  "Last",
  initials:  "FL",
  location:  "Your City",          // shown in hero eyebrow and bio
  role:      "Software Engineer",  // shown in hero eyebrow and meta description
} as const;

// ─── Site metadata ────────────────────────────────────────────────────────────
export const SITE = {
  domain:     "yourdomain.com",
  description: `Software Engineer & Visual Storyteller based in ${PERSON.location}.`,
  /** Your photography site URL — shown in nav, footer, and photography section */
  artSiteUrl: process.env.NEXT_PUBLIC_ART_SITE_URL ?? "https://yourdomain.art",
} as const;

// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { href: "/work",    label: "Work"    },
  { href: "/photo",   label: "Photo"   },
  { href: "/about",   label: "About"   },
  { href: "/contact", label: "Contact" },
] as const;

// ─── Social links ─────────────────────────────────────────────────────────────
export const LINKEDIN_URL = "https://www.linkedin.com/in/yourusername/";

export const SOCIALS = [
  { label: "GitHub",       href: "https://github.com/yourusername"           },
  { label: "LinkedIn",     href: LINKEDIN_URL                                },
  { label: "yourdomain.art", href: SITE.artSiteUrl                           },
  { label: "Email",        href: "mailto:hello@yourdomain.com"               },
] as const;

/** Subset shown in the mobile menu */
export const MOBILE_MENU_SOCIALS = SOCIALS.filter((s) =>
  ["GitHub", "yourdomain.art"].includes(s.label)
);

// ─── Hero copy ────────────────────────────────────────────────────────────────
export const HERO = {
  /** Highlighted at the start of the tag line */
  role:      PERSON.role,
  /** The rest of the tag line, after the role */
  tagRest:   ["Visual Storyteller", PERSON.location],
  firstName: PERSON.firstName,
  lastName:  PERSON.lastName,
  lede:      "One sentence: what you build, or what you care about.",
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
  headingPlain:    "A brief, compelling phrase about",
  headingAccented: "what drives you.",
  body: "Two to three sentences expanding on the heading. Talk about your approach, your values, or what makes your work distinct.",
} as const;

// ─── Photo page ───────────────────────────────────────────────────────────────
export const PHOTO_PAGE = {
  blurb: "A short intro to your photography practice — gear, style, or what you look for in a shot.",
} as const;

// ─── Work page ────────────────────────────────────────────────────────────────
export const WORK_PAGE = {
  eyebrow:       "Engineering",
  headingMain:   "Selected",
  headingAccent: "Work",
  subheading:    "A collection of engineering projects — tools, systems, and interfaces built with care.",
} as const;

// ─── About page ───────────────────────────────────────────────────────────────
export const ABOUT = {
  photoCaption: `${PERSON.location} · 2025`,
  bio: [
    "Opening paragraph — who you are and what you do.",
    "Second paragraph — background, interests, or how you got here.",
    "Third paragraph — current focus or what you're working toward.",
    "Fourth paragraph — optional closing thought, personal note, or philosophy.",
  ],
  currently: [
    "Engineering at [Company] · Full-time",
    "Side project or interest",
    "Another current thing",
  ],
  tools: [
    "TypeScript", "React", "Next.js", "Node.js",
    "PostgreSQL", "Redis",
    // Add or remove to match your actual stack
  ],
} as const;

// ─── Contact page ─────────────────────────────────────────────────────────────
export const CONTACT = {
  email:      "hello@yourdomain.com",
  subheading: "Your contact page intro — an invitation to reach out, what you're open to, etc.",
  channels: [
    {
      label:       "Email",
      value:       "hello@yourdomain.com",
      href:        "mailto:hello@yourdomain.com",
      description: "Best for project inquiries or general conversation.",
    },
    {
      label:       "LinkedIn",
      value:       "linkedin.com/in/yourusername",
      href:        LINKEDIN_URL,
      description: "Professional background and experience.",
    },
    {
      label:       "GitHub",
      value:       "github.com/yourusername",
      href:        "https://github.com/yourusername",
      description: "Open-source work and side projects.",
    },
  ],
} as const;

// ─── Footer ───────────────────────────────────────────────────────────────────
export const FOOTER = {
  tagline: `© {year} · ${PERSON.name} · Built with Next.js`,
} as const;
