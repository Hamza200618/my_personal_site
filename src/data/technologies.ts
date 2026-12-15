import type { TechnologyCategory } from '@/types';

/** Technology stack organized into Hamza's core engineering categories. */
export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    title: 'Frontend',
    description: 'Modern, responsive user interfaces built for clarity and speed.',
    icon: 'layout',
    technologies: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'jQuery',
      'Responsive Design',
    ],
  },
  {
    title: 'Mobile',
    description: 'Cross-platform mobile experiences built with clean architecture.',
    icon: 'smartphone',
    technologies: ['Flutter', 'Dart'],
  },
  {
    title: 'Backend & APIs',
    description: 'Robust server-side services, authentication, RBAC, and integrations.',
    icon: 'server',
    technologies: [
      'Node.js',
      'Express.js',
      'Flask',
      'FastAPI',
      'REST API Design',
      'SQLAlchemy',
      'Authentication (JWT)',
      'Role-Based Access Control',
      'Third-Party API Integration',
    ],
  },
  {
    title: 'Databases',
    description: 'Reliable relational schemas and vector search systems.',
    icon: 'database',
    technologies: [
      'MySQL',
      'PostgreSQL',
      'Relational Database Design',
      'pgvector',
    ],
  },
  {
    title: 'Languages',
    description: 'Core programming languages used across web, mobile, and backend.',
    icon: 'code',
    technologies: ['JavaScript', 'Python', 'SQL', 'PHP', 'Dart'],
  },
  {
    title: 'AI Integration',
    description: 'Practical LLM, semantic retrieval, and ML integrations for real products.',
    icon: 'cpu',
    technologies: [
      'LLM APIs (Claude, Groq, Gemini, OpenAI)',
      'RAG',
      'Embeddings',
      'OCR',
      'scikit-learn',
    ],
  },
  {
    title: 'Tools & Practices',
    description: 'Engineering workflows for testing, clean modularity, and shipping.',
    icon: 'wrench',
    technologies: [
      'Git',
      'GitHub',
      'Testing',
      'Debugging',
      'Modular Architecture',
      'Deployment',
    ],
  },
];
