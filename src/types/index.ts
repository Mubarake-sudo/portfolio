export interface Project {
  id: string;
  index: string;
  title: string;
  translationKey: string;
  kind: 'professional' | 'academic';
  platform: 'web' | 'mobile';
  technologies: string[];
  image?: string;
  demo?: string;
}

export interface Experience {
  id: string;
  index: string;
  company: string;
  translationKey: string;
  current?: boolean;
}

export interface EducationItem {
  id: string;
  year: string;
  translationKey: string;
  type: 'diploma' | 'program' | 'certification';
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'mobile' | 'databases' | 'tools';
  index: string;
  items: string[];
}

export interface NavItem {
  id: string;
  href: string;
  translationKey: string;
}

export interface SocialLink {
  platform: 'GitHub' | 'LinkedIn' | 'Email' | 'Portfolio';
  label: string;
  url: string;
}
