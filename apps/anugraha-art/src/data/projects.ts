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
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1773368744/DSC00099_tgivgy.jpg",
        "width": 9504,
        "height": 6336
      }
    ],
    "featured": true,
    "hero": true,
    "protected": false
  },
  {
    "slug": "highway",
    "title": "Highway",
    "year": "2022",
    "location": "Bridgewater, NJ",
    "tags": [
      "highway",
      "lights"
    ],
    "description": "A long-exposure taken over U.S. Rt. 22 in New Jersey on a foggy day.",
    "gear": "Sigma 16mm f/1.4 DC DN · Sony α6400",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158817/portfolio/highway/eson8ltleighienj6n1o.jpg",
    "images": [
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158817/portfolio/highway/eson8ltleighienj6n1o.jpg",
        "width": 6000,
        "height": 4000
      }
    ],
    "featured": true,
    "hero": false,
    "protected": false
  },
  {
    "slug": "cars",
    "title": "Cars",
    "year": "2021, 2026",
    "location": "Philadelphia, PA & Bridgewater, NJ",
    "tags": [
      "Car"
    ],
    "description": "4th of July long exposure with my first ever car in Philly, as well as long exposures taken in 2026 with my 2023 Audi S5 as well as a friend's 2019 BMW 430i xDrive.",
    "gear": "Sony α6400 · Sony E 18-135mm f/3.5-5.6 · Sony α7CR · Sony FE 16-35mm f/2.8 GM",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158786/portfolio/cars/ifgnrjdnpzhfroms6500.jpg",
    "images": [
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158786/portfolio/cars/ifgnrjdnpzhfroms6500.jpg",
        "width": 6000,
        "height": 4000
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158803/portfolio/cars/dgl47ogefymdon4gf8p8.jpg",
        "width": 9504,
        "height": 6336,
        "exif": {
          "camera": "SONY ILCE-7CR",
          "lens": "FE 20-70mm F4 G",
          "focalLength": "20mm",
          "aperture": "f/22",
          "shutter": "30s",
          "iso": "100",
          "datetime": "2026-03-06"
        }
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158791/portfolio/cars/myqrwn857xo9cs03l4ca.jpg",
        "width": 9504,
        "height": 6336,
        "exif": {
          "camera": "SONY ILCE-7CR",
          "lens": "FE 20-70mm F4 G",
          "focalLength": "20mm",
          "aperture": "f/22",
          "shutter": "30s",
          "iso": "100",
          "datetime": "2026-03-06"
        }
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158815/portfolio/cars/ngx6yopzbnf0qcqxbzdw.jpg",
        "width": 9504,
        "height": 6336,
        "exif": {
          "camera": "SONY ILCE-7CR",
          "lens": "FE 20-70mm F4 G",
          "focalLength": "20mm",
          "aperture": "f/22",
          "shutter": "30s",
          "iso": "100",
          "datetime": "2026-03-06"
        }
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158797/portfolio/cars/qchoxrasp4tklhqvhpan.jpg",
        "width": 9504,
        "height": 6336,
        "exif": {
          "camera": "SONY ILCE-7CR",
          "lens": "FE 20-70mm F4 G",
          "focalLength": "20mm",
          "aperture": "f/22",
          "shutter": "30s",
          "iso": "100",
          "datetime": "2026-03-06"
        }
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158808/portfolio/cars/r7ojf0un9h4bikaopb0t.jpg",
        "width": 9504,
        "height": 6336,
        "exif": {
          "camera": "SONY ILCE-7CR",
          "lens": "FE 20-70mm F4 G",
          "focalLength": "20mm",
          "aperture": "f/22",
          "shutter": "30s",
          "iso": "100",
          "datetime": "2026-03-06"
        }
      }
    ],
    "featured": true,
    "hero": false,
    "protected": false
  },
  {
    "slug": "north-branch-park",
    "title": "North Branch Park",
    "year": "2021",
    "location": "Bridgewater, NJ",
    "tags": [
      "tree",
      "stars",
      "astro"
    ],
    "description": "A long-exposure picture taken at a local park in NJ, consisted of over 800 30-second exposures, totaling to over 2 hours of overall shutter time for the star trails. Stitched together in Photoshop. Also included some glitch-art created with a software known as Dither Boy.",
    "gear": "Sony α6400 · Sigma 16mm f/1.4 DC DN",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158823/portfolio/north-branch-park/ztmabppt88xufpw8glsv.jpg",
    "images": [
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158823/portfolio/north-branch-park/ztmabppt88xufpw8glsv.jpg",
        "width": 6000,
        "height": 4000
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158827/portfolio/north-branch-park/oufvz4ovdi1bqywxcozt.jpg",
        "width": 6000,
        "height": 4000
      }
    ],
    "featured": true,
    "hero": false,
    "protected": false
  },
  {
    "slug": "puerto-rico",
    "title": "Puerto Rico",
    "year": "2019",
    "location": "Puerto Rico, U.S.",
    "tags": [
      "dog",
      "ocean",
      "travel"
    ],
    "description": "Pictures taken on vacation!",
    "gear": "Canon EOS 80D",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158764/portfolio/puerto-rico/kpqswct0jhnjtmya3itk.jpg",
    "images": [
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158764/portfolio/puerto-rico/kpqswct0jhnjtmya3itk.jpg",
        "width": 6000,
        "height": 4000
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158769/portfolio/puerto-rico/b4dtrz0jmtttdz0xjkip.jpg",
        "width": 6000,
        "height": 4000
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158778/portfolio/puerto-rico/gzjt5x15ses9ofephyw5.jpg",
        "width": 6000,
        "height": 4000
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158774/portfolio/puerto-rico/pqif28itxoeyvbmkz4wh.jpg",
        "width": 6000,
        "height": 4000
      },
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158783/portfolio/puerto-rico/uyfv6re2dfwiaexoa8am.png",
        "width": 6000,
        "height": 4000
      }
    ],
    "featured": true,
    "hero": false,
    "protected": false
  },
  {
    "slug": "seagull",
    "title": "Seagull",
    "year": "2019",
    "location": "Vancouver, BC",
    "tags": [
      "bird",
      "canada"
    ],
    "description": "",
    "gear": "Canon EOS 80D",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158759/portfolio/seagull/egcbgb7rcygw5n1tkjl9.jpg",
    "images": [
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158759/portfolio/seagull/egcbgb7rcygw5n1tkjl9.jpg",
        "width": 4898,
        "height": 3265,
        "exif": {
          "camera": "Canon Canon EOS 80D",
          "lens": "EF-S55-250mm f/4-5.6 IS STM",
          "focalLength": "250mm",
          "aperture": "f/6.3",
          "shutter": "1/400s",
          "iso": "100",
          "datetime": "2018-08-31"
        }
      }
    ],
    "featured": true,
    "hero": false,
    "protected": false
  },
  {
    "slug": "bridge",
    "title": "Bridge",
    "year": "2020",
    "location": "Troy, NY",
    "tags": [
      "bridge",
      "light"
    ],
    "description": "Taken above the 15th street bridge on RPI's campus.",
    "gear": "Sony α6400 · Sony E 18-135mm f/3.5-5.6",
    "coverImage": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158831/portfolio/bridge/k0em0uerpeigwktbkd67.jpg",
    "images": [
      {
        "src": "https://res.cloudinary.com/anugrahaportfolio/image/upload/v1774158831/portfolio/bridge/k0em0uerpeigwktbkd67.jpg",
        "width": 6000,
        "height": 4000
      }
    ],
    "featured": false,
    "hero": false,
    "protected": false
  }
] as Project[];

/** Portrait used on the About page. Upload one image to Portfolio/_about/ in Cloudinary. */
export const aboutPhoto: string | null = null;
