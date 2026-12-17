/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  sync-cloudinary.ts
 *
 *  Fetches all photo series from Cloudinary and auto-generates
 *  src/data/projects.ts. Run with:
 *
 *    npm run sync
 *
 *  CLOUDINARY FOLDER STRUCTURE
 *  ────────────────────────────
 *  portfolio/                        ← root folder (CLOUDINARY_FOLDER env var)
 *    night-city/                     ← one subfolder = one photo series
 *      cover.jpg   ← tag this image "cover" in Cloudinary
 *      01.jpg
 *      02.jpg
 *    steel-and-glass/
 *      cover.jpg
 *      ...
 *
 *  METADATA — set on the COVER image via Cloudinary's "Edit" → "Context" UI:
 *  ────────────────────────────────────────────────────────────────────────────
 *  title        → "Night City"
 *  year         → "2024"
 *  location     → "Philadelphia, PA"
 *  description  → "Long description text..."
 *  gear         → "Nikon Z6 II · 35mm f/1.8 S"
 *  tags         → "Night|Street"   (pipe-separated, must match src/data/tags.ts)
 *  featured     → "true"           (shows on homepage grid)
 *  hero         → "true"           (one series only — used as landing page background)
 *  protected    → "true"           (uploaded at reduced resolution; enables watermarked download in lightbox)
 *  caption      → "Caption for this specific image"
 *
 *  METADATA — set on ALL other images (also via Context):
 *  ────────────────────────────────────────────────────────────────────────────
 *  caption      → "Market Street overpass, 1:14 AM"
 *
 *  IMAGE ORDER
 *  ───────────
 *  Images are sorted alphabetically by filename within each folder.
 *  Name files 01_xxx.jpg, 02_xxx.jpg, etc. to control order.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import * as dotenv from "dotenv";
import * as fs from "fs";
import * as path from "path";
import { v2 as cloudinary } from "cloudinary";

// Load .env.local first (local dev), then .env as fallback (CI/Vercel injects
// vars directly so both files will simply be absent there).
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

// ─── Config ──────────────────────────────────────────────────────────────────

const CLOUD_NAME    = process.env.CLOUDINARY_CLOUD_NAME;
const API_KEY       = process.env.CLOUDINARY_API_KEY;
const API_SECRET    = process.env.CLOUDINARY_API_SECRET;
const ROOT_FOLDER   = process.env.CLOUDINARY_FOLDER ?? "portfolio";
// Reserved folder for the About page portrait — not treated as a photo series.
const ABOUT_FOLDER  = `${ROOT_FOLDER}/_about`;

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
  width?:      number;
  height?:     number;
  tags?:       string[];
  context?:    { custom?: Record<string, string> };
  created_at?: string;
}

interface ExifData {
  camera?:      string;
  lens?:        string;
  focalLength?: string;
  aperture?:    string;
  shutter?:     string;
  iso?:         string;
  datetime?:    string;
}

interface ProjectImage {
  src:      string;
  caption?: string;
  width?:   number;
  height?:  number;
  exif?:    ExifData;
}

interface Project {
  slug:        string;
  title:       string;
  year?:       string;
  location?:   string;
  tags:        string[];
  description: string;
  gear?:       string;
  coverImage:  string;
  images:      ProjectImage[];
  featured:    boolean;
  hero:        boolean;
  protected:   boolean;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Cloudinary paginates at 500 — fetch all pages.
 *
 *  Uses `resources_by_asset_folder` (required when the account is in
 *  "Asset Folders" / dynamic-folder mode, where folder names are stored as
 *  metadata and are NOT embedded in the public ID).
 */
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

  // 1. Get all subfolders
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

  if (subfolders.length === 0) {
    console.warn(`⚠️   No subfolders found in "${ROOT_FOLDER}". Nothing to sync.`);
    return;
  }

  const projects: Project[] = [];

  // 2. Process each series folder (skip reserved _about folder)
  for (const folder of subfolders) {
    if (folder.name === "_about") continue;
    process.stdout.write(`  📁  ${folder.path} … `);

    const resources = await getAllResources(folder.path);

    if (resources.length === 0) {
      console.log("(empty, skipping)");
      continue;
    }

    // The cover is the image tagged "cover"; fall back to first image
    const cover   = resources.find((r) => r.tags?.includes("cover")) ?? resources[0];
    const ctx     = cover.context?.custom ?? {};
    const others  = resources
      .filter((r) => r.public_id !== cover.public_id)
      .sort((a, b) => a.public_id.localeCompare(b.public_id));

    /** Extract EXIF context fields from a Cloudinary image context object. */
    function extractExif(c: Record<string, string>): ExifData | undefined {
      const exif: ExifData = {
        ...(c.exif_camera       ? { camera:      c.exif_camera       } : {}),
        ...(c.exif_lens         ? { lens:         c.exif_lens         } : {}),
        ...(c.exif_focal_length ? { focalLength:  c.exif_focal_length } : {}),
        ...(c.exif_aperture     ? { aperture:     c.exif_aperture     } : {}),
        ...(c.exif_shutter      ? { shutter:      c.exif_shutter      } : {}),
        ...(c.exif_iso          ? { iso:          c.exif_iso          } : {}),
        ...(c.exif_datetime     ? { datetime:     c.exif_datetime     } : {}),
      };
      return Object.keys(exif).length > 0 ? exif : undefined;
    }

    // Build the project object from Cloudinary context metadata
    const project: Project = {
      slug:        slugify(folder.name),
      title:       ctx.title       ?? folderNameToTitle(folder.name),
      ...(ctx.year     ? { year:     ctx.year }     : {}),
      ...(ctx.location ? { location: ctx.location } : {}),
      tags:        ctx.tags        ? ctx.tags.split(/[|,]/).map((t) => t.trim()).filter(Boolean) : [],
      description: ctx.description ?? "",
      ...(ctx.gear ? { gear: ctx.gear } : {}),
      coverImage: cover.secure_url,
      images: [
        // Cover is always first in the lightbox
        {
          src: cover.secure_url,
          ...(cover.width  ? { width:  cover.width  } : {}),
          ...(cover.height ? { height: cover.height } : {}),
          ...(ctx.caption  ? { caption: ctx.caption } : {}),
          ...(extractExif(ctx) ? { exif: extractExif(ctx) } : {}),
        },
        ...others.map((r) => {
          const imgCtx = r.context?.custom ?? {};
          return {
            src:    r.secure_url,
            ...(r.width        ? { width:   r.width        } : {}),
            ...(r.height       ? { height:  r.height       } : {}),
            ...(imgCtx.caption ? { caption: imgCtx.caption } : {}),
            ...(extractExif(imgCtx) ? { exif: extractExif(imgCtx) } : {}),
          };
        }),
      ],
      featured:  ctx.featured  === "true",
      hero:      ctx.hero      === "true",
      protected: ctx.protected === "true",
    };

    projects.push(project);
    console.log(`✅  "${project.title}" (${resources.length} image${resources.length !== 1 ? "s" : ""})`);
  }

  // 3. Sort: featured first, then by year descending
  projects.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return parseInt(b.year ?? "0") - parseInt(a.year ?? "0");
  });

  // 4. Fetch the About page portrait from the reserved _about folder
  let aboutPhoto: string | null = null;
  process.stdout.write(`  🖼️   ${ABOUT_FOLDER} (about photo) … `);
  try {
    const aboutResources = await getAllResources(ABOUT_FOLDER);
    if (aboutResources.length > 0) {
      aboutPhoto = aboutResources[0].secure_url;
      console.log(`✅  found`);
    } else {
      console.log("(empty, skipping)");
    }
  } catch {
    console.log("(folder not found, skipping)");
  }

  // 5. Write src/data/projects.ts
  const outputPath = path.resolve(process.cwd(), "src/data/projects.ts");
  fs.writeFileSync(outputPath, generateTypeScript(projects, aboutPhoto));

  console.log(
    `\n✨  Synced ${projects.length} series → src/data/projects.ts\n` +
    `    Run \`npm run build\` (or \`npm run dev\`) to see the changes.\n`
  );
}

// ─── Code generation ─────────────────────────────────────────────────────────

function generateTypeScript(projects: Project[], aboutPhoto: string | null): string {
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
//   Cover image : title | year | location | description | gear | tags (pipe-separated) | featured (true/false) | hero (true/false) | protected (true/false) | caption
//   All images  : caption | exif_camera | exif_lens | exif_focal_length | exif_aperture | exif_shutter | exif_iso | exif_datetime

import type { Tag } from "./tags";

export interface ExifData {
  camera?:      string;
  lens?:        string;
  focalLength?: string;
  aperture?:    string;
  shutter?:     string;
  iso?:         string;
  datetime?:    string;
}

export interface ProjectImage {
  src:      string;
  caption?: string;
  alt?:     string;
  width?:   number;
  height?:  number;
  exif?:    ExifData;
}

export interface Project {
  slug: string;
  title: string;
  year?: string;
  location?: string;
  tags: Tag[];
  description: string;
  gear?: string;
  coverImage: string;
  images: ProjectImage[];
  featured: boolean;
  /** When true, this series' cover is used as the landing page hero background. */
  hero: boolean;
  /** When true, images were resized client-side before upload — master files never reached Cloudinary. */
  protected: boolean;
}

export const projects: Project[] = ${JSON.stringify(projects, null, 2)} as Project[];

/** Portrait used on the About page. Upload one image to ${ABOUT_FOLDER}/ in Cloudinary. */
export const aboutPhoto: string | null = ${JSON.stringify(aboutPhoto)};
`;
}

// ─── Run ─────────────────────────────────────────────────────────────────────

sync().catch((err: unknown) => {
  console.error("\n❌  Sync failed:", err);
  process.exit(1);
});
