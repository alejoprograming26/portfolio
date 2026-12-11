import type {
  Certification,
  EducationItem,
  ExperienceItem,
  Fact,
  Principle,
  Project,
  SocialLink,
  TechGroup,
} from '../types/portfolio';

// Replace these sample values with your real links, metrics and dates.
export const PROFILE = {
  name: 'Alejandro Álvarez',
  handle: 'alejandro.alvarez',
  role: 'Software Engineer',
  specialty: 'Backend · Full-Stack · IA',
  status: 'Disponible para nuevos proyectos',
  subtitle:
    'Construyo APIs, productos full-stack y sistemas con IA que aguantan producción.',
  location: 'Caracas, Venezuela · UTC−4',
  email: 'joseale260403@gmail.com',
  githubUrl: 'https://github.com/alejoprograming26',
  githubHandle: 'github.com/alejoprograming26',
  linkedinUrl: 'https://www.linkedin.com/in/alejandro-alvarez',
};

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'lenguajes',
    label: 'Lenguajes',
    note: 'El vocabulario base para backend, datos y tooling.',
    items: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
      { name: 'Go', icon: 'go' },
      { name: 'Rust', icon: 'rust' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    note: 'Interfaces rápidas, accesibles y sin dependencias de más.',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Astro', icon: 'astro' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    note: 'Servicios tipados, contratos estables y colas que no se caen.',
    items: [
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'GraphQL', icon: 'graphql' },
      { name: 'Prisma', icon: 'prisma' },
      { name: 'Redis', icon: 'redis' },
    ],
  },
  {
    id: 'datos',
    label: 'Datos',
    note: 'Modelado relacional, caché y búsqueda vectorial.',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'SQLite', icon: 'sqlite' },
    ],
  },
  {
    id: 'ia',
    label: 'IA aplicada',
    note: 'RAG, embeddings y evaluación de respuestas en producción.',
    items: [
      { name: 'OpenAI', icon: 'openai' },
      { name: 'Claude', icon: 'claude' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'Hugging Face', icon: 'huggingface' },
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'Ollama', icon: 'ollama' },
    ],
  },
  {
    id: 'infra',
    label: 'Infra & DevOps',
    note: 'Despliegues reproducibles, observabilidad y coste bajo control.',
    items: [
      { name: 'Docker', icon: 'docker' },
      { name: 'AWS', icon: 'aws' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'Terraform', icon: 'terraform' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Cloudflare', icon: 'cloudflare' },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'atlas-rag',
    index: '01',
    title: 'Atlas RAG',
    description:
      'RAG con búsqueda híbrida, reranking y citas verificables. p95 de 180 ms sobre 2M documentos.',
    tags: ['Python', 'FastAPI', 'pgvector', 'OpenAI'],
    codeUrl: 'https://github.com/alejoprograming26',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    id: 'edge-gateway',
    index: '02',
    title: 'Edge Gateway',
    description:
      'API gateway en Go con rate limiting adaptativo; p99 < 15 ms y 15k req/s.',
    tags: ['Go', 'Redis', 'gRPC', 'Docker'],
    codeUrl: 'https://github.com/alejoprograming26',
    liveUrl: 'https://example.com',
  },
  {
    id: 'pulse-metrics',
    index: '03',
    title: 'Pulse Metrics',
    description:
      'Observabilidad en tiempo real con agregación en caliente y alertas; 2.5M eventos/min.',
    tags: ['Node.js', 'PostgreSQL', 'WebSockets', 'Redis'],
    codeUrl: 'https://github.com/alejoprograming26',
    liveUrl: 'https://example.com',
  },
  {
    id: 'semantic-cache',
    index: '04',
    title: 'Semantic Cache',
    description:
      'Caché semántica para respuestas LLM; −42% de coste y p95 de 90 ms.',
    tags: ['TypeScript', 'Redis', 'OpenAI', 'Docker'],
    codeUrl: 'https://github.com/alejoprograming26',
    liveUrl: 'https://example.com',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    period: '2020 — 2025',
    title: 'Ingeniería de Sistemas',
    institution: 'Formación universitaria',
    detail: 'Algoritmos, bases de datos, redes y arquitectura de software.',
  },
  {
    id: 'edu-2',
    period: '2023',
    title: 'Full-Stack Engineering',
    institution: 'Programa intensivo',
    detail: 'React, Node.js y PostgreSQL aplicados a un producto en producción.',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    year: '2025',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
  },
  {
    id: 'cert-2',
    year: '2024',
    name: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI',
  },
  {
    id: 'cert-3',
    year: '2023',
    name: 'Meta Front-End Developer',
    issuer: 'Meta',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2023 — Presente',
    role: 'Senior Full-Stack Engineer',
    company: 'Vortex Cloud',
    highlight:
      'Migré servicios críticos a TypeScript y reduje p95 de 320 ms a 110 ms.',
  },
  {
    id: 'exp-2',
    period: '2021 — 2023',
    role: 'Frontend Engineer',
    company: 'Nexus Labs',
    highlight:
      'Diseñé un sistema de componentes adoptado por 12 equipos de producto.',
  },
  {
    id: 'exp-3',
    period: '2019 — 2021',
    role: 'Backend Engineer',
    company: 'Freelance',
    highlight:
      'APIs Node.js/PostgreSQL para tres productos SaaS en producción.',
  },
];

export const ABOUT = {
  lead: 'Empecé automatizando tareas de la universidad con scripts. Hoy diseño APIs, datos y sistemas de IA que corren en producción.',
  body: 'Aprendo construyendo: cada tecnología nueva termina en un proyecto desplegado, medido y documentado.',
};

export const PRINCIPLES: Principle[] = [
  {
    title: 'Aprendizaje continuo',
    body: 'Una tecnología nueva por trimestre, aplicada a un proyecto real.',
  },
  {
    title: 'Fundamentos primero',
    body: 'Redes, SQL y sistemas explican el rendimiento mejor que la última librería.',
  },
  {
    title: 'Medir, luego decidir',
    body: 'p95, coste y tasa de error guían el trabajo; las corazonadas no.',
  },
];

export const FACTS: Fact[] = [
  { label: 'Base', value: 'Caracas, Venezuela · UTC−4' },
  { label: 'Enfoque', value: 'Backend, datos e IA' },
  { label: 'Aprendiendo', value: 'Rust y sistemas distribuidos' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    url: PROFILE.githubUrl,
    handle: PROFILE.githubHandle.replace('https://', ''),
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: PROFILE.linkedinUrl,
    handle: 'in/alejandro-alvarez',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    url: `mailto:${PROFILE.email}`,
    handle: PROFILE.email,
    icon: 'mail',
  },
];
