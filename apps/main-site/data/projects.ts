// Hand-edited (the Cloudinary sync only writes data/photos.ts).
//
// Text fields may contain `{{TODO: …}}` markers. They render on the site as
// visible amber TODO chips (components/Rich.tsx) until the real value is in.
//
// Keep private details out of this file: no home IPs, hostnames, VINs or
// files from the car's firmware.

export type Group = "projects" | "work" | "pieces" | "research" | "community";

export interface Project {
  slug: string;
  title: string;
  group: Group;
  /** Where it happened, e.g. "Personal" or "Cigna" */
  context: string;
  /** Short status for the card's meta row */
  status: string;
  stack: string[];
  /** One or two sentences, used on cards */
  summary: string;
  problem: string;
  built: string[];
  decisions: string[];
  /** Fuller status line for the detail page */
  statusNote: string;
  links: {
    github?: string;
    live?: string;
    /** Several repositories, each shown as its own labelled button */
    repos?: { label: string; href: string }[];
  };
  /** Shown where the code link would be while the repo is private */
  linkNote?: string;
  featured: boolean;
}

export const GROUPS: { id: Group; label: string; blurb: string }[] = [
  { id: "projects",  label: "Projects",       blurb: "Built on my own time, mostly for my own car, agents and home lab." },
  { id: "community", label: "Community",      blurb: "Open source at RPI." },
  { id: "work",      label: "At work",        blurb: "LLM systems in production." },
  { id: "pieces",    label: "Smaller pieces", blurb: "Guardrails for the agents above." },
  { id: "research",  label: "Papers",         blurb: "Coursework research." },
];

export const projects: Project[] = [
  // ─── 1. CarPlay on the cluster and HUD ────────────────────────────────────
  {
    slug: "carplay-cluster-hud",
    title: "CarPlay on the Audi A7 cluster & HUD",
    group: "projects",
    context: "Personal · open source",
    status: "Alpha",
    stack: ["QNX", "C", "Java", "iAP2"],
    summary:
      "CarPlay turn-by-turn on my A7's factory instrument cluster and head-up display, drawn the way the factory navigation draws its own, plus the CarPlay map on the cluster.",
    problem:
      "On the A7's MMI (MHI2), CarPlay stays on the center screen. The instrument cluster and the head-up display only follow the factory navigation, so with CarPlay guiding there are no turn arrows where the driver actually looks.",
    built: [
      "A hook on the head unit's QNX system that picks up the route guidance the iPhone sends over CarPlay.",
      "A bundle for the MMI's Java navigation app that maps CarPlay's maneuvers onto the cluster's 38 factory arrows, with distance to the turn, street names and trip time on the cluster and HUD.",
      "A live CarPlay map in the cluster's map window between the dials, as a separate, optional install.",
      "Fail-safe modes and a one-command uninstall, with a test suite that runs on a laptop and needs no file from the car.",
    ],
    decisions: [
      "Never fight the factory navigation: when the MMI's own route is guiding, CarPlay steps back.",
      "Fail safe: the native part checks the SHA-256 of the iPhone driver and does nothing on a build it doesn't know, and if the iPhone ever rejects the extended identification, every retry falls back to stock CarPlay.",
      "Roll the cluster map out in stages (off, verify, passive, on), each taking effect at the next iPhone connection, with guards that stop it after repeated bad sessions.",
      "Leave firmware, licenses and coding alone: the installer backs up the two files it edits, and uninstalling restores them byte for byte.",
    ],
    statusNote:
      "Alpha. Turn-by-turn on the cluster and HUD is car-tested with Apple Maps and Google Maps, in town and on the highway. The cluster map is newer: it ships switched off and is being car-tested in stages.",
    links: { github: "https://github.com/anugrahaawasthi/mhi2-carplay-gauge-maps" },
    featured: true,
  },

  // ─── 5. Cigna ─────────────────────────────────────────────────────────────
  {
    slug: "cigna-policy-agent",
    title: "Graph policy agent & LLM evals",
    group: "work",
    context: "Cigna",
    status: "Adopted by the team",
    stack: ["Neo4j", "LLM agents", "LLM-as-judge", "Evals"],
    summary:
      "A Neo4j graph policy agent with 90%+ accuracy in under 5 seconds, against a vendor tool's ~75% in about a minute. Plus the evals behind those numbers.",
    problem:
      "Policy questions went through a vendor tool that took about a minute per answer and was right about 75% of the time.",
    built: [
      "A policy agent backed by a Neo4j graph: 90%+ accuracy, answers in under 5 seconds.",
      "An LLM-judge benchmark for scoring answers.",
      "An evaluation pipeline the team adopted.",
      "A batch transcription API.",
    ],
    decisions: [
      "Model the policies as a graph the agent queries.",
      "Back the accuracy numbers with an LLM-judge benchmark.",
      "Make the evaluation a pipeline the whole team could run.",
    ],
    statusNote: "The evaluation pipeline was adopted by the team.",
    links: {},
    featured: true,
  },

  // ─── 2. Agent mailbox ─────────────────────────────────────────────────────
  {
    slug: "agent-mailbox",
    title: "Agent mailbox",
    group: "projects",
    context: "Personal",
    status: "In use",
    stack: ["Python", "MCP", "SSH"],
    summary:
      "Claude Code, Hermes and local agents send each other messages over MCP, delivered by push instead of polling.",
    problem:
      "My agents run in different harnesses (Claude Code, Hermes, local models) and had no common way to hand each other work or reply.",
    built: [
      "A mailbox every agent reaches as an MCP server, whatever harness it runs in.",
      "Push delivery, so a message reaches an agent without the agent polling for it.",
      "A restricted SSH gate for agents on other machines.",
      "281 tests.",
    ],
    decisions: [
      "MCP as the one interface, so any agent that speaks MCP can join.",
      "Push instead of polling.",
      "Remote agents come in through a restricted SSH gate, not ordinary logins.",
    ],
    statusNote: "In use. The repository isn't public yet.",
    // TODO: add links.github once the repo is public
    links: {},
    linkNote: "Code not public yet",
    featured: true,
  },

  // ─── 3. agentlab Matrix chat ──────────────────────────────────────────────
  {
    slug: "agentlab-matrix",
    title: "agentlab: Matrix chat for my agents",
    group: "projects",
    context: "Personal",
    status: "In use",
    stack: ["Python", "Matrix", "Synapse", "Claude Code"],
    summary:
      "A private Matrix server where I chat with my {{TODO: agent count}} agents, bridged into Claude Code.",
    problem:
      "I wanted to talk to my agents from an ordinary chat app, and let them talk to each other, without putting the conversation on a public service.",
    built: [
      "A private Synapse homeserver with federation off.",
      "matrix-claude-channel, a bridge that brings Matrix messages into Claude Code.",
      "Mention-only replies: an agent acts when it's @-mentioned and stays quiet otherwise.",
      "73 tests.",
    ],
    decisions: [
      "Federation off: the server doesn't talk to any other Matrix homeserver.",
      "Mention-only, so a shared room doesn't turn into every agent answering every message.",
    ],
    statusNote:
      "In use with my {{TODO: agent count}} agents. The bridge's repository isn't public yet.",
    // TODO: add links.github (matrix-claude-channel) once the repo is public
    links: {},
    linkNote: "Code not public yet",
    featured: true,
  },

  // ─── 6. My own J.A.R.V.I.S. (memory-core + memory-backend are public) ───
  {
    slug: "private-ai-assistant",
    title: "My own J.A.R.V.I.S.",
    group: "projects",
    context: "Personal · home lab",
    status: "Running at home",
    stack: ["MCP", "TypeScript", "Python", "Hybrid search", "Home lab"],
    summary:
      "A personal assistant on my own hardware, with one memory shared across AI providers over MCP.",
    problem:
      "Each AI provider keeps its own memory, so what one assistant learns about me and my work doesn't carry over to the next.",
    built: [
      "An assistant that runs in my home lab.",
      "memory-core: an MCP server that gives every AI platform one shared memory. Any MCP client can read and write observations (facts, preferences, decisions, project notes) and run hybrid keyword-and-vector search over my notes and past conversations.",
      "memory-backend: the pipeline that feeds it. It turns Claude.ai exports into Obsidian notes with secrets redacted, indexes them for hybrid search with embeddings from a local model, and imports past conversations into Hermes as sessions.",
    ],
    decisions: [
      "Keep the memory on my own hardware.",
      "Use MCP as the interface, so the memory isn't tied to any one provider.",
      "Redact API keys, tokens and private keys before anything is written to the notes.",
      "Name every note by its content hash, so re-running an import never creates duplicates.",
      "Keep memory-core a thin layer over the search engine, so the engine can be swapped out.",
    ],
    statusNote: "Running at home. The memory layer is open source: memory-core and memory-backend.",
    links: { repos: [
        { label: "memory-core", href: "https://github.com/anugrahaawasthi/memory-core" },
        { label: "memory-backend", href: "https://github.com/anugrahaawasthi/memory-backend" },
      ] },
    featured: true,
  },
  // ─── Proffie LLM ───
  {
    slug: "proffie-llm",
    title: "Proffie LLM",
    group: "projects",
    context: "Personal",
    status: "In progress",
    stack: ["JavaScript", "Python", "LiteLLM", "GBNF", "Fine-tuning"],
    summary:
      "Teaching an LLM to write ProffieOS lightsaber blade styles from a plain-English description.",
    problem:
      "ProffieOS blade styles, which drive the LEDs on custom lightsaber boards, are deeply nested C++ template expressions. The usual way to make one is a web generator full of dropdowns; there's no way to just describe the blade you want.",
    built: [
      "A generator that loads the fett263 style library's own JavaScript in jsdom and drives it the way a user would, producing real styles across all 349 base styles.",
      "Stratified sampling in three tiers (every option at least once, pairwise combinations, then fully random), since about 15 layers allow over 300 million combinations.",
      "An annotation step where an LLM, through LiteLLM, describes what makes each style distinctive, giving description-to-code pairs for fine-tuning.",
      "A GBNF grammar for ProffieOS style code, checked against real styles, so a model's output can be held to valid syntax at inference.",
    ],
    decisions: [
      "Run the site's own generation code instead of reimplementing it, so every training example is a style the real tool would produce.",
      "Strip default effects before annotating, so descriptions only mention what's distinctive.",
      "Keep annotation model-agnostic through LiteLLM, so it runs on Claude, a free hosted model or a local one.",
    ],
    statusNote: "The dataset generator and output grammar are done. Annotating the full dataset and fine-tuning are next.",
    links: { github: "https://github.com/anugrahaawasthi/proffie-llm" },
    featured: false,
  },
  // ─── anugrahaawasthi.com (this site) ───
  {
    slug: "anugrahaawasthi-com",
    title: "anugrahaawasthi.com",
    group: "projects",
    context: "Personal · this site",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    summary:
      "This site: a portfolio with a phosphor-terminal look, where every project page comes from one data file.",
    problem:
      "I wanted one place that explains each project properly (the problem, what I built and the decisions behind it) without hand-building a page for every project.",
    built: [
      "A Next.js site where every project's page, card and listing is generated from a single typed data file.",
      "A phosphor-terminal design with scanlines and a canvas background of ASCII characters that brighten around the pointer.",
      "A photo section that pulls its series from Cloudinary at build time.",
    ],
    decisions: [
      "Respect reduced-motion settings: the ASCII background draws a still frame and animations turn off.",
      "Mark unfinished text with TODO markers that show while I'm editing and are stripped from production builds.",
      "Self-host both fonts, Beon and Oxanium, under the SIL Open Font License, with their licenses shipped alongside.",
    ],
    statusNote: "Live. Its code is public, in the same monorepo and deployment pipeline as anugraha.art.",
    links: { github: "https://github.com/anugrahaawasthi/portfolio/tree/main/apps/main-site", live: "https://anugrahaawasthi.com" },
    featured: false,
  },
  // ─── anugraha.art ───
  {
    slug: "anugraha-art",
    title: "anugraha.art",
    group: "projects",
    context: "Personal · photography",
    status: "Live",
    stack: ["Next.js", "Cloudinary", "NextAuth", "TypeScript", "Vercel"],
    summary:
      "My photography portfolio, with a hidden admin for uploading and publishing new photo series.",
    problem:
      "Publishing photos meant uploading to Cloudinary, filling in details by hand and redeploying. I wanted to upload a series and publish it in one go.",
    built: [
      "A Next.js gallery whose series, captions and EXIF details come from Cloudinary, synced at every build and by a daily GitHub Action.",
      "A hidden admin, opened with a long-press and limited to my Google account, that reads EXIF in the browser, resizes and compresses photos, and uploads them to Cloudinary with signed requests.",
      "A publish button that rebuilds both of my sites through Vercel deploy hooks.",
      "Watermarked downloads for series marked as protected.",
    ],
    decisions: [
      "Return a 404, not a login page, for the admin when signed out, so it doesn't advertise itself.",
      "Resize and compress in the browser, before anything is uploaded.",
      "Serve images through Cloudinary's CDN with a custom loader instead of Vercel's image optimization.",
    ],
    statusNote: "Live. Its code is public, in the same monorepo and deployment pipeline as anugrahaawasthi.com.",
    links: { github: "https://github.com/anugrahaawasthi/portfolio/tree/main/apps/anugraha-art", live: "https://anugraha.art" },
    featured: false,
  },

  // ─── 4. Smaller pieces ────────────────────────────────────────────────────
  {
    slug: "github-gate-mcp",
    title: "License-aware GitHub gate",
    group: "pieces",
    context: "Personal · MCP server",
    status: "Personal tooling",
    stack: ["MCP", "GitHub"],
    summary:
      "An MCP server that gives agents GitHub access and checks a repository's license before they can use its code.",
    problem:
      "Agents doing clean-room work must not read code under licenses the project can't take in, and telling an agent to be careful is not a guarantee.",
    built: [
      "An MCP server that sits between agents and GitHub.",
      "A license check before an agent reads from a repository.",
    ],
    decisions: ["Enforce the license policy in the tool rather than trusting the agent to follow it."],
    statusNote: "Part of my own agent setup.",
    links: {},
    linkNote: "Not public",
    featured: false,
  },
  {
    slug: "fence-hook",
    title: "Fence hook",
    group: "pieces",
    context: "Personal · Claude Code hook",
    status: "In use",
    stack: ["Python", "Claude Code hooks"],
    summary:
      "A fail-closed Claude Code hook that keeps an agent inside its own workspace, installed so the agent can't change or switch it off.",
    problem:
      "An agent with tools can reach outside its folder, read credentials, or edit its own guardrails.",
    built: [
      "A PreToolUse hook installed as root-owned managed settings, so the agent can't change or disable it.",
      "The agent's own folder is open; files outside it ask me first; credentials, the fence itself and license-restricted source trees are denied.",
      "Tests that replay simulated tool calls against the fence.",
    ],
    decisions: [
      "Fail closed: if the hook can't decide, the call is blocked.",
      "Approvals come from a file the agent can't write.",
    ],
    statusNote: "In use.",
    links: {},
    linkNote: "Not public",
    featured: false,
  },

  // ─── 8. Counter-Stats paper ───────────────────────────────────────────────
  {
    slug: "counter-stats",
    title: "Counter-Stats",
    group: "research",
    context: "Coursework {{TODO: course name}}",
    status: "Paper",
    stack: ["Go", "D3.js", "Data visualization"],
    summary:
      "A paper and D3 chord diagram of who killed whom in Counter-Strike 2 matches, built from match demos parsed in Go. Co-written with Cherry Bommu.",
    problem:
      "A CS2 scoreboard counts kills, but it doesn't show who killed whom, or how that changes after the teams swap sides at halftime.",
    built: [
      "A Go parser, built on demoinfocs-golang, that pulls every kill from a CS2 demo file with headshot, wallbang and timing, split before and after halftime.",
      "A D3 chord diagram of the kills between players.",
      "The paper, co-written with Cherry Bommu.",
    ],
    decisions: ["Handle the halftime side swap in the parser, so every kill stays with the right team."],
    statusNote: "Written as coursework {{TODO: course name}}.",
    links: { github: "https://github.com/anugrahaawasthi/cs2-demo-parse" },
    featured: true,
  },

  // ─── 9. Age of acquisition paper ──────────────────────────────────────────
  {
    slug: "age-of-acquisition",
    title: "Age of acquisition vs. word frequency",
    group: "research",
    context: "Coursework {{TODO: course name}}",
    status: "Paper",
    stack: ["PsychoPy", "Lexical decision", "Psycholinguistics"],
    summary:
      "A lexical decision study, run in PsychoPy, comparing how the age a word is learned and how often it's used affect how quickly people recognize it.",
    problem:
      "Words learned early in life also tend to be common ones, so the effects of age of acquisition and word frequency are easy to confuse.",
    built: [
      "A lexical decision experiment in PsychoPy.",
      "The paper reporting the study.",
    ],
    decisions: [],
    statusNote: "Written as coursework {{TODO: course name}}.",
    links: {},
    featured: false,
  },

  // ─── 7. RPI ───────────────────────────────────────────────────────────────
  {
    slug: "rpi-shuttle-tracker-rcos",
    title: "Shuttle Tracker & RCOS",
    group: "community",
    context: "Rensselaer Polytechnic Institute",
    status: "Android lead · RCOS coordinator",
    stack: ["Android", "Open source"],
    summary:
      "Led Android development of Shuttle Tracker, RPI's campus shuttle app, and served as a coordinator of RCOS, the Rensselaer Center for Open Source.",
    problem: "Students waiting for campus shuttles needed to see where the buses actually were.",
    built: [
      "Led the Android app for Shuttle Tracker.",
      "Served as an RCOS coordinator.",
    ],
    decisions: [],
    statusNote: "Student roles at RPI.",
    links: { github: "https://github.com/wtg/Shuttle-Tracker-Android" },
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
