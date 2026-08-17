export type WindowId = 
  | 'hero' 
  | 'projects' 
  | 'skills' 
  | 'experience' 
  | 'services' 
  | 'blog' 
  | 'contact' 
  | 'schedule'
  | 'terminal' 
  | 'minesweeper'
  | 'systemInfo';

export type ThemeId = 'win31' | 'win95' | 'vaporwave' | 'dos' | 'cyberpunk';

export interface WindowState {
  id: WindowId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  category: 'Featured' | 'Next.js / React' | 'Full-Stack' | 'Tools & WASM' | 'E-Commerce';
  url: string;
  githubUrl?: string;
  techStack: string[];
  highlights: string[];
  featured: boolean;
  year: string;
  icon: string;
  badge?: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  category: 'Frontend' | 'Backend & DB' | 'Tools & Cloud' | 'Core & Architecture';
  description?: string;
  icon?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  badge: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: 'Freelance' | 'Self Projects' | 'Education' | 'Studio';
  location: string;
  description: string[];
  skills: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  published: boolean;
  tags: string[];
}
