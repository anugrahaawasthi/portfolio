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
export const LINKEDIN_URL = "https://www.linkedin.com/in/anugraha-awasthi/";

export const SOCIALS = [
  { label: "GitHub",       href: "https://github.com/anugrahaawasthi" },
  { label: "LinkedIn",     href: LINKEDIN_URL                         },
  { label: "anugraha.art", href: SITE.artSiteUrl                      },
  { label: "Email",        href: "mailto:hello@yourdomain.com"        },
] as const;

/** Subset shown in the mobile menu */
export const MOBILE_MENU_SOCIALS = SOCIALS.filter((s) =>
  ["GitHub", "LinkedIn", "anugraha.art"].includes(s.label)
);

// ─── Hero copy ────────────────────────────────────────────────────────────────
export const HERO = {
  /** Highlighted at the start of the tag line */
  role:      PERSON.role,
  /** The rest of the tag line, after the role */
  tagRest:   ["Visual Storyteller", PERSON.location],
  firstName: PERSON.firstName,
  lastName:  PERSON.lastName,
  lede:      "I build LLM systems for production, and run my own on hardware at home.",
} as const;

// ─── Homepage — Selected Work section ─────────────────────────────────────────
export const SELECTED_WORK = {
  heading: "Selected work",
} as const;

// ─── Homepage — Photography teaser section ────────────────────────────────────
export const PHOTO_TEASER = {
  eyebrow: "Photography",
  heading: "Through the lens",
} as const;

// ─── Homepage — About strip ───────────────────────────────────────────────────
export const ABOUT_STRIP = {
  /** Plain part of the heading */
  headingPlain:    "LLM systems in production,",
  /** Accented part of the heading */
  headingAccented: "agents and a car at home.",
  body: "At Cigna I built a graph-backed policy agent and the evaluation pipeline my team adopted. On my own time my agents get a shared mailbox, a private chat and guardrails, and my Audi gets CarPlay directions on its cluster and HUD.",
} as const;

// ─── Photo page ───────────────────────────────────────────────────────────────
export const PHOTO_PAGE = {
  blurb: "Photo series from behind the camera. The full portfolio lives at anugraha.art.",
} as const;

// ─── Work page ────────────────────────────────────────────────────────────────
export const WORK_PAGE = {
  eyebrow:       "Engineering",
  headingMain:   "Selected",
  headingAccent: "work",
  subheading:    "Production LLM systems, agent infrastructure, a car project and a couple of papers. Each one: the problem, what I built, the key decisions, and where it stands.",
} as const;

// ─── About page ───────────────────────────────────────────────────────────────
export const ABOUT = {
  photoCaption: `${PERSON.location} · 2024`,
  bio: [
    "I'm a software engineer who builds LLM systems for production, and runs my own on hardware at home.",
    "At Cigna I built a Neo4j graph policy agent that answers with 90%+ accuracy in under 5 seconds, where the vendor tool managed about 75% in about a minute. Alongside it: an LLM-judge benchmark, an evaluation pipeline the team adopted, and a batch transcription API.",
    "On my own time I build for my agents and my car. Claude Code, Hermes and local agents share a mailbox over MCP and a private Matrix chat, with hooks that keep them in bounds. My Audi A7 shows CarPlay directions on its factory cluster and HUD.",
    "At RPI I led Android development for Shuttle Tracker and served as an RCOS coordinator. I also take photographs; those live at anugraha.art.",
  ],
  currently: [
    "Car-testing the CarPlay map on my A7's cluster",
    "Running agents that talk over a shared mailbox and Matrix",
    "A private assistant with shared graph memory in my home lab",
  ],
  tools: [
    "Python", "TypeScript", "Go", "Java", "C",
    "MCP", "Claude Code", "Neo4j", "QNX", "Android",
    "React", "Next.js", "Node.js", "D3.js", "PsychoPy",
    "PostgreSQL", "Redis", "WebGL", "Figma",
    "Sony α7CR", "Lightroom", "Capture One",
  ],
} as const;

// ─── Contact page ─────────────────────────────────────────────────────────────
export const CONTACT = {
  email:      "hello@yourdomain.com",
  subheading: "Questions about a project, or something you'd like to build together? Send a note.",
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
      href:        LINKEDIN_URL,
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
