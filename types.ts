export interface Profile {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  summary: string;
  skills: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  year: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
}

export interface GeneratedResume {
  fullName: string;
  contactInfo: {
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    portfolio?: string;
  };
  summary: string;
  skills: string[];
  experience: {
    title: string;
    company: string;
    dates: string;
    bullets: string[];
  }[];
  education: {
    degree: string;
    school: string;
    year: string;
  }[];
  projects?: {
    name: string;
    description: string;
  }[];
}

export interface Application {
  id: string;
  jobTitle: string;
  company: string;
  jobDescription: string;
  createdAt: number;
  generatedResume: GeneratedResume | null;
  generatedCoverLetter: string | null;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  PROFILE = 'PROFILE',
  GENERATOR = 'GENERATOR',
  VIEWER = 'VIEWER'
}