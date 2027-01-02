import type { ImageMetadata } from 'astro';
import MriyDiyImage from '../assets/images/projects/mriydiy.webp';
import OsvitaNovaImage from '../assets/images/projects/osvitanova.webp';
import SchoolNavigatorImage from '../assets/images/projects/school-navigator.webp';
import SnowedImage from '../assets/images/projects/snowed.webp';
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
  /** What it is, then what Ivan did. Up to 120 characters, 170 for a product. */
  summary: string;
  /** `product`: Ivan's own. `client` and `team`: work for someone else. */
  type: 'product' | 'client' | 'team';
  roles: Role[];
  /** Up to six, the most telling first. */
  stack: string[];
  url?: string;
  /** 16:10 for a product, 4:3 for everything else. */
  image?: { src: ImageMetadata; alt: string };
  year?: number;
  /** Still working on it: the card says "Since 2022" instead of "2022". */
  ongoing?: boolean;
  /** Shown on the card only when it isn't `live`. */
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
    summary: 'Snow falls over your Mac or Windows desktop and piles up on windows, the Dock and the taskbar. I built the app, the site, the checkout and the licence server.',
    type: 'product',
    roles: ['Product', 'UI/UX', 'Full-stack', 'DevOps'],
    stack: ['Rust', 'Metal', 'Direct2D', 'Astro', 'TypeScript', 'Paddle'],
    url: 'https://snowed.app/',
    image: {
      src: SnowedImage,
      alt: "Mac desktop with a snowy cabin wallpaper. Snow lies on top of a text window that reads 'Let it snow.', on a calculator and along the Dock.",
    },
    year: 2026,
    status: 'live',
  },
  {
    slug: 'school-navigator',
    title: 'School Navigator',
    summary: 'Catalogue of schools, kindergartens, camps, courses and events for families. I wrote most of the code.',
    type: 'client',
    roles: ['Full-stack', 'DevOps'],
    stack: ['Ruby on Rails', 'PostgreSQL', 'Elasticsearch', 'Hotwire', 'Tailwind CSS', 'Docker'],
    url: 'https://schoolnavigator.com.ua/',
    image: {
      src: SchoolNavigatorImage,
      alt: 'School Navigator search page in Ukrainian: a search field, a map with pins, filters by type and a list of schools and kindergartens.',
    },
    year: 2022,
    ongoing: true,
    status: 'live',
  },
  {
    slug: 'mriydiy',
    title: 'MriyDiy',
    summary: 'Bilingual site of an education charity and the admin panel it runs on. I did the design, code and deployment.',
    type: 'client',
    roles: ['UI/UX', 'Full-stack', 'DevOps'],
    stack: ['Ruby on Rails', 'PostgreSQL', 'Hotwire', 'Python', 'Docker'],
    url: 'https://mriydiyfoundation.com/en',
    image: {
      src: MriyDiyImage,
      alt: 'MriyDiy site section titled Eight regions of Ukraine, with a list of regions next to a map that highlights them.',
    },
    year: 2026,
    status: 'live',
  },
  {
    slug: 'osvitanova',
    title: 'OsvitaNova',
    summary: 'Education news portal with a catalogue, events and vacancies. I work on it full-stack as part of a team.',
    type: 'team',
    roles: ['Full-stack'],
    stack: ['Ruby on Rails', 'PostgreSQL', 'Elasticsearch', 'Hotwire', 'Tailwind CSS'],
    url: 'https://osvitanova.com.ua/',
    image: {
      src: OsvitaNovaImage,
      alt: 'OsvitaNova catalogue in Ukrainian: a search field, filters by age group and country, and a list of education centres with ratings.',
    },
    year: 2024,
    ongoing: true,
    status: 'live',
  },
];

export function visibleProjects(): Project[] {
  const showHidden = import.meta.env.PUBLIC_SHOW_HIDDEN === '1';

  return PROJECTS.filter(p => showHidden || !p.hidden);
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
  if (!p.url || p.type !== 'product') return p.url;

  return productLink({ id: p.slug, url: p.url }, placement);
}
