import type { CoreValue, FocusArea, Statistic, TimelineItem } from '@/types';

/** About section header. */
export const ABOUT_HEADER = {
  title: 'About Me',
  subtitle: 'Full Stack Developer turning client briefs into shipped websites, automations, and intelligent apps.',
} as const;

/** Professional narrative — grounded in real engineering and project delivery. */
export const FOUNDER_STORY = [
  'My journey into software began with curiosity about how everyday web and mobile products work under the hood. Over the past 2+ years as a Full Stack Developer and freelancer, I have delivered 10+ production projects ranging from restaurant and clinic websites to brand automations and full-featured web and mobile applications.',
  'I build complete end-to-end systems across React, Node.js, Express, Flask, FastAPI, Flutter, and relational databases (MySQL and PostgreSQL) — covering authentication, role-based access control, third-party API integrations, and live cloud deployment.',
  'From February 2026 to June 2026, I worked as an AI & Full Stack Developer at NexusAI, contributing to AI-powered platforms, intelligent automations, and custom software solutions. I also led a 3-person team at the Alibaba Cloud AI Hackathon Pakistan 2026.',
  'Today, I work as a Project Coordinator & Freelancer at DevIgniteStudio, coordinating client deliveries and engineering full-stack products while adding practical AI/LLM integration (Claude, Groq, Gemini, OpenAI, RAG, and pgvector) wherever intelligence creates real value.',
] as const;

/** Professional summary card data. */
export const PROFESSIONAL_SUMMARY = {
  role: 'Full Stack Developer',
  position: 'Project Coordinator & Freelancer @ DevIgniteStudio',
  education: 'BS Cloud Computing',
  diploma: 'ACCPAI – Aptech',
  languages: ['English', 'Urdu'],
  location: 'Karachi, Pakistan',
} as const;

/** Animated statistics. */
export const STATISTICS: Statistic[] = [
  { value: 2, suffix: '+', label: 'Years Experience', icon: 'book' },
  { value: 10, suffix: '+', label: 'Delivered Projects', icon: 'globe' },
  { value: 6, suffix: '+', label: 'Featured Products', icon: 'rocket' },
  { value: 5, suffix: '+', label: 'Certificates', icon: 'award' },
  { value: 30, suffix: '+', label: 'Skills & Tools', icon: 'layers' },
  { value: 3, suffix: '', label: 'Hackathon Team Led', icon: 'box' },
] as const;

/** Core values. */
export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Problem Solving',
    description: 'Breaking complex challenges into clear, actionable solutions.',
    icon: 'target',
  },
  {
    title: 'Continuous Learning',
    description: 'Every project is a chance to master something new.',
    icon: 'book',
  },
  {
    title: 'Clean Architecture',
    description: 'Code that is readable, maintainable, and built to last.',
    icon: 'layout',
  },
  {
    title: 'Scalable Systems',
    description: 'Designing software that grows with the people using it.',
    icon: 'scale',
  },
  {
    title: 'User Experience',
    description: 'Technology should feel intuitive, not intimidating.',
    icon: 'user',
  },
  {
    title: 'Innovation',
    description: 'Pushing beyond the obvious to build what is next.',
    icon: 'lightbulb',
  },
] as const;

/** Career timeline milestones. */
export const TIMELINE: TimelineItem[] = [
  {
    title: 'Started Programming',
    period: '2021',
    description: 'Wrote my first lines of code and discovered a passion for building software.',
    icon: 'code',
  },
  {
    title: 'Aptech Diploma',
    period: '2022',
    description: 'Completed ACCPAI at Aptech, building a strong foundation in software engineering.',
    icon: 'graduation',
  },
  {
    title: 'University',
    period: '2023',
    description: 'Began BS Cloud Computing, diving into distributed systems and modern infrastructure.',
    icon: 'university',
  },
  {
    title: 'Project Exhibition',
    period: '2023',
    description: 'Showcased innovative projects and earned recognition for technical excellence.',
    icon: 'trophy',
  },
  {
    title: 'AI & Full Stack @ NexusAI',
    period: 'Feb 2026 – Jun 2026',
    description: 'Built AI-powered platforms, intelligent workflows, and full-stack software solutions.',
    icon: 'brain',
  },
  {
    title: 'DevIgniteStudio',
    period: '2026 – Present',
    description: 'Project Coordinator & Freelancer delivering client websites, automations, and apps end to end.',
    icon: 'rocket',
  },
] as const;

/** Current focus areas. */
export const FOCUS_AREAS: FocusArea[] = [
  { label: 'Artificial Intelligence', icon: 'cpu' },
  { label: 'Machine Learning', icon: 'brain' },
  { label: 'LLM Integration', icon: 'sparkles' },
  { label: 'OCR', icon: 'scan' },
  { label: 'Full Stack Development', icon: 'code' },
  { label: 'Cloud Computing', icon: 'cloud' },
] as const;

/** Personal philosophy quote. */
export const PHILOSOPHY =
  'I build software the way I learn — one problem at a time, with curiosity as the engine and impact as the destination.';