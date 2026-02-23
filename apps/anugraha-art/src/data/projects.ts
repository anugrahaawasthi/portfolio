// AUTO-GENERATED — do not edit manually.
// Run `npm run sync` to regenerate from Cloudinary.
//
// To update photos or metadata:
//   1. Upload images to Cloudinary under the "Portfolio/<series-name>/" folder
//   2. Tag one image "cover" and fill in Context fields (title, year, location, etc.)
//   3. Run `npm run sync`
//
// Context fields reference (set via Cloudinary dashboard → Edit → Context):
//   Cover image : title | year | location | description | gear | tags (pipe-separated) | featured (true/false) | caption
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
    "slug": "Philly",
    "title": "Philly",
    "tags": [],
    "description": "",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771813879/DSC02361_uz4o5o.jpg",
    "images": [
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771813879/DSC02361_uz4o5o.jpg",
        "caption": "Skyline"
      }
    ],
    "featured": false,
    "hero": false
  }
] as Project[];

/** Portrait used on the About page. Upload one image to Portfolio/_about/ in Cloudinary. */
export const aboutPhoto: string | null = null;
