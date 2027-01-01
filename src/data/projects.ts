import type { ImageMetadata } from 'astro';
import SnowedImage from '../assets/images/products/snowed.png';
import { productLink } from './products';

/** What Ivan was responsible for. Add a role here and the filter picks it up. */
export const ROLES = ['UI/UX', 'Frontend', 'Backend', 'Full-stack', 'DevOps', 'Product'] as const;
export type Role = (typeof ROLES)[number];

export const STATUSES = {
  live: 'Live',
  beta: 'Beta',
  'in-development': 'In development',
  archived: 'Archived',
} as const;
export type Status = keyof typeof STATUSES;

export interface Project {
  /** Unique, kebab-case. Used as the card's anchor and as utm_campaign. */
  slug: string;
  title: string;
  /** One sentence, up to 140 characters. */
  summary: string;
  /** Two to four sentences: problem, solution, contribution. */
  description: string;
  /** `product`: Ivan's own. `project`: client or team work. */
  type: 'project' | 'product';
  roles: Role[];
  stack: string[];
  url?: string;
  image?: { src: ImageMetadata; alt: string };
  year?: number;
  status?: Status;
  /**
   * Not shown on the site yet.
   * Preview with PUBLIC_SHOW_HIDDEN=1 at build time.
   */
  hidden?: boolean;
}

/** Cards render in this order within their section. */
export const PROJECTS: Project[] = [
  {
    slug: 'snowed',
    title: 'Snowed',
    summary: 'Soft snow that falls over your desktop and piles up on your windows.',
    description: 'A desktop app for macOS and Windows. Snow settles on windows, the Dock, and the taskbar. Shake it off, roll snowballs, and build snowmen.',
    type: 'product',
    roles: ['Product', 'UI/UX', 'Full-stack'],
    stack: ['Rust', 'TypeScript'],
    url: 'https://snowed.app/',
    image: { src: SnowedImage, alt: 'Snow piled up on app windows and the Dock of a Mac desktop' },
    status: 'live',
  },

  // Placeholders for checking the layout. Replace them with real projects.
  {
    slug: 'placeholder-full',
    title: 'Placeholder: every text field',
    summary: 'Placeholder summary. One sentence on what the project is and who uses it, up to 140 characters long.',
    description: 'Placeholder description. The first sentence names the problem. The second explains the solution. The third says what Ivan did on the project.',
    type: 'project',
    roles: ['Backend', 'DevOps'],
    stack: ['Ruby on Rails', 'PostgreSQL', 'Redis', 'Docker'],
    url: 'https://example.com/',
    year: 2025,
    status: 'live',
    hidden: true,
  },
  {
    slug: 'placeholder-minimal',
    title: 'Placeholder: required fields only',
    summary: 'Placeholder summary for a project with no link, image, year, or status.',
    description: 'Placeholder description. The card keeps its shape when optional fields are missing.',
    type: 'project',
    roles: ['Frontend', 'UI/UX'],
    stack: ['React', 'TypeScript'],
    hidden: true,
  },
];

export function visibleProjects(type: Project['type']): Project[] {
  const showHidden = import.meta.env.PUBLIC_SHOW_HIDDEN === '1';

  return PROJECTS.filter(p => p.type === type && (showHidden || !p.hidden));
}

/** Roles used by at least one of `projects`, in ROLES order. */
export function usedRoles(projects: Project[]): Role[] {
  return ROLES.filter(role => projects.some(p => p.roles.includes(role)));
}

/** URL-safe role id: 'UI/UX' becomes 'ui-ux'. */
export function roleSlug(role: Role): string {
  return role.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

/** Own products get UTM tags; client sites get a clean link. */
export function projectLink(p: Project, placement: string): string | undefined {
  if (!p.url || p.type === 'project') return p.url;

  return productLink({ id: p.slug, url: p.url }, placement);
}
