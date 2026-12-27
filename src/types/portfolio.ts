export interface Project {
  id: string;
  index: string; // '01', '02', ...
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  tags: string[];
  techIcons?: Technology[];
  codeUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Technology {
  name: string;
  icon: string; // key registered in components/TechIcon.tsx
}

export interface TechGroup {
  id: string;
  label: string;
  note: string;
  highlights?: string[];
  items: Technology[];
}

export interface EducationItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  detail: string;
  highlights?: string[];
}

export interface Certification {
  id: string;
  year: string;
  name: string;
  issuer: string;
  image?: string;
  badge?: 'aws-data';
}

export interface Principle {
  title: string;
  body: string;
}

export interface SocialLink {
  name: string;
  url: string;
  handle?: string;
  icon: 'github' | 'whatsapp' | 'mail' | 'twitter';
}
