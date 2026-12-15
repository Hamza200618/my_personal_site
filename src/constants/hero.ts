import type { TrustIndicator } from '@/types';

/** Hero identity copy — aligned with the editorial reference layout. */
export const HERO_GREETING = 'Hi I am';
export const HERO_NAME = 'Syed Hamza Kamal';
export const HERO_ROLE_TITLE = 'Full Stack & AI Developer';

/** Hero headline — kept for compatibility & secondary views. */
export const HERO_HEADLINE = [
  'Full Stack & AI',
  'Developer',
] as const;

/** Subtitle roles displayed under the headline. */
export const HERO_ROLES = [
  'Project Coordinator & Freelancer @ DevIgniteStudio',
  'Former AI & Full Stack Developer @ NexusAI',
  'BS Cloud Computing Student',
] as const;

/** Professional introduction — grounded in full-stack & AI delivery. */
export const HERO_DESCRIPTION =
  'Full Stack Developer with 2+ years of experience turning client briefs into shipped websites, automations, and apps across React, Node.js, Express, Flask, FastAPI, Flutter, MySQL, and PostgreSQL — with practical AI/LLM integration.';

/** Hero stats bar — 3 key metrics displayed below the hero CTAs. */
export const HERO_STATS = [
  { value: '2+', label: 'Years Experience' },
  { value: '10+', label: 'Delivered Projects' },
  { value: '6+', label: 'Featured Products' },
] as const;

/** Trust indicator cards — quick visual proof of expertise. */
export const TRUST_INDICATORS: TrustIndicator[] = [
  {
    label: 'AI Applications',
    description: 'Practical AI systems that solve real problems.',
    icon: 'cpu',
  },
  {
    label: 'Machine Learning',
    description: 'Models trained and deployed for production.',
    icon: 'brain',
  },
  {
    label: 'LLM Integration',
    description: 'Seamlessly wiring large language models into products.',
    icon: 'sparkles',
  },
  {
    label: 'Full Stack Development',
    description: 'End-to-end apps from database to interface.',
    icon: 'code',
  },
  {
    label: 'Problem Solving',
    description: 'Breaking hard problems into elegant solutions.',
    icon: 'target',
  },
] as const;