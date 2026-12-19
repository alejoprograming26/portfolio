export interface Project {
  id: string;
  index: string; // '01', '02', ...
  title: string;
  description: string;
  tags: string[];
  codeUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string; // e.g. '2023 — Presente'
  role: string;
  company: string;
  highlight: string;
}

export interface Technology {
  name: string;
  icon: string; // key registered in components/TechIcon.tsx
}

export interface TechGroup {
  id: string;
  label: string;
  note: string;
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
}

export interface Principle {
  title: string;
  body: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface SocialLink {
  name: string;
  url: string;
  handle?: string;
  icon: 'github' | 'linkedin' | 'mail' | 'twitter';
}
