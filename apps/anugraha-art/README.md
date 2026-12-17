# anugraha.art — Photography Portfolio

Photography portfolio for Anugraha Awasthi. Dark cyberpunk aesthetic, built with Next.js 16, Tailwind CSS v4, and Framer Motion. All photo content is managed through Cloudinary — no hardcoding required.

---

## Running locally

```bash
npm install
npm run dev       # starts on http://localhost:3000
```

Copy `.env.example` to `.env` and fill in credentials before running the sync command.

---

## Cloudinary workflow

All photo content lives in Cloudinary. The site never needs to be touched when you add new work — upload photos, fill in metadata in the Cloudinary dashboard, run one command, done.

### Folder structure

```
Portfolio/                        ← root folder (CLOUDINARY_FOLDER in .env)
  _about/                         ← reserved: first image here becomes the About page portrait
    portrait.jpg
  philly-nights/                  ← one subfolder = one photo series (slug = folder name)
    cover.jpg                     ← tag this image "cover" in Cloudinary
    01_market-st.jpg
    02_schuylkill.jpg
  another-series/
    cover.jpg
    ...
```

Folders whose names begin with `_` are reserved and never treated as photo series.

Image order within a series is alphabetical by filename. Prefix files with `01_`, `02_`, etc. to control sequence.

### Adding a new series

1. Create a subfolder under `Portfolio/` in Cloudinary.
2. Upload photos.
3. Tag one photo **"cover"** (Cloudinary dashboard → select image → Tags).
4. Fill in context metadata on the cover image (see table below).
5. Optionally add a `caption` context field to any other image.
6. Run `npm run sync`.

### Regenerating site data

```bash
npm run sync
```

Rewrites `src/data/projects.ts`. Commit the result or let the GitHub Action do it automatically.

---

## Cloudinary context fields

Set these via **Cloudinary dashboard → select image → Edit → Context (Custom metadata)**.

### Cover image fields

| Key | Example value | Effect |
|---|---|---|
| `title` | `Philly Nights` | Series title shown everywhere. Defaults to folder name if omitted. |
| `year` | `2025` | Displayed in project metadata. Omitted if not set. |
| `location` | `Philadelphia, PA` | Displayed in project metadata. Omitted if not set. |
| `description` | `A night walk through Center City.` | Story paragraph on the project detail page. |
| `gear` | `Sony α7CR · 35mm f/1.8` | Shown in the gear/metadata sidebar. Omit to hide. |
| `tags` | `Night\|Street` | Pipe-separated. Must match values in `src/data/tags.ts`. Used for filtering on `/work`. |
| `featured` | `true` | Set to `true` to include this series in the homepage featured grid. |
| `hero` | `true` | Set to `true` on **one series only** — its cover becomes the landing page hero background. Falls back to the first featured series if none is set. |
| `protected` | `true` | Set to `true` if this series was uploaded at reduced resolution via the admin uploader's Protected toggle. Enables the watermarked JPEG download button in the lightbox. Do not set manually — the uploader sets this automatically. |
| `caption` | `Market St overpass, 1:14 AM` | Caption for the cover image in the lightbox. |

### All other images

| Key | Example value | Effect |
|---|---|---|
| `caption` | `Schuylkill River at dusk` | Caption shown in the lightbox for that image. |

### About page portrait

Upload one image to `Portfolio/_about/` in Cloudinary. The first image in that folder is exported as `aboutPhoto` and rendered on the About page. No context fields required.

---

## Environment variables

Copy `.env.example` → `.env` and fill in:

| Variable | Where to find it |
|---|---|
| `CLOUDINARY_CLOUD_NAME` | Cloudinary → Settings → Account |
| `CLOUDINARY_API_KEY` | Cloudinary → Settings → API Keys |
| `CLOUDINARY_API_SECRET` | Cloudinary → Settings → API Keys |
| `CLOUDINARY_FOLDER` | Root folder name in Cloudinary (default: `Portfolio`) |
| `NEXT_PUBLIC_MAIN_SITE_URL` | URL of your engineering site (shown in the header as "Engineering →") |

These credentials are **only used by the sync script** (`npm run sync`), which runs at build time — never in the browser.

---

## GitHub Actions automation

A workflow at `.github/workflows/sync-photos-anugraha-art.yml` (in the monorepo root) automates syncing:

- **Manual trigger:** GitHub → Actions → "Sync Cloudinary photos (anugraha-art)" → Run workflow.
- **Scheduled:** Runs daily at 6 AM UTC as a backstop.

Add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` as repository secrets (Settings → Secrets and variables → Actions). The action commits updated `src/data/projects.ts` and triggers a Vercel redeploy automatically.

---

## Editing site text

Everything that isn't photo data — name, bio, social links, nav copy, gear list, prints page text — lives in one file:

```
src/config/site.ts
```

Edit that file to update any text on the site without touching page components.

---

## Project structure

```
src/
  app/            Next.js App Router pages
    page.tsx          Homepage (hero, featured grid, marquee)
    work/             All series grid + [slug] detail pages
    about/            Bio, gear, portrait
    prints/           Coming soon page
    contact/          Contact options
  components/     Reusable UI components
  config/
    site.ts       ← all static text, socials, nav links — edit here
  data/
    projects.ts   ← AUTO-GENERATED, do not edit manually
    tags.ts       ← tag definitions for the /work filter — edit here
  lib/
    motion.ts     animation constants (easing, durations, variants)
    utils.ts      cn() helper
scripts/
  sync-cloudinary.ts   fetches Cloudinary data → writes src/data/projects.ts
```

The sync workflow lives in the monorepo root: `.github/workflows/sync-photos-anugraha-art.yml`.

---

## Deployment

Deploy to Vercel. Add all environment variables from `.env.example` to your Vercel project settings. Vercel will redeploy automatically whenever the GitHub Action commits updated data.

---

## Making it your own

If you've cloned this repo and want to swap in your own identity:

1. **`src/config/site.ts`** — copy from `src/config/site.example.ts`, fill in your name, location, socials, bio, gear, and domain. Every personal string on the site (hero, about page, contact, footer) flows from this file.

2. **`.env`** — copy from `.env.example`, fill in:
   - Cloudinary credentials (`CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET`) — used by the sync script, the GitHub Actions failsafe, and the admin uploader. One key pair covers everything.
   - Google OAuth credentials (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `AUTH_SECRET`) — for the admin panel.
   - `ADMIN_EMAIL` — your Google account email. Only this address can sign in to `/admin`.
   - `VERCEL_DEPLOY_HOOK_URL` — triggers a rebuild when you click "Run Sync" in the admin panel (Vercel → Settings → Git → Deploy Hooks).
   - `MAIN_SITE_VERCEL_DEPLOY_HOOK_URL` *(optional)* — triggers a rebuild of your engineering site too. Leave blank if you don't have one.

3. **Cloudinary** — create a root folder (default: `Portfolio`), upload photos with the folder structure above, tag cover images, fill in context fields.

4. **`src/data/tags.ts`** — edit to match your own tagging taxonomy. Tags must match what you set in Cloudinary context fields.

5. **GitHub Actions failsafe** *(optional)* — add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` as GitHub repository secrets. The workflow runs daily at 6 AM UTC (or on demand from the Actions tab) as a backstop.

6. **Deploy** — connect to a Vercel project, add all env vars from `.env.example`. The build command (`npm run build`) automatically runs the Cloudinary sync before building Next.js.

7. **Admin panel** — sign in with your Google account (`ADMIN_EMAIL`) to access `/admin`. From there you can upload photos, fill in metadata, and trigger a site rebuild — all without touching the codebase.
