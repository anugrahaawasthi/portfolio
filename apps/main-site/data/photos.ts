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

export const photos: PhotoProject[] = [
  {
    "slug": "philadelphia-skyline-2025",
    "title": "Philly Skyline 2025",
    "year": "2025",
    "description": "Taken from Spring Garden St bridge, by the Art Museum.",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771813879/DSC02361_uz4o5o.jpg",
    "images": [
      "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771813879/DSC02361_uz4o5o.jpg",
      "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771820638/DSC02355_wvpxiv.jpg",
      "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1771820637/DSC02372_dp1cxc.jpg"
    ],
    "tags": [
      "Night",
      "Street"
    ],
    "featured": true
  }
];

/** Portrait used on the About page. Upload one image to /_about/ in Cloudinary. */
export const aboutPhoto: string | null = null;
