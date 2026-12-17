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
  location:  "New Jersey",
  role:      "Software Engineer",
} as const;

// ─── Site metadata ────────────────────────────────────────────────────────────
export const SITE = {
  domain:      "anugrahaawasthi.com",
  description: `Software Engineer & Amateur Photographer based in ${PERSON.location}.`,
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
  tagRest:   ["Amateur Photographer", PERSON.location],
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
    "I'm an AI engineer who builds applied AI systems for production.",
    "My interest in technology started with my first-ever laptop (a boxy white Toshiba Satellite) at the age of 6, pulled from my parents' attic and, funnily, older than I was. Its hard drive had crashed, so my dad and I spent a late night installing a new one and switching from Windows XP to a disc copy of Ubuntu, my first experience with Linux. I was absolutely hooked, not just on the wonder of the technology itself, but also on how I could use it to make the world a better place.",
    "At RPI, I led our school's open-source foundation, RCOS, and grew it from about 50 to over 500 members during my tenure. I also took a leap of faith: knowing nothing about mobile app development, I built our first native Android app for the campus shuttle tracker while the rest of the team focused on iOS. Starting from Google's own Maps demo project, I added bus stops, routes and live bus locations, and eventually built a full crowdsourcing system for location, much like the one Transit app riders use to improve the accuracy of subway locations and times.",
    "After graduating and starting my career as an AI engineer, I went deeper into homelabbing, eventually building a cluster of three enterprise servers and two Nvidia DGX Sparks, linked by a 100Gb/s InfiniBand interconnect. Thanks to Proxmox, it's my sandbox, test bench and production hardware for my own applications all at once.",
    "My hobbies extend beyond technology, too. I love amateur photography, especially cityscapes, landmarks and long exposures with intricate lines (though I'm branching out to portraits of people and pets as well). I'm also a car enthusiast, backporting features from much newer cars to my 10-year-old sedan. And music is a hobby I love to share: I play guitar and piano, and I love exploring what's new in audio, especially IEMs and how faithfully they reproduce music as it was recorded in the studio.",
    "One of life's greatest joys is learning something new and exciting every day. If there's anything you'd like to share or ask about, or you just want to talk about new developments in these fields, I'd love to chat! Feel free to reach me on LinkedIn or GitHub below :)",
  ],
  currently: [
    "Car-testing the CarPlay map on my A7's cluster",
    "Running agents that talk over a shared mailbox and Matrix",
    "My own J.A.R.V.I.S., with memory shared across AI providers, in my home lab",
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
  subheading: "Questions about a project, or something you'd like to build together? LinkedIn is the quickest way to reach me.",
  channels: [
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
