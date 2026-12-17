/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  sync-cloudinary.ts
 *
 *  Fetches featured photo series from Cloudinary and auto-generates
 *  data/photos.ts. Run with:
 *
 *    npm run sync
 *
 *  CLOUDINARY FOLDER STRUCTURE
 *  ────────────────────────────
 *  Portfolio/                        ← root folder (CLOUDINARY_FOLDER env var)
 *    _about/                         ← reserved: portrait for the About page
 *      portrait.jpg
 *    philly-nights/                  ← one subfolder = one photo series
 *      cover.jpg   ← tag this image "cover" in Cloudinary
 *      01.jpg
 *      02.jpg
 *
 *  METADATA — set on the COVER image via Cloudinary's "Edit" → "Context" UI:
 *  ────────────────────────────────────────────────────────────────────────────
 *  title        → "Philly Nights"
 *  year         → "2025"
 *  location     → "Philadelphia, PA"
 *  description  → "Long description text..."
 *  gear         → "Sony α7CR · 35mm f/1.8"
 *  tags         → "Street|Night"   (pipe-separated)
 *  featured     → "true"           (shows on main-site photography teaser)
 *  caption      → "Caption for this specific image"
 *
 *  Only series with featured=true appear on this site's photography section.
 *  All series appear on anugraha.art regardless.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import * as dotenv from "dotenv";
import * as fs from "fs";
import * as path from "path";
import { v2 as cloudinary } from "cloudinary";

// Load .env when running locally; silently skips if the file is absent
// (e.g. in CI where env vars are injected directly by the runner).
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

// ─── Config ──────────────────────────────────────────────────────────────────

const CLOUD_NAME   = process.env.CLOUDINARY_CLOUD_NAME;
const API_KEY      = process.env.CLOUDINARY_API_KEY;
const API_SECRET   = process.env.CLOUDINARY_API_SECRET;
const ROOT_FOLDER  = process.env.CLOUDINARY_FOLDER ?? "Portfolio";
const ABOUT_FOLDER = `${ROOT_FOLDER}/_about`;

if (!CLOUD_NAME || !API_KEY || !API_SECRET) {
  console.error(
    "\n❌  Missing Cloudinary credentials.\n" +
    "    Create a .env file with:\n\n" +
    "    CLOUDINARY_CLOUD_NAME=your_cloud_name\n" +
    "    CLOUDINARY_API_KEY=your_api_key\n" +
    "    CLOUDINARY_API_SECRET=your_api_secret\n"
  );
  process.exit(1);
}

cloudinary.config({ cloud_name: CLOUD_NAME, api_key: API_KEY, api_secret: API_SECRET, secure: true });

// ─── Types ───────────────────────────────────────────────────────────────────

interface CloudinaryResource {
  public_id:   string;
  secure_url:  string;
  tags?:       string[];
  context?:    { custom?: Record<string, string> };
}

interface PhotoProject {
  slug:        string;
  title:       string;
  location?:   string;
  year?:       string;
  description: string;
  coverImage:  string;
  images:      string[];
  tags:        string[];
  featured:    boolean;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function getAllResources(folderPath: string): Promise<CloudinaryResource[]> {
  const all: CloudinaryResource[] = [];
  let next_cursor: string | undefined;

  do {
    const result = await cloudinary.api.resources_by_asset_folder(folderPath, {
      max_results:  500,
      context:      true,
      tags:         true,
      ...(next_cursor ? { next_cursor } : {}),
    });
    all.push(...(result.resources as CloudinaryResource[]));
    next_cursor = result.next_cursor as string | undefined;
  } while (next_cursor);

  return all;
}

/** "night-city" or "Night City 2025" → "night-city-2025" (URL-safe) */
function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** "night-city" or "night city" → "Night City" */
function folderNameToTitle(name: string): string {
  return name
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function sync() {
  console.log(`\n🔄  Syncing from Cloudinary — folder: "${ROOT_FOLDER}"\n`);

  let subfolders: { name: string; path: string }[] = [];
  try {
    const result = await cloudinary.api.sub_folders(ROOT_FOLDER);
    subfolders = result.folders as { name: string; path: string }[];
  } catch {
    console.error(
      `❌  Could not find folder "${ROOT_FOLDER}" in your Cloudinary account.\n` +
      `    Create it and upload your photos, then run \`npm run sync\` again.`
    );
    process.exit(1);
  }

  const photos: PhotoProject[] = [];

  for (const folder of subfolders) {
    // Skip reserved folders
    if (folder.name.startsWith("_")) continue;

    process.stdout.write(`  📁  ${folder.path} … `);

    const resources = await getAllResources(folder.path);

    if (resources.length === 0) {
      console.log("(empty, skipping)");
      continue;
    }

    const cover  = resources.find((r) => r.tags?.includes("cover")) ?? resources[0];
    const ctx    = cover.context?.custom ?? {};
    const others = resources
      .filter((r) => r.public_id !== cover.public_id)
      .sort((a, b) => a.public_id.localeCompare(b.public_id));

    const photo: PhotoProject = {
      slug:        slugify(folder.name),
      title:       ctx.title       ?? folderNameToTitle(folder.name),
      ...(ctx.location ? { location: ctx.location } : {}),
      ...(ctx.year     ? { year:     ctx.year }     : {}),
      description: ctx.description ?? "",
      coverImage:  cover.secure_url,
      images:      [cover.secure_url, ...others.map((r) => r.secure_url)],
      tags:        ctx.tags ? ctx.tags.split("|").map((t) => t.trim()) : [],
      featured:    ctx.featured === "true",
    };

    photos.push(photo);
    console.log(`✅  "${photo.title}" (${resources.length} image${resources.length !== 1 ? "s" : ""})`);
  }

  // Sort: featured first, then by year descending
  photos.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return parseInt(b.year ?? "0") - parseInt(a.year ?? "0");
  });

  // Fetch About page portrait from _about folder
  let aboutPhoto: string | null = null;
  process.stdout.write(`  🖼️   ${ABOUT_FOLDER} (about photo) … `);
  try {
    const aboutResources = await getAllResources(ABOUT_FOLDER);
    if (aboutResources.length > 0) {
      aboutPhoto = aboutResources[0].secure_url;
      console.log("✅  found");
    } else {
      console.log("(empty, skipping)");
    }
  } catch {
    console.log("(folder not found, skipping)");
  }

  const outputPath = path.resolve(process.cwd(), "data/photos.ts");
  fs.writeFileSync(outputPath, generateTypeScript(photos, aboutPhoto));

  console.log(
    `\n✨  Synced ${photos.length} series → data/photos.ts\n` +
    `    Run \`npm run build\` (or \`npm run dev\`) to see the changes.\n`
  );
}

// ─── Code generation ─────────────────────────────────────────────────────────

function generateTypeScript(photos: PhotoProject[], aboutPhoto: string | null): string {
  return `// AUTO-GENERATED — do not edit manually.
// Run \`npm run sync\` to regenerate from Cloudinary.
//
// To update photos or metadata:
//   1. Upload images to Cloudinary under the "${ROOT_FOLDER}/<series-name>/" folder
//   2. Tag one image "cover" and fill in Context fields (title, year, location, etc.)
//   3. Run \`npm run sync\`
//
// About page portrait:
//   Upload one image to "${ABOUT_FOLDER}/" — it is exported as \`aboutPhoto\`.
//
// Context fields reference (set via Cloudinary dashboard → Edit → Context):
//   Cover image : title | year | location | description | tags (pipe-separated) | featured (true/false) | caption
//   All images  : caption

export interface PhotoProject {
  slug: string;
  title: string;
  location?: string;
  year?: string;
  description: string;
  coverImage: string;
  images: string[];
  tags: string[];
  featured: boolean;
}

export const photos: PhotoProject[] = ${JSON.stringify(photos, null, 2)};

/** Portrait used on the About page. Upload one image to ${ABOUT_FOLDER}/ in Cloudinary. */
export const aboutPhoto: string | null = ${JSON.stringify(aboutPhoto)};
`;
}

// ─── Run ─────────────────────────────────────────────────────────────────────

sync().catch((err: unknown) => {
  console.error("\n❌  Sync failed:", err);
  process.exit(1);
});
