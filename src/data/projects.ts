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
    summary: 'Desktop app for Mac and Windows: snow falls over your screen and piles up on windows, the Dock and the taskbar.',
    description: 'Snowed brings winter to a Mac or Windows desktop. Soft snow falls over the screen, piles up on window edges, the Dock and the taskbar, and slides off when you drag or shake a window. Hold Shift to roll snowballs and build snowmen; the rest of the time, every click goes through to the window underneath. I designed, built and sell it myself: the native app in Rust, the website, the checkout and the licence server.',
    type: 'product',
    roles: ['Product', 'UI/UX', 'Full-stack', 'DevOps'],
    stack: ['Rust', 'Metal', 'Direct2D', 'Astro', 'TypeScript', 'Paddle'],
    url: 'https://snowed.app/',
    image: {
      src: SnowedImage,
      alt: "Snowed app promo showing its blue snowflake icon and name beside a Mac desktop with a snowy cabin wallpaper, where snow piles on a TextEdit window reading 'Let it snow.', a Calculator window, and the Dock.",
    },
    year: 2026,
    status: 'live',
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
