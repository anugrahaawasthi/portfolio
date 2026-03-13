// AUTO-GENERATED — do not edit manually.
// Run `npm run sync` to regenerate from Cloudinary.
//
// To update photos or metadata:
//   1. Upload images to Cloudinary under the "Portfolio/<series-name>/" folder
//   2. Tag one image "cover" and fill in Context fields (title, year, location, etc.)
//   3. Run `npm run sync`
//
// About page portrait:
//   Upload one image to "Portfolio/_about/" — it is exported as `aboutPhoto`.
//
// Context fields reference (set via Cloudinary dashboard → Edit → Context):
//   Cover image : title | year | location | description | gear | tags (pipe-separated) | featured (true/false) | hero (true/false) | caption
//   All images  : caption

import type { Tag } from "./tags";

export interface ProjectImage {
  src: string;
  caption?: string;
  alt?: string;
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
}

export const projects: Project[] = [
  {
    "slug": "philadelphia-skyline-2026",
    "title": "Philadelphia Skyline 2026",
    "year": "2026",
    "tags": [
      "Night",
      "Street"
    ],
    "description": "Taken from Spring Garden St bridge, by the Art Museum.",
    "gear": "Sony α7CR · Sony FE G Master 16-35mm f/2.8 Lens",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1773368744/DSC00099_tgivgy.jpg",
    "images": [
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1773368744/DSC00099_tgivgy.jpg"
      }
    ],
    "featured": true,
    "hero": true
  }
] as Project[];

/** Portrait used on the About page. Upload one image to Portfolio/_about/ in Cloudinary. */
export const aboutPhoto: string | null = null;
