import type { NavItem, SocialLink } from '@/types';

/** Personal branding — single source of truth. */
export const BRAND = {
  name: 'SK',
  fullName: 'Syed Hamza Kamal',
  shortName: 'Hamza',
  tagline: 'Full Stack Developer & Project Coordinator',
  company: 'DevIgniteStudio',
  role: 'Project Coordinator & Freelancer',
} as const;

/** Navigation items — shared between desktop navbar and mobile drawer. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/#services' },
  { label: 'About me', path: '/#about' },
  { label: 'Portfolio', path: '/products' },
  { label: 'Contact me', path: '/contact' },
];

/** Social links rendered in the hero and footer. */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Hamza200618',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/me?trk=p_mwlite_feed-secondary_nav',
    icon: 'linkedin',
  },
  {
    label: 'Email',
    href: 'mailto:syedhamzakamal48@gmail.com',
    icon: 'email',
  },
];

/** Site-wide SEO defaults. */
export const SEO_DEFAULTS = {
  title: 'Syed Hamza Kamal',
  titleTemplate: '%s | Syed Hamza Kamal — Full Stack Developer',
  description:
    'Full Stack Developer with 2+ years of experience, Project Coordinator & Freelancer at DevIgniteStudio. Delivering complete products across React, Node.js, Flask, FastAPI, Flutter, MySQL, and PostgreSQL.',
  siteUrl: 'https://my-personal-site-ebon.vercel.app',
  locale: 'en_US',
  type: 'website',
  author: 'Syed Hamza Kamal',
  /** OpenGraph placeholders — replace when real assets exist. */
  og: {
    defaultImage: '/og/og-default.jpg',
  },
  /** Twitter placeholders — replace when real assets exist. */
  twitter: {
    handle: '@Hamza200618',
    cardType: 'summary_large_image',
  },
} as const;

/** Loader duration before revealing the app (ms). */
export const LOADER_DURATION = 1200;

/** Scroll threshold for showing the back-to-top button (px). */
export const BACK_TO_TOP_THRESHOLD = 480;