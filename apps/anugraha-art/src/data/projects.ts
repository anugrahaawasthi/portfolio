import type { Tag } from "./tags";

export interface ProjectImage {
  src: string;
  caption?: string;
  alt?: string;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  location: string;
  tags: Tag[];
  description: string;
  gear?: string;
  coverImage: string;
  images: ProjectImage[];
  featured: boolean;
  /** Dominant color used for loading shimmer */
  accentColor?: string;
}

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?w=${w}&q=85&auto=format&fit=crop`;

export const projects: Project[] = [
  {
    slug: "night-city",
    title: "Night City",
    year: "2024",
    location: "Philadelphia, PA",
    tags: ["Night", "Street"],
    description:
      "Philly after midnight carries a different weight. The crowds thin, the cold sharpens, and the city reveals itself in fragments of sodium light and shadow. These are the hours the city belongs to itself.",
    gear: "Nikon Z6 II · 35mm f/1.8 S · ISO 3200",
    coverImage: u("photo-1519608487953-e999c86e7455"),
    images: [
      { src: u("photo-1519608487953-e999c86e7455"), caption: "Market Street overpass, 1:14 AM" },
      { src: u("photo-1477959858617-67f85cf4f1df"), caption: "South Philly, blue hour" },
      { src: u("photo-1518012312832-96aea3c91144"), caption: "Rain on Broad Street" },
      { src: u("photo-1480796927426-f609979314bd"), caption: "Kensington boundary lights" },
      { src: u("photo-1542281286-9e0a16bb7366"), caption: "Old City, 2:40 AM" },
    ],
    featured: true,
    accentColor: "#1a1a2e",
  },
  {
    slug: "steel-and-glass",
    title: "Steel & Glass",
    year: "2024",
    location: "Philadelphia & New York, PA/NY",
    tags: ["Architecture", "Abstract"],
    description:
      "Buildings as portraits. An ongoing study of structure, shadow, and scale — how human ambition looks when frozen in concrete and steel.",
    gear: "Nikon Z6 II · 14-30mm f/4 S",
    coverImage: u("photo-1486325212027-8081e485255e"),
    images: [
      { src: u("photo-1486325212027-8081e485255e"), caption: "Center City, Philadelphia" },
      { src: u("photo-1545454675-3479531966f5"), caption: "30th Street Station study" },
      { src: u("photo-1558618666-fcd25c85cd64"), caption: "Penn's Landing, dusk" },
      { src: u("photo-1544550581-5f7ceaf7f992"), caption: "Abstract — SEPTA elevated" },
    ],
    featured: true,
    accentColor: "#0f1923",
  },
  {
    slug: "winter-light",
    title: "Winter Light",
    year: "2024",
    location: "Pennsylvania & New Jersey",
    tags: ["Landscape", "Documentary"],
    description:
      "Winter in the Northeast is not one event. It is hundreds of micro-moments: the hour before the first flurry breaks, the smell of cold air after overnight snow, the blue-grey light that replaces the sun for four months.",
    gear: "Nikon Z6 II · 24-70mm f/2.8 S",
    coverImage: u("photo-1516912481808-3406841bd33c"),
    images: [
      { src: u("photo-1516912481808-3406841bd33c"), caption: "First snow, Rittenhouse Square" },
      { src: u("photo-1501854140801-50d01698950b"), caption: "Valley Forge fog, PA" },
      { src: u("photo-1464822759023-fed622ff2c3b"), caption: "Pine Barrens, NJ, cloudline" },
      { src: u("photo-1506905925346-21bda4d32df4"), caption: "Delaware River valley fog" },
    ],
    featured: true,
    accentColor: "#0a1a2e",
  },
  {
    slug: "machine-hearts",
    title: "Machine Hearts",
    year: "2023",
    location: "Philadelphia & New Jersey",
    tags: ["Cars", "Night"],
    description:
      "Cars photographed at rest or in passing — the way headlights paint wet asphalt, the geometry of an engine bay, the tension between motion and stillness.",
    gear: "Nikon Z6 II · 50mm f/1.2 S",
    coverImage: u("photo-1492144534655-ae79c964c9d7"),
    images: [
      { src: u("photo-1492144534655-ae79c964c9d7"), caption: "After midnight garage, Fishtown" },
      { src: u("photo-1544636331-e26879cd4d9b"), caption: "I-95, 3 AM" },
      { src: u("photo-1503376780353-7e6692767b70"), caption: "Pit lane detail study" },
    ],
    featured: true,
    accentColor: "#1a0a0f",
  },
  {
    slug: "portraits-2024",
    title: "Portraits, 2024",
    year: "2024",
    location: "Philadelphia, PA",
    tags: ["Portrait"],
    description:
      "Low-key portraits made with available light — mostly window light, street light, and the glow of a single bare bulb. I am interested in the interval before the subject settles into performing.",
    gear: "Nikon Z6 II · 85mm f/1.8 S",
    coverImage: u("photo-1531746020798-e6953c6e8e04"),
    images: [
      { src: u("photo-1531746020798-e6953c6e8e04"), caption: "Jordan. Fishtown studio." },
      { src: u("photo-1536924430914-91f9e2041b83"), caption: "Maya. West Philly window light." },
      { src: u("photo-1554151228-14d9def656e4"), caption: "Sam. Evening, Rittenhouse." },
    ],
    featured: true,
    accentColor: "#120a1e",
  },
  {
    slug: "human-current",
    title: "Human Current",
    year: "2023",
    location: "Philadelphia, PA",
    tags: ["Street", "Documentary"],
    description:
      "Hundreds of thousands of people move through SEPTA every day. This is some of what I saw on those platforms — faces, hands, the endless patience of people in transit.",
    gear: "Nikon Z6 II · 28mm f/2.8",
    coverImage: u("photo-1529156069898-49953e39b3ac"),
    images: [
      { src: u("photo-1529156069898-49953e39b3ac"), caption: "Market-Frankford Line, morning rush" },
      { src: u("photo-1477959858617-67f85cf4f1df"), caption: "Jefferson Station concourse" },
      { src: u("photo-1570168007204-dfb528c6958f"), caption: "Broad Street Line, late evening" },
    ],
    featured: true,
    accentColor: "#0a0f1a",
  },
  {
    slug: "geometry",
    title: "Geometry",
    year: "2023",
    location: "Various, Northeast US",
    tags: ["Architecture", "Abstract"],
    description:
      "An ongoing catalogue of shapes. Stairs, grilles, facades, repetition. The camera as a tool for finding the abstract inside the built environment.",
    gear: "Nikon Z6 II · 14-30mm f/4 S",
    coverImage: u("photo-1565618754657-86de4e3e7b48"),
    images: [
      { src: u("photo-1565618754657-86de4e3e7b48"), caption: "Reading Terminal Market ceiling" },
      { src: u("photo-1486325212027-8081e485255e"), caption: "Stairwell, City Hall" },
    ],
    featured: false,
    accentColor: "#1a1a1a",
  },
];
