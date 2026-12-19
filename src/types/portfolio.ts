export type Locale = 'no' | 'en';
type Translation = Record<Locale, string>;

export interface Project {
  id: string;
  title: Translation;
  description: Translation;
  sections: Array<{ heading: Translation; body: Translation }>;
  technologies: string[];
  updates: Array<{ date: string; text: Translation }>;
  href?: string;
  media?: string;
}

export interface PortfolioContent {
  metadata: { title: string; description: string };
  navigation: {
    home: string;
    primaryNavigation: string;
    switchLanguage: string;
    projects: string;
    experience: string;
    skills: string;
    resume: string;
    contact: string;
    closeMenu: string;
  };
  hero: { name: string; role: string; eyebrow: string; biography: string; location: string; resume: string; projects: string };
  projects: { title: string; log: string; link: string };
  experience: Array<{ period: string; company: string; role: string; summary: string; bullets: string[] }>;
  skills: { title: string; groups: Array<{ title: string; items: string[] }> };
  education: { title: string; period: string; degree: string; school: string };
  languages: { title: string; items: string[] };
  contact: { title: string; intro: string; email: string; phone: string; location: string; form: { name: string; email: string; projectType: string; message: string; submit: string; required: string } };
  footer: string;
}
