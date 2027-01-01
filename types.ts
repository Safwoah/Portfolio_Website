export interface Link {
  label: string;
  url: string;
}

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  status: string;
  note?: string;
  url?: string;
}

export interface Study {
  title: string;
  description: string;
  url?: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  url?: string;
}

export interface Job {
  company: string;
  role: string;
  location: string;
  period: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  location: string;
  period: string;
  details: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}
