# Better Portfolio — Monorepo

Two separate Next.js apps sharing one repo.

| App | Domain | Description |
|---|---|---|
| `apps/main-site` | anugrahaawasthi.com | Software engineering portfolio (light, editorial) |
| `apps/anugraha-art` | anugraha.art | Photography portfolio (dark, cyberpunk) |

---

## Quick Start

### Run both apps simultaneously (two terminals)

```bash
# Terminal 1 — main site on :3000
npm run dev:main

# Terminal 2 — photography site on :3001
npm run dev:art
```

### Or run individually

```bash
cd apps/main-site && npm run dev
cd apps/anugraha-art && npm run dev
```

---

## Build

```bash
npm run build:main   # build main-site
npm run build:art    # build anugraha-art
npm run build        # build both
```

---

## Structure

```
Better Portfolio/
├── apps/
│   ├── main-site/            # Engineering portfolio
│   │   ├── app/              # Next.js App Router pages
│   │   ├── components/       # SiteHeader, Footer, ProjectCard, PhotoCard …
│   │   ├── data/             # projects.ts, photos.ts
│   │   └── lib/utils.ts
│   │
│   └── anugraha-art/         # Photography portfolio
│       ├── src/
│       │   ├── app/          # Next.js App Router pages
│       │   │   ├── page.tsx          # Home — hero + featured grid
│       │   │   ├── work/             # All projects + [slug] detail
│       │   │   ├── prints/           # Coming soon
│       │   │   ├── about/
│       │   │   └── contact/
│       │   ├── components/   # SiteHeader, ProjectCard, Lightbox, ImageGrid …
│       │   ├── data/         # projects.ts, tags.ts
│       │   └── lib/          # utils.ts, motion.ts, constants.ts
│       └── public/photos/    # Place real photos here (replace Unsplash URLs)
│
├── package.json              # Root scripts
└── README.md
```

---

## Customising

### Main site (`apps/main-site`)
- **Content:** Edit `data/projects.ts` and `data/photos.ts`
- **About text:** `app/about/page.tsx`
- **Socials:** `components/Footer.tsx`

### Photography site (`apps/anugraha-art`)
- **Projects:** Edit `src/data/projects.ts` — swap placeholder Unsplash images for real ones
- **Tags:** Edit `src/data/tags.ts`
- **Main site URL:** Change `MAIN_SITE_URL` in `src/lib/constants.ts`
- **Bio:** `src/app/about/page.tsx`
- **Accent color:** Change `--accent` in `src/app/globals.css`

### Adding real photos
Place images in `apps/anugraha-art/public/photos/<series-slug>/` and update `src` paths in `data/projects.ts` to `/photos/<series-slug>/filename.jpg`.

---

## Tech Stack

Both apps use:
- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **Framer Motion**
- **next/image**
- **Lucide React**

`anugraha-art` additionally uses custom motion constants (`src/lib/motion.ts`) for consistent animation timing across all components.

---

## Deployment

Deploy each app to Vercel as separate projects:
1. Create a Vercel project, point root to `apps/main-site`
2. Create another Vercel project, point root to `apps/anugraha-art`

Set `NEXT_PUBLIC_MAIN_SITE_URL` env var in the anugraha-art Vercel project to your main site domain.

