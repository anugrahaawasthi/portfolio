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
| `year` | `2025` | Displayed in project metadata. Defaults to current year. |
| `location` | `Philadelphia, PA` | Displayed in project metadata. Defaults to `Philadelphia, PA`. |
| `description` | `A night walk through Center City.` | Story paragraph on the project detail page. |
| `gear` | `Sony α7CR · 35mm f/1.8` | Shown in the gear/metadata sidebar. Omit to hide. |
| `tags` | `Night\|Street` | Pipe-separated. Must match values in `src/data/tags.ts`. Used for filtering on `/work`. |
| `featured` | `true` | Set to `true` to include this series in the homepage featured grid. |
| `hero` | `true` | Set to `true` on **one series only** — its cover becomes the landing page hero background. Falls back to the first featured series if none is set. |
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

A workflow at `.github/workflows/sync-cloudinary.yml` automates syncing:

- **Manual trigger:** GitHub → Actions → "Sync Cloudinary Photos" → Run workflow.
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
.github/
  workflows/
    sync-cloudinary.yml
```

---

## Deployment

Deploy to Vercel. Add all environment variables from `.env.example` to your Vercel project settings. Vercel will redeploy automatically whenever the GitHub Action commits updated data.
