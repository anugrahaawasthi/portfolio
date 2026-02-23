// AUTO-GENERATED — do not edit manually.
// Run `npm run sync` to regenerate from Cloudinary.
// See README.md for full instructions.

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
    slug: 'winter-light-pa',
    title: 'Winter Light',
    location: 'Pennsylvania & New Jersey',
    year: '2024',
    description:
      'Three days chasing the light as it moved through valleys, frozen fields, and fog-wrapped ridgelines. Shot on the Nikon Z6 II with the 24-70mm f/2.8 S.',
    coverImage:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1400&q=85',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=85',
      'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?w=1400&q=85',
    ],
    tags: ['Landscape', 'Winter', 'Fog'],
    featured: true,
  },
  {
    slug: 'portraits-2024',
    title: 'Portraits, 2024',
    location: 'Philadelphia, PA',
    year: '2024',
    description:
      'Portraits made with available light — window light, street light, and the glow of a single bare bulb. I am interested in the interval before the subject settles into performing.',
    coverImage:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1400&q=85&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1400&q=85',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=1400&q=85',
      'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=1400&q=85',
    ],
    tags: ['Portrait', 'Low-key', 'Documentary'],
    featured: true,
  },
  {
    slug: 'philly-streets',
    title: 'Philly Streets',
    location: 'Philadelphia, PA',
    year: '2023',
    description:
      'Street photography across Philadelphia\'s neighbourhoods — from the quiet pre-dawn Reading Terminal to the evening chaos of the Market-Frankford Line commute.',
    coverImage:
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1400&q=85&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1400&q=85',
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1400&q=85',
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400&q=85',
    ],
    tags: ['Street', 'Urban', 'Documentary'],
    featured: true,
  },
  {
    slug: 'architecture-studies',
    title: 'Architecture Studies',
    location: 'Various, Northeast US',
    year: '2023',
    description:
      'An ongoing study of form, shadow, and human scale in architectural spaces. Buildings as portraits.',
    coverImage:
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=85&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=85',
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1400&q=85',
      'https://images.unsplash.com/photo-1565618754657-86de4e3e7b48?w=1400&q=85',
    ],
    tags: ['Architecture', 'Abstract', 'Geometry'],
    featured: false,
  },
];

/** Portrait used on the About page. Upload one image to Portfolio/_about/ in Cloudinary. */
export const aboutPhoto: string | null = null;
