# Better Portfolio — CLAUDE.md

## Project Overview

Monorepo containing two portfolio websites for Anugraha Awasthi:

- **`apps/main-site`** — Software engineering portfolio (anugrahaawasthi.com)
- **`apps/anugraha-art`** — Photography portfolio (anugraha.art)

## Tech Stack

Both apps share the same stack:

- **Framework:** Next.js (App Router), React 19, TypeScript 5
- **Styling:** Tailwind CSS 4
- **Animation:** Framer Motion
- **Images:** Cloudinary (custom image loader in `next.config.ts`)
- **Package manager:** npm (individual `package-lock.json` per app, no workspaces)

`anugraha-art` additionally uses:
- `next-auth` for admin authentication (Google OAuth)
- `exifr` for EXIF metadata extraction

## Dev Commands

Run from repo root:

```bash
npm run dev:main    # Start main-site dev server
npm run dev:art     # Start anugraha-art dev server
npm run build       # Build both apps
npm run build:main  # Build main-site only
npm run build:art   # Build anugraha-art only
```

Run from within an app directory:

```bash
npm run dev         # Start dev server
npm run build       # Sync Cloudinary data then build
npm run sync        # Sync Cloudinary data only (tsx scripts/sync-cloudinary.ts)
npm run lint        # ESLint
```

## Path Aliases

- `apps/main-site`: `@/*` → `./` (project root)
- `apps/anugraha-art`: `@/*` → `./src/*`

## Key Architectural Decisions

- **Cloudinary-driven photos:** Each app's sync script fetches photo metadata from Cloudinary and writes it to a local data file before each build: `apps/main-site/data/photos.ts` and `apps/anugraha-art/src/data/projects.ts`. Don't hand-edit those two. `apps/main-site/data/projects.ts` (the engineering projects) is the exception: it is hand-edited, and the sync never touches it.
- **Custom Cloudinary image loader:** Both apps use a custom loader defined in `next.config.ts` instead of the default Next.js image optimization.
- **Deployment:** Vercel, two projects that both deploy from this repo's `main`, with root directories `apps/main-site` (anugrahaawasthi.com) and `apps/anugraha-art` (anugraha.art). Pushing to `main` deploys both sites, so work on a branch. Two root workflows, `.github/workflows/sync-photos-main-site.yml` and `sync-photos-anugraha-art.yml`, re-sync each app's photo data daily (or on demand) and commit it to `main`.

## Key File Locations

```
apps/main-site/
  app/                    # Next.js App Router pages
  components/             # Shared UI components
  data/projects.ts        # Engineering projects, hand-edited (not synced)
  data/photos.ts          # Auto-generated from Cloudinary sync
  scripts/sync-cloudinary.ts
  config/                 # Site config

apps/anugraha-art/
  src/app/                # Next.js App Router pages
  src/app/admin/          # Admin panel (protected by next-auth)
  src/app/api/            # API routes
  src/components/         # Shared UI components
  src/data/projects.ts    # Auto-generated from Cloudinary sync
  src/config/site.ts      # Site config (copy from site.example.ts)
  src/auth.ts             # next-auth config
  scripts/sync-cloudinary.ts
```

## Environment Variables

Both apps require `.env.local`. See `.env.example` in each app directory for required variables. Key vars include Cloudinary credentials and (for `anugraha-art`) `AUTH_SECRET` and Google OAuth credentials.
