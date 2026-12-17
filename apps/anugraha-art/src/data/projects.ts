// AUTO-GENERATED — do not edit manually.
// Run `npm run sync` to regenerate from Cloudinary.
//
// To update photos or metadata:
//   1. Upload images to Cloudinary under the "/<series-name>/" folder
//   2. Tag one image "cover" and fill in Context fields (title, year, location, etc.)
//   3. Run `npm run sync`
//
// About page portrait:
//   Upload one image to "/_about/" — it is exported as `aboutPhoto`.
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

export const projects: Project[] = [
  {
    "slug": "philadelphia-skyline-2025",
    "title": "Philly Skyline 2025",
    "year": "2025",
    "tags": [
      "Night",
      "Street"
    ],
    "description": "Taken from Spring Garden St bridge, by the Art Museum.",
    "gear": "Sony α6400 · Sigma 16mm f/1.4",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771813879/DSC02361_uz4o5o.jpg",
    "images": [
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771813879/DSC02361_uz4o5o.jpg",
        "width": 6000,
        "height": 3376
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771820638/DSC02355_wvpxiv.jpg",
        "width": 6000,
        "height": 3376
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771820637/DSC02372_dp1cxc.jpg",
        "width": 6000,
        "height": 3376
      }
    ],
    "featured": true,
    "hero": true,
    "protected": false
  }
] as Project[];

/** Portrait used on the About page. Upload one image to /_about/ in Cloudinary. */
export const aboutPhoto: string | null = null;
