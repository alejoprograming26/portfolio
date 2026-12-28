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
  whatsappUrl: 'https://wa.me/584241401121',
  whatsappDisplay: '04241401121',
};

const TECH_ITEMS: Record<string, Technology[]> = {
  backend: [
    { name: 'Laravel', icon: 'laravel' },
    { name: 'PHP', icon: 'php' },
    { name: 'Livewire', icon: 'livewire' },
    { name: 'TypeScript', icon: 'typescript' },
    { name: 'JavaScript', icon: 'javascript' },
    { name: 'Python', icon: 'python' },
    { name: 'Node.js', icon: 'nodedotjs' },
  ],
  frontend: [
    { name: 'React', icon: 'react' },
    { name: 'Tailwind CSS', icon: 'tailwindcss' },
    { name: 'Alpine.js', icon: 'alpinedotjs' },
    { name: 'Vite', icon: 'vite' },
    { name: 'Chart.js', icon: 'chartdotjs' },
    { name: 'Lucide', icon: 'lucide' },
  ],
  datos: [
    { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'Turso', icon: 'turso' },
    { name: 'Supabase', icon: 'supabase' },
    { name: 'AWS', icon: 'aws' },
  ],
  infra: [
    { name: 'Git', icon: 'git' },
    { name: 'GitHub Actions', icon: 'githubactions' },
    { name: 'Vercel', icon: 'vercel' },
    { name: 'Docker', icon: 'docker' },
    { name: 'Linux', icon: 'linux' },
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
    name: 'WhatsApp',
    url: PROFILE_BASE.whatsappUrl,
    handle: PROFILE_BASE.whatsappDisplay,
    icon: 'whatsapp',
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
    metaSingular: string;
    metaPlural: string;
    featured: string;
    imagePlaceholder: string;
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
          id: 'backend',
          label: 'Backend & Lenguajes',
          note: 'Arquitecturas MVC, APIs y lógica de servidor.',
          highlights: ['APIs REST y control RBAC', 'Automatización con Python y Node'],
          items: TECH_ITEMS.backend,
        },
        {
          id: 'frontend',
          label: 'Frontend & UI',
          note: 'Interfaces reactivas, rápidas y responsivas.',
          highlights: ['Componentes reutilizables', 'Dashboards en tiempo real'],
          items: TECH_ITEMS.frontend,
        },
        {
          id: 'datos',
          label: 'Datos & Cloud',
          note: 'Modelado relacional y servicios en la nube.',
          highlights: ['SQL optimizado en Postgres/MySQL', 'Supabase y fundamentos AWS'],
          items: TECH_ITEMS.datos,
        },
        {
          id: 'infra',
          label: 'Tooling & Despliegue',
          note: 'Control de versiones y entornos reproducibles.',
          highlights: ['Git y pipelines CI/CD', 'Docker, Linux y Vercel'],
          items: TECH_ITEMS.infra,
        },
      ],
    },
    projectsSection: {
      kicker: 'Trabajo seleccionado',
      label: 'Proyectos',
      metaSingular: 'proyecto',
      metaPlural: 'proyectos',
      featured: 'Destacado',
      imagePlaceholder: 'Imagen del proyecto',
      newTabPrefix: 'de',
      newTabSuffix: '(se abre en una pestaña nueva)',
      items: [
        {
          id: 'innutricion',
          index: '01',
          title: 'INNutricion',
          subtitle:
            'Sistema Integral de Gestión, Seguimiento y Análisis Estadístico Nutricional',
          description:
            'Plataforma desarrollada para el Instituto Nacional de Nutrición (Estado Lara, Venezuela). Diseñada para la transcripción ágil, seguimiento territorial jerárquico y análisis estadístico en tiempo real de la vulnerabilidad nutricional e indicadores clave de salud.',
          image: '/proyectos/inn.jpeg',
          tags: [],
          techIcons: [
            { name: 'Laravel 12', icon: 'laravel' },
            { name: 'PHP 8.2+', icon: 'php' },
            { name: 'PostgreSQL', icon: 'postgresql' },
            { name: 'Supabase', icon: 'supabase' },
            { name: 'Livewire 4', icon: 'livewire' },
            { name: 'Alpine.js', icon: 'alpinedotjs' },
            { name: 'Tailwind CSS 4', icon: 'tailwindcss' },
            { name: 'Chart.js', icon: 'chartdotjs' },
          ],
          codeUrl: 'https://github.com/alejoprograming26/INNutricion',
          featured: true,
        },
        {
          id: 'gobierna-tus-macros',
          index: '02',
          title: 'Masterclass: Gobierna tus macros',
          subtitle: 'Landing page informativa y de registro para evento en vivo',
          description:
            'Landing page diseñada para la masterclass en vivo Gobierna tus macros, enfocada en enseñar a calcular macronutrientes y armar platos equilibrados para pérdida de grasa o aumento de masa muscular.',
          image: '/proyectos/masterclass.png',
          tags: [],
          techIcons: [
            { name: 'React 19', icon: 'react' },
            { name: 'TypeScript', icon: 'typescript' },
            { name: 'Vite', icon: 'vite' },
            { name: 'Tailwind CSS v4', icon: 'tailwindcss' },
            { name: 'Lucide React', icon: 'lucide' },
            { name: 'Vercel', icon: 'vercel' },
          ],
          codeUrl: 'https://github.com/alejoprograming26/masterclass',
        },
        {
          id: 'pizzeria-niko',
          index: '03',
          title: 'Pizzería Niko',
          subtitle:
            'Sistema Integral de Gestión de Pedidos, Cocina, Caja y Delivery',
          description:
            'Plataforma full-stack en tiempo real para la operación de restaurante: toma de pedidos, despacho en cocina y delivery, control de caja, panel administrativo con gráficas de ventas, exportación de reportes (PDF/Excel) y autenticación segura.',
          image: '/proyectos/pizzeria.png',
          tags: [],
          techIcons: [
            { name: 'React 19', icon: 'react' },
            { name: 'Node.js', icon: 'nodedotjs' },
            { name: 'Express 5', icon: 'express' },
            { name: 'MySQL', icon: 'mysql' },
            { name: 'libSQL / Turso', icon: 'turso' },
            { name: 'React Router 7', icon: 'reactrouter' },
            { name: 'TanStack Query', icon: 'reactquery' },
            { name: 'Tailwind CSS', icon: 'tailwindcss' },
            { name: 'Pusher', icon: 'pusher' },
            { name: 'JWT', icon: 'jsonwebtokens' },
            { name: 'Cloudinary', icon: 'cloudinary' },
            { name: 'Vite 8', icon: 'vite' },
          ],
          codeUrl: 'https://github.com/pizzerianikoficial-spec/pizzeria',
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
          image: '/certificados/diseno.jpg',
        },
        {
          id: 'cert-2',
          year: '02',
          name: 'Ingeniería de datos en AWS: Fundamentos',
          issuer: 'Amazon Web Services',
          image: '/certificados/aws.png',
          badge: 'aws-data',
        },
        {
          id: 'cert-3',
          year: '03',
          name: 'Curso de MySQL',
          issuer: 'AprendeSQL',
          image: '/certificados/sql.png',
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
          id: 'backend',
          label: 'Backend & Languages',
          note: 'MVC architectures, APIs, and server-side logic.',
          highlights: ['REST APIs & RBAC access control', 'Automation with Python & Node'],
          items: TECH_ITEMS.backend,
        },
        {
          id: 'frontend',
          label: 'Frontend & UI',
          note: 'Reactive, fast, and responsive interfaces.',
          highlights: ['Reusable UI components', 'Real-time data dashboards'],
          items: TECH_ITEMS.frontend,
        },
        {
          id: 'datos',
          label: 'Data & Cloud',
          note: 'Relational modeling and managed cloud services.',
          highlights: ['Optimized SQL on Postgres/MySQL', 'Supabase & AWS fundamentals'],
          items: TECH_ITEMS.datos,
        },
        {
          id: 'infra',
          label: 'Tooling & Deployment',
          note: 'Version control and reproducible environments.',
          highlights: ['Git & CI/CD pipelines', 'Docker, Linux & Vercel'],
          items: TECH_ITEMS.infra,
        },
      ],
    },
    projectsSection: {
      kicker: 'Selected work',
      label: 'Projects',
      metaSingular: 'project',
      metaPlural: 'projects',
      featured: 'Featured',
      imagePlaceholder: 'Project image',
      newTabPrefix: 'for',
      newTabSuffix: '(opens in a new tab)',
      items: [
        {
          id: 'innutricion',
          index: '01',
          title: 'INNutricion',
          subtitle:
            'Comprehensive Nutritional Management, Tracking & Statistical Analysis System',
          description:
            'Platform developed for the National Institute of Nutrition (Lara State, Venezuela). Built for fast data entry, hierarchical territorial tracking, and real-time statistical analysis of nutritional vulnerability and key health indicators.',
          image: '/proyectos/inn.jpeg',
          tags: [],
          techIcons: [
            { name: 'Laravel 12', icon: 'laravel' },
            { name: 'PHP 8.2+', icon: 'php' },
            { name: 'PostgreSQL', icon: 'postgresql' },
            { name: 'Supabase', icon: 'supabase' },
            { name: 'Livewire 4', icon: 'livewire' },
            { name: 'Alpine.js', icon: 'alpinedotjs' },
            { name: 'Tailwind CSS 4', icon: 'tailwindcss' },
            { name: 'Chart.js', icon: 'chartdotjs' },
          ],
          codeUrl: 'https://github.com/alejoprograming26/INNutricion',
          featured: true,
        },
        {
          id: 'gobierna-tus-macros',
          index: '02',
          title: 'Masterclass: Gobierna tus macros',
          subtitle: 'Informational & registration landing page for a live event',
          description:
            'Landing page built for the live masterclass Gobierna tus macros, focused on teaching how to calculate macronutrients and build balanced meals for fat loss or muscle gain.',
          image: '/proyectos/masterclass.png',
          tags: [],
          techIcons: [
            { name: 'React 19', icon: 'react' },
            { name: 'TypeScript', icon: 'typescript' },
            { name: 'Vite', icon: 'vite' },
            { name: 'Tailwind CSS v4', icon: 'tailwindcss' },
            { name: 'Lucide React', icon: 'lucide' },
            { name: 'Vercel', icon: 'vercel' },
          ],
          codeUrl: 'https://github.com/alejoprograming26/masterclass',
        },
        {
          id: 'pizzeria-niko',
          index: '03',
          title: 'Pizzería Niko',
          subtitle:
            'Comprehensive POS, Kitchen, Delivery & Analytics Management System',
          description:
            'Real-time full-stack platform for restaurant operations: order management, kitchen and delivery dispatch, cash register control, admin dashboard with sales charts, PDF/Excel report exports, and secure authentication.',
          image: '/proyectos/pizzeria.png',
          tags: [],
          techIcons: [
            { name: 'React 19', icon: 'react' },
            { name: 'Node.js', icon: 'nodedotjs' },
            { name: 'Express 5', icon: 'express' },
            { name: 'MySQL', icon: 'mysql' },
            { name: 'libSQL / Turso', icon: 'turso' },
            { name: 'React Router 7', icon: 'reactrouter' },
            { name: 'TanStack Query', icon: 'reactquery' },
            { name: 'Tailwind CSS', icon: 'tailwindcss' },
            { name: 'Pusher', icon: 'pusher' },
            { name: 'JWT', icon: 'jsonwebtokens' },
            { name: 'Cloudinary', icon: 'cloudinary' },
            { name: 'Vite 8', icon: 'vite' },
          ],
          codeUrl: 'https://github.com/pizzerianikoficial-spec/pizzeria',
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
          image: '/certificados/diseno.jpg',
        },
        {
          id: 'cert-2',
          year: '02',
          name: 'AWS Data Engineering: Fundamentals',
          issuer: 'Amazon Web Services',
          image: '/certificados/aws.png',
          badge: 'aws-data',
        },
        {
          id: 'cert-3',
          year: '03',
          name: 'MySQL Course',
          issuer: 'AprendeSQL',
          image: '/certificados/sql.png',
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
