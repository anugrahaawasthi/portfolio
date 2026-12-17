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

// ⚠️  PLACEHOLDER DATA — replace with real projects before going live.
export const projects: Project[] = [
  {
    slug: 'placeholder-project-1',
    title: '[ Placeholder Project ]',
    year: '2025',
    tags: ['Coming Soon'],
    category: 'Engineering',
    description: 'This is a placeholder. Real project details coming soon.',
    longDescription: 'This is a placeholder. Real project details coming soon.',
    links: {},
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400&q=85&auto=format&fit=crop',
  },
  {
    slug: 'placeholder-project-2',
    title: '[ Placeholder Project ]',
    year: '2025',
    tags: ['Coming Soon'],
    category: 'Engineering',
    description: 'This is a placeholder. Real project details coming soon.',
    longDescription: 'This is a placeholder. Real project details coming soon.',
    links: {},
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85&auto=format&fit=crop',
  },
  {
    slug: 'placeholder-project-3',
    title: '[ Placeholder Project ]',
    year: '2025',
    tags: ['Coming Soon'],
    category: 'Engineering',
    description: 'This is a placeholder. Real project details coming soon.',
    longDescription: 'This is a placeholder. Real project details coming soon.',
    links: {},
    featured: false,
    coverImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85&auto=format&fit=crop',
  },
];

