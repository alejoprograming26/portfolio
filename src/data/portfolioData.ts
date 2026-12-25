import type { Language } from '../context/useLanguage';
import type {
  Certification,
  EducationItem,
  Principle,
  Project,
  SocialLink,
  TechGroup,
  Technology,
} from '../types/portfolio';

export const PROFILE_BASE = {
  name: 'Alejandro Álvarez',
  handle: 'alejandro.alvarez',
  role: 'Software Engineer',
  email: 'joseale260403@gmail.com',
  githubUrl: 'https://github.com/alejoprograming26',
  githubHandle: 'github.com/alejoprograming26',
  linkedinUrl: 'https://www.linkedin.com/in/alejandro-alvarez',
};

const TECH_ITEMS: Record<string, Technology[]> = {
  lenguajes: [
    { name: 'TypeScript', icon: 'typescript' },
    { name: 'JavaScript', icon: 'javascript' },
    { name: 'Python', icon: 'python' },
    { name: 'Go', icon: 'go' },
    { name: 'Rust', icon: 'rust' },
  ],
  frontend: [
    { name: 'React', icon: 'react' },
    { name: 'Next.js', icon: 'nextdotjs' },
    { name: 'Tailwind CSS', icon: 'tailwindcss' },
    { name: 'Vite', icon: 'vite' },
    { name: 'Astro', icon: 'astro' },
  ],
  backend: [
    { name: 'Node.js', icon: 'nodedotjs' },
    { name: 'FastAPI', icon: 'fastapi' },
    { name: 'GraphQL', icon: 'graphql' },
    { name: 'Prisma', icon: 'prisma' },
    { name: 'Redis', icon: 'redis' },
  ],
  datos: [
    { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'MongoDB', icon: 'mongodb' },
    { name: 'Supabase', icon: 'supabase' },
    { name: 'SQLite', icon: 'sqlite' },
  ],
  ia: [
    { name: 'OpenAI', icon: 'openai' },
    { name: 'Claude', icon: 'claude' },
    { name: 'LangChain', icon: 'langchain' },
    { name: 'Hugging Face', icon: 'huggingface' },
    { name: 'PyTorch', icon: 'pytorch' },
    { name: 'Ollama', icon: 'ollama' },
  ],
  infra: [
    { name: 'Docker', icon: 'docker' },
    { name: 'AWS', icon: 'aws' },
    { name: 'Vercel', icon: 'vercel' },
    { name: 'GitHub Actions', icon: 'githubactions' },
    { name: 'Terraform', icon: 'terraform' },
    { name: 'Linux', icon: 'linux' },
    { name: 'Cloudflare', icon: 'cloudflare' },
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    url: PROFILE_BASE.githubUrl,
    handle: PROFILE_BASE.githubHandle.replace('https://', ''),
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: PROFILE_BASE.linkedinUrl,
    handle: 'in/alejandro-alvarez',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    url: `mailto:${PROFILE_BASE.email}`,
    handle: PROFILE_BASE.email,
    icon: 'mail',
  },
];

export interface PortfolioContent {
  skipToContent: string;
  nav: {
    ariaLabel: string;
    home: string;
    links: { label: string; href: string }[];
    cta: string;
    openMenu: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
    switchLanguage: string;
  };
  profile: typeof PROFILE_BASE & {
    specialty: string;
    status: string;
    subtitle: string;
  };
  hero: {
    viewProjects: string;
    contact: string;
  };
  tech: {
    kicker: string;
    label: string;
    metaSuffix: string;
    groups: TechGroup[];
  };
  projectsSection: {
    kicker: string;
    label: string;
    metaSuffix: string;
    featured: string;
    newTabPrefix: string;
    newTabSuffix: string;
    items: Project[];
  };
  educationSection: {
    kicker: string;
    label: string;
    meta: string;
    formationHeading: string;
    certificationsHeading: string;
    certificateAltPrefix: string;
    education: EducationItem[];
    certifications: Certification[];
  };
  aboutSection: {
    kicker: string;
    label: string;
    meta: string;
    lead: string;
    portraitAlt: string;
    principles: Principle[];
  };
  footer: {
    kicker: string;
    label: string;
    meta: string;
    directEmail: string;
    copy: string;
    copied: string;
    copiedAnnouncement: string;
    availability: string;
    backToTop: string;
  };
}

const CONTENT: Record<Language, PortfolioContent> = {
  es: {
    skipToContent: 'Saltar al contenido',
    nav: {
      ariaLabel: 'Navegación principal',
      home: 'Inicio',
      links: [
        { label: 'Conocimientos', href: '#conocimientos' },
        { label: 'Proyectos', href: '#proyectos' },
        { label: 'Estudios', href: '#estudios' },
        { label: 'Sobre mí', href: '#sobre-mi' },
      ],
      cta: 'Hablemos',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
      switchLanguage: 'Switch to English',
    },
    profile: {
      ...PROFILE_BASE,
      specialty: 'Backend · Full-Stack · Sistemas',
      status: 'Disponible para nuevos proyectos',
      subtitle:
        'Construyo APIs, productos full-stack y sistemas escalables listos para producción.',
    },
    hero: {
      viewProjects: 'Ver proyectos',
      contact: 'Contacto',
    },
    tech: {
      kicker: 'Stack técnico',
      label: 'Conocimientos',
      metaSuffix: 'tecnologías',
      groups: [
        {
          id: 'lenguajes',
          label: 'Lenguajes',
          note: 'El vocabulario base para backend, datos y tooling.',
          items: TECH_ITEMS.lenguajes,
        },
        {
          id: 'frontend',
          label: 'Frontend',
          note: 'Interfaces rápidas, accesibles y sin dependencias de más.',
          items: TECH_ITEMS.frontend,
        },
        {
          id: 'backend',
          label: 'Backend & APIs',
          note: 'Servicios tipados, contratos estables y colas que no se caen.',
          items: TECH_ITEMS.backend,
        },
        {
          id: 'datos',
          label: 'Datos',
          note: 'Modelado relacional, caché y búsqueda vectorial.',
          items: TECH_ITEMS.datos,
        },
        {
          id: 'ia',
          label: 'IA aplicada',
          note: 'RAG, embeddings y evaluación de respuestas en producción.',
          items: TECH_ITEMS.ia,
        },
        {
          id: 'infra',
          label: 'Infra & DevOps',
          note: 'Despliegues reproducibles, observabilidad y coste bajo control.',
          items: TECH_ITEMS.infra,
        },
      ],
    },
    projectsSection: {
      kicker: 'Trabajo seleccionado',
      label: 'Proyectos',
      metaSuffix: 'proyectos',
      featured: 'Destacado',
      newTabPrefix: 'de',
      newTabSuffix: '(se abre en una pestaña nueva)',
      items: [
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
      ],
    },
    educationSection: {
      kicker: 'Formación y certificaciones',
      label: 'Estudios',
      meta: 'Base académica',
      formationHeading: 'Formación',
      certificationsHeading: 'Certificaciones',
      certificateAltPrefix: 'Certificado',
      education: [
        {
          id: 'edu-1',
          period: '2021 — 2026',
          title: 'Ingeniería de Sistemas',
          institution: 'Formación universitaria',
          detail:
            'Formación enfocada en el diseño, desarrollo y gestión de sistemas de software, infraestructura y datos.',
          highlights: [
            'Algoritmos y estructuras de datos',
            'Bases de datos y modelado',
            'Redes y sistemas operativos',
            'Arquitectura e ingeniería de software',
            'Sistemas distribuidos',
            'Gestión de proyectos TI',
          ],
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          year: '01',
          name: 'Diseño Gráfico',
          issuer: 'Cemprroza',
        },
        {
          id: 'cert-2',
          year: '02',
          name: 'Ingeniería de datos en AWS: Fundamentos',
          issuer: 'Amazon Web Services',
          badge: 'aws-data',
        },
        {
          id: 'cert-3',
          year: '03',
          name: 'Curso de MySQL',
          issuer: 'AprendeSQL',
        },
      ],
    },
    aboutSection: {
      kicker: 'Quién escribe el código',
      label: 'Sobre mí',
      meta: 'Aprendizaje continuo',
      lead: 'Disponible para trabajar en remoto.',
      portraitAlt: 'Retrato de Alejandro Álvarez',
      principles: [
        {
          title: 'Aprendizaje',
          body: 'Cada proyecto es una oportunidad para dominar nuevas herramientas y llevarlas a código real.',
        },
        {
          title: 'Fundamentos',
          body: 'Bases sólidas en SQL, redes y arquitectura antes de sumar complejidad innecesaria.',
        },
        {
          title: 'Valores',
          body: 'Responsabilidad, trabajo en equipo y compromiso en cada entrega.',
        },
      ],
    },
    footer: {
      kicker: 'Construyamos algo',
      label: 'Contacto',
      meta: 'Respuesta < 24 h',
      directEmail: 'Email directo',
      copy: 'Copiar',
      copied: 'Copiado',
      copiedAnnouncement: 'Email copiado al portapapeles',
      availability:
        'Disponible para proyectos de software, consultoría técnica y productos con foco en backend o full-stack.',
      backToTop: 'Volver arriba',
    },
  },
  en: {
    skipToContent: 'Skip to content',
    nav: {
      ariaLabel: 'Primary navigation',
      home: 'Home',
      links: [
        { label: 'Skills', href: '#conocimientos' },
        { label: 'Projects', href: '#proyectos' },
        { label: 'Education', href: '#estudios' },
        { label: 'About', href: '#sobre-mi' },
      ],
      cta: "Let's talk",
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      switchLanguage: 'Cambiar a español',
    },
    profile: {
      ...PROFILE_BASE,
      specialty: 'Backend · Full-Stack · Systems',
      status: 'Available for new projects',
      subtitle:
        'I build APIs, full-stack products, and scalable systems engineered for production.',
    },
    hero: {
      viewProjects: 'View projects',
      contact: 'Contact',
    },
    tech: {
      kicker: 'Tech stack',
      label: 'Skills',
      metaSuffix: 'technologies',
      groups: [
        {
          id: 'lenguajes',
          label: 'Languages',
          note: 'Core vocabulary for backend services, data, and tooling.',
          items: TECH_ITEMS.lenguajes,
        },
        {
          id: 'frontend',
          label: 'Frontend',
          note: 'Fast, accessible interfaces without unnecessary bloat.',
          items: TECH_ITEMS.frontend,
        },
        {
          id: 'backend',
          label: 'Backend & APIs',
          note: 'Typed services, stable contracts, and resilient queues.',
          items: TECH_ITEMS.backend,
        },
        {
          id: 'datos',
          label: 'Data',
          note: 'Relational modeling, caching, and vector search.',
          items: TECH_ITEMS.datos,
        },
        {
          id: 'ia',
          label: 'Applied AI',
          note: 'RAG, embeddings, and response evaluation in production.',
          items: TECH_ITEMS.ia,
        },
        {
          id: 'infra',
          label: 'Infra & DevOps',
          note: 'Reproducible deployments, observability, and cost control.',
          items: TECH_ITEMS.infra,
        },
      ],
    },
    projectsSection: {
      kicker: 'Selected work',
      label: 'Projects',
      metaSuffix: 'projects',
      featured: 'Featured',
      newTabPrefix: 'for',
      newTabSuffix: '(opens in a new tab)',
      items: [
        {
          id: 'atlas-rag',
          index: '01',
          title: 'Atlas RAG',
          description:
            'RAG pipeline with hybrid search, reranking, and verifiable citations. 180 ms p95 across 2M documents.',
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
            'Go API gateway with adaptive rate limiting; p99 < 15 ms at 15k req/s.',
          tags: ['Go', 'Redis', 'gRPC', 'Docker'],
          codeUrl: 'https://github.com/alejoprograming26',
          liveUrl: 'https://example.com',
        },
        {
          id: 'pulse-metrics',
          index: '03',
          title: 'Pulse Metrics',
          description:
            'Real-time observability with hot aggregation and alerting; 2.5M events/min.',
          tags: ['Node.js', 'PostgreSQL', 'WebSockets', 'Redis'],
          codeUrl: 'https://github.com/alejoprograming26',
          liveUrl: 'https://example.com',
        },
        {
          id: 'semantic-cache',
          index: '04',
          title: 'Semantic Cache',
          description:
            'Semantic cache for LLM responses; −42% cost and 90 ms p95 latency.',
          tags: ['TypeScript', 'Redis', 'OpenAI', 'Docker'],
          codeUrl: 'https://github.com/alejoprograming26',
          liveUrl: 'https://example.com',
        },
      ],
    },
    educationSection: {
      kicker: 'Education & certifications',
      label: 'Education',
      meta: 'Academic background',
      formationHeading: 'Degree',
      certificationsHeading: 'Certifications',
      certificateAltPrefix: 'Certificate',
      education: [
        {
          id: 'edu-1',
          period: '2021 — 2026',
          title: 'Systems Engineering',
          institution: 'University degree',
          detail:
            'Focused on the design, development, and management of software systems, infrastructure, and data.',
          highlights: [
            'Algorithms & data structures',
            'Databases & modeling',
            'Networking & operating systems',
            'Software architecture & engineering',
            'Distributed systems',
            'IT project management',
          ],
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          year: '01',
          name: 'Graphic Design',
          issuer: 'Cemprroza',
        },
        {
          id: 'cert-2',
          year: '02',
          name: 'AWS Data Engineering: Fundamentals',
          issuer: 'Amazon Web Services',
          badge: 'aws-data',
        },
        {
          id: 'cert-3',
          year: '03',
          name: 'MySQL Course',
          issuer: 'AprendeSQL',
        },
      ],
    },
    aboutSection: {
      kicker: 'Behind the code',
      label: 'About',
      meta: 'Continuous learning',
      lead: 'Available for remote work.',
      portraitAlt: 'Portrait of Alejandro Álvarez',
      principles: [
        {
          title: 'Learning',
          body: 'Every project is an opportunity to master new tools and apply them in real code.',
        },
        {
          title: 'Fundamentals',
          body: 'Solid foundations in SQL, networking, and architecture before adding unnecessary complexity.',
        },
        {
          title: 'Values',
          body: 'Ownership, teamwork, and commitment in every deliverable.',
        },
      ],
    },
    footer: {
      kicker: "Let's build something",
      label: 'Contact',
      meta: 'Reply < 24 h',
      directEmail: 'Direct email',
      copy: 'Copy',
      copied: 'Copied',
      copiedAnnouncement: 'Email copied to clipboard',
      availability:
        'Available for software engineering, technical consulting, and backend or full-stack products.',
      backToTop: 'Back to top',
    },
  },
};

export const getPortfolioContent = (lang: Language): PortfolioContent =>
  CONTENT[lang];
