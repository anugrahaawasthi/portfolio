export interface Project {
  slug: string;
  title: string;
  year: string;
  tags: string[];
  category: string;
  description: string;
  longDescription?: string;
  links: {
    live?: string;
    github?: string;
  };
  featured: boolean;
  coverImage: string;
  images?: string[];
}

export const projects: Project[] = [
  {
    slug: 'forma',
    title: 'Forma',
    year: '2024',
    tags: ['TypeScript', 'React', 'Design Systems'],
    category: 'Engineering',
    description:
      'An open-source design system and component library built for scale — a unified visual language across products.',
    longDescription: `Forma is a design system built from the ground up to solve consistency problems across distributed engineering teams. The system includes over 80 components, a token-based theming engine, and comprehensive documentation.

The project was built with TypeScript and React, with a focus on accessibility (WCAG 2.1 AA) and performance. Every component ships with Storybook stories, unit tests, and detailed usage guidelines. The token system allows teams to theme entire products by swapping a single configuration file.`,
    links: {
      live: 'https://example.com/forma',
      github: 'https://github.com/example/forma',
    },
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400&q=85&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400&q=85',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85',
    ],
  },
  {
    slug: 'lumina',
    title: 'Lumina',
    year: '2024',
    tags: ['Next.js', 'WebGL', 'Image Processing'],
    category: 'Engineering',
    description:
      'A browser-based photo editing application powered by WebGL shaders. Edit, grade, and export without leaving the browser.',
    longDescription: `Lumina brings professional photo editing to the browser. Powered by WebGL shaders, the app handles RAW file decoding, color grading, and non-destructive adjustments entirely on the client side — no uploads, no waiting.

Performance was the central challenge. Processing 50MP images in a browser requires careful GPU memory management and progressive rendering strategies. The final app supports real-time previews with sub-16ms latency on modern hardware.`,
    links: {
      live: 'https://lumina.example.com',
      github: 'https://github.com/example/lumina',
    },
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85',
    ],
  },
  {
    slug: 'drift',
    title: 'Drift',
    year: '2023',
    tags: ['WebSockets', 'CRDTs', 'Node.js'],
    category: 'Engineering',
    description:
      'Real-time collaborative whiteboarding built on CRDTs. Multiple users, zero conflicts, sub-100ms latency.',
    longDescription: `Drift is a real-time collaborative whiteboard that uses Conflict-free Replicated Data Types (CRDTs) to enable seamless multi-user editing without locking or server-side resolution.

The key insight was modeling canvas operations as a CRDT lattice, which means any two clients can merge their states independently and arrive at the same result. This eliminates the need for operational transformation and makes the system dramatically simpler to reason about.`,
    links: {
      github: 'https://github.com/example/drift',
    },
    featured: false,
    coverImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85',
    ],
  },
  {
    slug: 'atlas',
    title: 'Atlas',
    year: '2023',
    tags: ['D3.js', 'MapLibre', 'PostgreSQL'],
    category: 'Engineering',
    description:
      'A geospatial data visualization platform. Ingest large datasets, explore them on an interactive map, filter and aggregate in real time.',
    longDescription: `Atlas started as an internal tool for exploring large geospatial datasets without expensive BI licenses. It's built on MapLibre for the map renderer, D3.js for statistical charts, and a PostGIS backend for spatial queries.

The platform can handle datasets with millions of points via server-side clustering and progressive loading. A custom query builder lets non-technical users create complex spatial filters through a visual interface.`,
    links: {
      live: 'https://atlas.example.com',
    },
    featured: false,
    coverImage:
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1400&q=85&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1400&q=85',
    ],
  },
];

