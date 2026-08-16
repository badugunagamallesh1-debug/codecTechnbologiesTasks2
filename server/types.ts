export interface IProfile {
  id?: string;
  name: string;
  role: string;
  headline: string;
  bio: string[];
  avatarUrl: string;
  location: string;
  email: string;
  phone?: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl?: string;
  websiteUrl?: string;
  resumeUrl?: string;
  availableForHire: boolean;
  yearsOfExperience: number;
  completedProjectsCount: number;
  satisfiedClientsCount: number;
  contributionsCount: number;
  featuredTags: string[];
}

export interface IProject {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  longDescription?: string;
  category: 'Full-Stack' | 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'AI & Data';
  thumbnailUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  apiDocsUrl?: string;
  technologies: string[];
  architectureNotes?: string;
  keyFeatures: string[];
  metrics?: { label: string; value: string }[];
  featured: boolean;
  order: number;
  createdAt: string;
}

export interface ISkillCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level: number; // 1-100
    experienceYears: number;
    badge?: string;
    icon?: string;
  }[];
}

export interface IExperience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  locationType: 'Remote' | 'Hybrid' | 'On-site';
  startDate: string;
  endDate: string; // 'Present' or date
  current: boolean;
  type: 'Work' | 'Education' | 'Certification';
  description: string;
  achievements: string[];
  skillsUsed: string[];
  order: number;
}

export interface IContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  budget?: string;
  timeline?: string;
  serviceInterest?: string;
  read: boolean;
  replied: boolean;
  createdAt: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface IAnalytics {
  views: number;
  resumeDownloads: number;
  projectClicks: Record<string, number>;
  contactSubmissions: number;
  apiCalls: number;
  lastUpdated: string;
}
